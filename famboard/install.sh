#!/usr/bin/env bash
# fam-board installer for Raspberry Pi OS (64-bit, Trixie, with desktop), run on the Pi as the
# desktop user (ADR 0014). Two ways:
#
#   curl -fsSL https://aheil.de/famboard/install.sh | bash             download the latest package and install
#   curl -fsSL https://aheil.de/famboard/install.sh | bash -s -- --version 1.2.1 --no-kiosk --yes
#   ./install.sh [options]                              inside an extracted installer package
#
# The package (fam-board-installer-<version>.tar.gz, built by deploy/package-installer.sh) holds
# the prebuilt app archive and the Ansible playbooks; site.yml runs locally on the Pi. Settings:
# /etc/fam-board/install.yml (any variable from deploy/ansible/group_vars/all/vars.yml).
# Safe to re-run.
set -euo pipefail

# download address, set by deploy/package-installer.sh; FAM_BASE_URL overrides it
BASE_URL="${FAM_BASE_URL:-https://aheil.de/famboard}"
CONFIG_DIR=/etc/fam-board
CONFIG="$CONFIG_DIR/install.yml"
CACHE_DIR=/var/cache/fam-board
LIB_DIR=/usr/local/lib/fam-board
REBOOT_MARKER=/run/fam-board-reboot-required

# directory of this script when run as a file (empty when piped from curl)
SELF_DIR=""
if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
  SELF_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fi

VERSION=""
KIOSK=""
YES=0

usage() {
  cat <<'USAGE'
Aufruf: install.sh [--version X.Y.Z] [--no-kiosk] [--yes]
  --version   herunterzuladende Version (Standard: neueste; im entpackten Paket ohne Wirkung)
  --no-kiosk  keine Anzeige am Pi, Board nur im Browser erreichbar
  --yes       keine Fragen: Standardwerte bzw. gespeicherte Einstellungen, Neustart falls nötig
USAGE
}

while [ $# -gt 0 ]; do
  case "$1" in
    --version) VERSION="${2#v}"; shift 2 ;;
    --no-kiosk) KIOSK=false; shift ;;
    --yes|-y) YES=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) usage >&2; exit 2 ;;
  esac
done

say() { printf '\033[1m==> %s\033[0m\n' "$*"; }
die() { printf 'Fehler: %s\n' "$*" >&2; exit 1; }

# ask "question" default → answer (from the terminal, also when piped from curl)
ask() {
  local answer=""
  if [ "$YES" = 0 ] && [ -r /dev/tty ]; then
    read -r -p "$1 [$2]: " answer </dev/tty || true
  fi
  echo "${answer:-$2}"
}

SUDO=""
if [ "$(id -u)" -ne 0 ]; then
  SUDO=sudo
  KIOSK_USER="$(id -un)"
else
  KIOSK_USER="${SUDO_USER:-}"
  # the desktop user is only needed for the first run; later runs use the saved settings
  [ -f "$CONFIG" ] || { [ -n "$KIOSK_USER" ] && [ "$KIOSK_USER" != root ]; } ||
    die "bitte als Desktop-Benutzer (z. B. pi) starten, nicht als root – sudo wird bei Bedarf verwendet"
fi

# ---------- checks (nothing is changed before these pass) ----------
# read in a subshell: os-release defines VERSION, which would overwrite ours
# shellcheck disable=SC1091
os_codename="$(. /etc/os-release && echo "${VERSION_CODENAME:-}")"
[ "$os_codename" = trixie ] ||
  die "Raspberry Pi OS Trixie erforderlich (gefunden: $(. /etc/os-release && echo "${PRETTY_NAME:-unbekannt}"))"
[ "$(dpkg --print-architecture)" = arm64 ] ||
  die "Raspberry Pi OS 64-bit erforderlich (gefunden: $(dpkg --print-architecture))"
[ -x /usr/bin/raspi-config ] || die "Raspberry Pi OS erforderlich (raspi-config nicht gefunden)"

# ---------- installer package: extracted next to this script, or download ----------
if [ -n "$SELF_DIR" ] && [ -f "$SELF_DIR/deploy/ansible/site.yml" ]; then
  PKG="$SELF_DIR"
  VERSION="$(cat "$PKG/VERSION")"
  say "fam-board $VERSION (aus $PKG)"
else
  case "$BASE_URL" in
    http://*|https://*) BASE_URL="${BASE_URL%/}" ;;
    *) die "keine Download-Adresse: install.sh im entpackten Installer-Paket starten oder FAM_BASE_URL setzen" ;;
  esac
  command -v curl >/dev/null || die "curl nicht gefunden"
  if [ -z "$VERSION" ]; then
    VERSION="$(curl -fsSL "$BASE_URL/latest" | tr -d '[:space:]')" || die "$BASE_URL/latest konnte nicht gelesen werden"
    [ -n "$VERSION" ] || die "$BASE_URL/latest ist leer"
  fi
  NAME="fam-board-installer-$VERSION"
  say "fam-board $VERSION (von $BASE_URL)"
  TMP="$(mktemp -d)"
  trap 'rm -rf "$TMP"' EXIT
  curl -fsSL -o "$TMP/$NAME.tar.gz" "$BASE_URL/$NAME.tar.gz" ||
    die "Download fehlgeschlagen: $BASE_URL/$NAME.tar.gz"
  curl -fsSL -o "$TMP/$NAME.tar.gz.sha256" "$BASE_URL/$NAME.tar.gz.sha256" ||
    die "Download fehlgeschlagen: $BASE_URL/$NAME.tar.gz.sha256"
  (cd "$TMP" && sha256sum -c --quiet "$NAME.tar.gz.sha256") ||
    die "Prüfsumme von $NAME.tar.gz stimmt nicht – nichts wurde installiert"
  tar -xzf "$TMP/$NAME.tar.gz" -C "$TMP"
  [ -f "$TMP/$NAME/deploy/ansible/site.yml" ] || die "$NAME.tar.gz ist kein fam-board-Installer-Paket"
  PKG="$CACHE_DIR/$VERSION"
  $SUDO mkdir -p "$CACHE_DIR"
  $SUDO rm -rf "$PKG"
  $SUDO mv "$TMP/$NAME" "$PKG"
  # keep the last 3 downloads
  # shellcheck disable=SC2012
  ls -1dt "$CACHE_DIR"/*/ 2>/dev/null | tail -n +4 | xargs -r $SUDO rm -rf
fi

ARCHIVE="$PKG/fam-board-$VERSION-linux-arm64.tar.gz"
(cd "$PKG" && sha256sum -c --quiet "$(basename "$ARCHIVE").sha256") ||
  die "Prüfsumme von $(basename "$ARCHIVE") stimmt nicht – nichts wurde installiert"

# ---------- settings ----------
$SUDO mkdir -p "$CONFIG_DIR"
if [ ! -f "$CONFIG" ]; then
  say "Einstellungen (gespeichert in $CONFIG, dort ändern und erneut ausführen)"
  tz="$(ask "Zeitzone" "$(timedatectl show -p Timezone --value 2>/dev/null || echo Europe/Berlin)")"
  if [ -z "$KIOSK" ]; then
    case "$(ask "Board auf einem Display an diesem Pi anzeigen? (j/n)" j)" in
      n*|N*) KIOSK=false ;;
      *) KIOSK=true ;;
    esac
  fi
  schedule=false; off=22:00; on=06:00
  if [ "$KIOSK" = true ]; then
    off="$(ask "Bildschirm aus um (HH:MM, 'nie' = immer an)" 22:00)"
    if [ "$off" != nie ] && [ "$off" != none ]; then
      schedule=true
      on="$(ask "Bildschirm an um (HH:MM)" 06:00)"
    else
      off=22:00
    fi
  fi
  $SUDO tee "$CONFIG" >/dev/null <<SETTINGS
# fam-board settings, used by install.sh and fam-board-update.
# Any variable from deploy/ansible/group_vars/all/vars.yml can be set here, e.g.
#   display_output: HDMI-A-1
#   kiosk_touch_device: 'Vendor Touch Controller'
fam_timezone: $tz
kiosk_enabled: $KIOSK
kiosk_user: $KIOSK_USER
display_schedule_enabled: $schedule
display_off_time: '$off'
display_on_time: '$on'
SETTINGS
fi

$SUDO tee "$CONFIG_DIR/inventory.yml" >/dev/null <<'INVENTORY'
# Managed by install.sh: Ansible runs on this Pi itself.
all:
  children:
    famboard:
      hosts:
        famboard:
          ansible_connection: local
          ansible_python_interpreter: /usr/bin/python3
INVENTORY

# ---------- install ----------
if ! command -v ansible-playbook >/dev/null; then
  say "Ansible wird installiert"
  $SUDO apt-get update -q
  $SUDO apt-get install -y -q ansible
fi

say "Playbook läuft (beim ersten Mal einige Minuten)"
extra=()
# JSON, so Ansible gets a boolean (key=value would be the string "true")
[ -n "$KIOSK" ] && extra+=(-e "{\"kiosk_enabled\": $KIOSK}")
$SUDO rm -f "$REBOOT_MARKER"
$SUDO env ANSIBLE_CONFIG="$PKG/deploy/ansible/ansible.cfg" \
  ansible-playbook -i "$CONFIG_DIR/inventory.yml" "$PKG/deploy/ansible/site.yml" \
  -e "@$CONFIG" \
  -e "app_release_archive=$ARCHIVE" -e "app_release_version=$VERSION" \
  "${extra[@]}"

# installer + update command for later updates, using this run's download address
$SUDO install -D -m 0755 "$PKG/install.sh" "$LIB_DIR/install.sh"
case "$BASE_URL" in
  http://*|https://*) echo "$BASE_URL" | $SUDO tee "$CONFIG_DIR/base-url" >/dev/null ;;
esac
$SUDO tee /usr/local/bin/fam-board-update >/dev/null <<UPDATE
#!/bin/sh
# Managed by install.sh. Update fam-board: sudo fam-board-update [version]
# The data is backed up before switching; a release that fails its health check is rolled back.
[ "\$(id -u)" -eq 0 ] || exec sudo "\$0" "\$@"
if [ ! -s $CONFIG_DIR/base-url ]; then
  echo "Keine Download-Adresse gespeichert: neues Installer-Paket herunterladen, entpacken und ./install.sh ausführen" >&2
  exit 1
fi
FAM_BASE_URL="\$(cat $CONFIG_DIR/base-url)" exec $LIB_DIR/install.sh --yes \${1:+--version "\$1"}
UPDATE
$SUDO chmod 0755 /usr/local/bin/fam-board-update

say "fam-board $VERSION installiert: http://$(hostname).local:8080"
echo "Später aktualisieren mit: sudo fam-board-update"

if [ -e "$REBOOT_MARKER" ]; then
  case "$(ask "Für den Kiosk ist ein Neustart nötig. Jetzt neu starten? (j/n)" j)" in
    n*|N*) echo "Später neu starten mit: sudo reboot" ;;
    *) $SUDO reboot ;;
  esac
fi

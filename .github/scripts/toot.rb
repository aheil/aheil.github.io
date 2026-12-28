# Toots "Just blogged: <title> <link>" for new blog posts. Called by .github/workflows/main.yml.
# Usage: ruby toot.rb <file in _posts>...
# Posts with "toot: false" and posts already linked in one of the last 40 toots are skipped.
# DRY_RUN=1 only prints the toots.
require "date"
require "digest"
require "json"
require "net/http"
require "yaml"

MASTODON = ENV.fetch("MASTODON_URL", "https://chaos.social")
ACCOUNT  = ENV.fetch("MASTODON_ACCOUNT", "aheil")
SITE     = ENV.fetch("SITE_URL", "https://aheil.de")
MAX_NEW  = 3 # more new posts at once are probably an import

def get(url)
  Net::HTTP.get_response(URI(url))
end

def get_json(url)
  response = get(url)
  abort "#{url}: HTTP #{response.code}" unless response.is_a?(Net::HTTPSuccess)
  JSON.parse(response.body)
end

posts = ARGV.map do |file|
  match = file.match(%r{\A_posts/(?:.+/)?\d{4}-\d{2}-\d{2}-(.+)\.(?:md|markdown|html)\z})
  abort "Not a blog post: #{file}" unless match && File.file?(file)
  front = File.read(file, encoding: "UTF-8")[/\A---\s*\n(.*?)\n---\s*$/m, 1]
  data = front ? YAML.safe_load(front, permitted_classes: [Date, Time]) : {}
  if data["toot"] == false || data["published"] == false
    puts "Skipped (front matter): #{file}"
    next
  end
  abort "No title: #{file}" if data["title"].to_s.strip.empty?
  { title: data["title"].to_s.strip, url: "#{SITE}/blog/#{match[1]}" }
end.compact

exit if posts.empty?
abort "#{posts.size} new posts at once, not tooting" if posts.size > MAX_NEW

token = ENV["MASTODON_TOKEN"].to_s
dry_run = ENV["DRY_RUN"] == "1"
abort "The secret MASTODON_TOKEN is missing" if token.empty? && !dry_run

account = get_json("#{MASTODON}/api/v1/accounts/lookup?acct=#{ACCOUNT}")
recent = get_json("#{MASTODON}/api/v1/accounts/#{account.fetch('id')}/statuses?limit=40&exclude_reblogs=true")
         .map { |status| status["content"].to_s }.join("\n")

posts.each do |post|
  if recent.include?(%(href="#{post[:url]}"))
    puts "Already tooted: #{post[:url]}"
    next
  end

  live = 6.times.any? do |attempt|
    sleep 10 if attempt.positive?
    get(post[:url]).is_a?(Net::HTTPSuccess)
  end
  abort "Not online: #{post[:url]}" unless live

  text = "Just blogged: #{post[:title]}\n\n#{post[:url]}"
  if dry_run
    puts "Would toot:\n#{text}"
    next
  end

  uri = URI("#{MASTODON}/api/v1/statuses")
  request = Net::HTTP::Post.new(uri, "Authorization" => "Bearer #{token}",
                                     "Idempotency-Key" => Digest::SHA256.hexdigest(post[:url]))
  request.set_form_data("status" => text, "visibility" => "public", "language" => "de")
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https") { |http| http.request(request) }
  abort "Mastodon: HTTP #{response.code} #{response.body}" unless response.is_a?(Net::HTTPSuccess)
  puts "Tooted: #{JSON.parse(response.body)['url']}"
end

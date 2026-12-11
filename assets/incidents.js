
var incidents;

function addIncident(incident, popup)
{

  // current year 1.0, then 0.1 less per year, at least 0.5
  var age = new Date().getFullYear() - parseInt(incident.year, 10);
  var opacity = Math.max(0.5, 1.0 - 0.1 * Math.max(0, age));

  var marker = L.marker([incident.lat, incident.long]).addTo(map);
  marker.bindPopup("<b>" + incident.name + "</b><br>" + incident.date + "<br>" + "<a href=\"" + incident.link + "\">" + incident.link + "</a > ").setOpacity(opacity);
  if (popup)
    marker.openPopup();
}

fetch("../assets/incidents.json")
  .then(function (response)
  {
    return response.json();
  })
  .then(function (data)
  {
    incidents = data.incidents;
    for (let i = 0; i < incidents.length; i++)
    {
      var popup = i == (incidents.length - 1);
      addIncident(incidents[i], popup);
    }
  });



  // Show one page and hide the others
  function showPage(pageName, clickedLink) {
    var pages = document.querySelectorAll(".page");
    for (var i = 0; i < pages.length; i++) {
      pages[i].classList.remove("active");
    }

    var selectedPage = document.getElementById(pageName);
    if (selectedPage) selectedPage.classList.add("active");

    var links = document.querySelectorAll("nav a");
    for (var j = 0; j < links.length; j++) {
      links[j].classList.remove("active");
    }
    if (clickedLink) {
      clickedLink.classList.add("active");
    } else {
      for (var k = 0; k < links.length; k++) {
        if (links[k].getAttribute("href") === "#" + pageName) {
          links[k].classList.add("active");
        }
      }
    }
    window.scrollTo({top: 0, behavior: "smooth"});
  }

  // Airport information
  var airports = {
    addis: {city:"Addis Ababa", airport:"Bole International Airport", code:"ADD", lat:8.9779, lng:38.7993},
    bahir: {city:"Bahir Dar", airport:"Bahir Dar Airport", code:"BJR", lat:11.6081, lng:37.3214},
    gondar: {city:"Gondar", airport:"Atse Tewodros Airport", code:"GDQ", lat:12.5197, lng:37.4339},
    hawassa: {city:"Hawassa", airport:"Hawassa Airport", code:"AWA", lat:7.0950, lng:38.3960},
    diredawa: {city:"Dire Dawa", airport:"Dire Dawa Airport", code:"DIR", lat:9.6247, lng:41.8542}
  };

  function showAirport(cityName) {
    var selected = airports[cityName];
    if (!selected) return;
    showPage("cities");
    document.getElementById("airport-info").innerHTML =
      "<h3>" + selected.city + "</h3><p>Airport: " + selected.airport +
      " | Airport code: " + selected.code + "</p>";
    document.getElementById("map").src =
      "https://maps.google.com/maps?q=" + selected.lat + "," + selected.lng + "&z=13&output=embed";
    document.getElementById("map").scrollIntoView({behavior:"smooth", block:"center"});
  }

  // Do not allow the same airport for departure and arrival
  document.getElementById("flightForm").addEventListener("submit", function(event) {
    event.preventDefault();
    var from = document.getElementById("from").value;
    var to = document.getElementById("to").value;
    var result = document.getElementById("result");

    if (from === to) {
      result.style.display = "block";
      result.textContent = "Please choose two different airports.";
      return;
    }

    var formData = new FormData(this);
    result.style.display = "block";
    result.innerHTML =
      "<strong>Booking request prepared successfully!</strong><br>" +
      "Passenger: " + escapeText(formData.get("name")) + "<br>" +
      "Route: " + escapeText(from) + " to " + escapeText(to) + "<br>" +
      "Travel date: " + escapeText(formData.get("date")) + "<br>" +
      "Passengers: " + escapeText(formData.get("passengers")) +
      "<br><br>This is only a project demonstration. No real ticket has been booked.";
  });

  function escapeText(value) {
    var div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }

  // Prevent selecting a date in the past
  document.getElementById("travelDate").min = new Date().toISOString().split("T")[0];


		var map;
		var geocoder;
		window.onload = initialize;

		function initialize() {
			var latlng = new google.maps.LatLng(0, 0);
			var myOptions = {
				zoom: 1,
				center: latlng,
				mapTypeId: google.maps.MapTypeId.HYBRID
			};
			map = new google.maps.Map(document.getElementById("map_canvas"),
									  myOptions);
			map.key = "AIzaSyD0ZXs3OmJlpX-qUkElt0N216rR_KiSbA8";
			// for iodine.byu.edu map.key = 				"ABQIAAAA8jPEUaQ0MjBIXyU92NFuIxRD3rHzNparFwqc9eLkMVXKMKiYYxRyIauQPAdmM9b3JrXtVsfzZcHUCQ";
			// for secure biomech-new.byu.edu map.key = 	"ABQIAAAAILSVd0O5dKLbAf-HC9Yx7xRMOv_kfFe7zHZuz9mWiz1YjOX6LhRbpETXkcKRL2642adj2XvQgk10Bg";
			// for secure biomech.byu.edu map.key = 		"ABQIAAAAILSVd0O5dKLbAf-HC9Yx7xQuan8L1f9k-WxvXyXBOZKGu538sRSDs3Bdmyu6QxCg36wE-H-Mqg-0og";
toggle('gravityDemo');
		}

		function getMapInfo() {
			geocoder = new google.maps.Geocoder();
			var address = document.getElementById("address").value;
			geocoder.geocode({ 'address': address }, function (results, status) {
				if (status == google.maps.GeocoderStatus.OK) {
					var location = results[0].geometry.location;
					setupMap(location);
					getElevation(location);
				} else {
					alert("Geocode was not successful for the following reason: " + status);
				}
			});
			map.setZoom(15, true);
		}

		function setupMap(location) {
			var LATLON_ROUNDCONST = 10000000;
			//Move map to current location
			map.setCenter(location);
			//Set a marker on the location
			var marker = new google.maps.Marker({
				map: map,
				position: location
			});
			//Set the latitude coordinate
			var numLatitude = map.getCenter().lat();
			numLatitude = Math.round(numLatitude * LATLON_ROUNDCONST) / LATLON_ROUNDCONST; //rounded to the 7th decimal place
			var lblLatitude = document.getElementById("lblLatitude");
			lblLatitude.textContent = numLatitude;
			//Set the longitude coordinate
			var numLongitude = map.getCenter().lng();
			numLongitude = Math.round(numLongitude * LATLON_ROUNDCONST) / LATLON_ROUNDCONST; //rounded to the 7th decimal place
			var lblLongitude = document.getElementById("lblLongitude");
			lblLongitude.textContent = numLongitude;
		}

		function getElevation(location) {
			// Create a LocationElevationRequest object
			var locations = [location];

			var positionalRequest = {
				'locations': locations
			}

			// Initiate the location request
			var elevator = new google.maps.ElevationService();
			elevator.getElevationForLocations(positionalRequest,
				function (results, status) {
					if (status == google.maps.ElevationStatus.OK) {
						// Retrieve the first result
						if (results[0]) {
							var numElevation = results[0].elevation;
							setElevation(numElevation);
							getWeather();
						}
						else {
							alert("No results found");
						}
					}
					else {
						alert("Elevation service failed due to: " + status);
					}
				});
		}

		function setElevation(numElevation) {
			//Set Elevation
			numElevation = Math.round(numElevation);
			var lblElevation = document.getElementById("lblElevation");
			lblElevation.textContent = numElevation;
			///Calculate Gravity
			var gravity = -(978032 * (1 + 0.0053 * Math.pow(Math.sin(map.getCenter().lat() / 57.3), 2) - 0.000024 * Math.pow((Math.sin(map.getCenter().lat() / 57.3)), 4)) - .3086 * numElevation) / 100000;
			var lblGravity = document.getElementById("lblGravity");
			lblGravity.textContent = String(Math.round(gravity * 1000) / 1000);
		}

		function getWeather() {
			var latitude = map.getCenter().lat();
			var longitude = map.getCenter().lng();

			//Wunderground API Key:
			//Site Location: http://api.wunderground.com
			//Full URL format example:  http://api.wunderground.com/api/7d9152de01baf3c7/conditions/q/40.2545445,-111.6477199.json?callback=myfuncdata
			var apiKey = "7d9152de01baf3c7";
			var weatherDataset = "conditions";
			var coordinates = latitude + "," + longitude;
			var callBackFunction = "setWeather";
			var url = "http://api.wunderground.com/api/";
			var params = apiKey + "/" + weatherDataset + "/q/" + coordinates + ".json?callback=" + callBackFunction;
			requestWeather(url + params);
		}

		function requestWeather(source) {

			try {
				var scriptTag = document.createElement("script");
				scriptTag.src = source;
				document.getElementById("weatherResults").appendChild(scriptTag);
			}
			catch (e) {
				alert(e.message);
			}
		}

		function setWeather(data) {
			//Set temperature
			var tempC = data.current_observation.temp_c;
			tempC = Math.round(tempC * 10) / 10;
			var lblTemp = document.getElementById("lblTemp");
			lblTemp.textContent = tempC;
			//Calculate and set air density
			var lblElevation = document.getElementById("lblElevation");
			var elevation = lblElevation.textContent;
			var pressure = 101325 * Math.pow(1 - 0.0000225577 * elevation, 5.25588);
			var density = Math.round((pressure / (287.058 * (tempC + 273.15))) * 1000) / 1000;
			var lblDensity = document.getElementById("lblDensity");
			lblDensity.textContent = density;
			//Set wind
			var wind = data.current_observation.wind_string;
			var lblWind = document.getElementById("lblWind");
			lblWind.textContent = wind;
		}

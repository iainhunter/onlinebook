    <script type="text/javascript" src="http://maps.googleapis.com/maps/api/js?key=AIzaSyD0ZXs3OmJlpX-qUkElt0N216rR_KiSbA8&sensor=FALSE"></script>

      function initialize() {
        var myOptions = {
          center: new google.maps.LatLng(-34.397, 150.644),
          zoom: 8,
          mapTypeId: google.maps.MapTypeId.ROADMAP
        };
        var map = new google.maps.Map(document.getElementById("map_canvas"),
            myOptions);
      }

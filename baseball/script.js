        

var images = [];

// Load images into the array
for (var i = 0; i < 25; i++) {
	var imageName = "videoplayback" + (i < 10 ? "0" : "") + i;
	var imagePath = "images/" + imageName + ".jpg";
	images.push(imagePath);
}

var currentImageIndex = 0;
var imageContainer = document.getElementById("image-container");
var currentImage = document.getElementById("current-image");
var endCoordinatesTextarea = document.getElementById("coordinates-end");
var gripCoordinatesTextarea = document.getElementById("coordinates-grip");
var angleTextarea = document.getElementById("angles");
var angvelTextarea = document.getElementById("angvel");
var endCoordinates = [];
var gripCoordinates = [];
var angles = [];
var angularvel = [];
var isGripClickEnabled = false;

// Click event handler for the image container
imageContainer.addEventListener("click", function(event) {
    if (currentImageIndex === images.length - 1) {
        return; // Do nothing if it's the last image
    }

    var offsetX = event.offsetX;
    var offsetY = 500 - event.offsetY;

    if (isGripClickEnabled) {
        // Add the coordinates to the gripCoordinates array
        gripCoordinates.push({ x: offsetX, y: offsetY });

        // Update the grip coordinates textarea
        gripCoordinatesTextarea.value = gripCoordinates.map(function(coord) {
            return coord.x + ", " + coord.y;
        }).join("\n");
    } else {
        // Add the coordinates to the endCoordinates array
        endCoordinates.push({ x: offsetX, y: offsetY });

        // Update the end of bat coordinates textarea
        endCoordinatesTextarea.value = endCoordinates.map(function(coord) {
            return coord.x + ", " + coord.y;
        }).join("\n");
    }

    // Advance to the next image
    currentImageIndex = (currentImageIndex + 1) % images.length;
    currentImage.src = images[currentImageIndex];
	// Calculate angles
	if (endCoordinates.length == gripCoordinates.length) {
		for (i=0; i<gripCoordinates.length; i++) {
			var angle = calculateAngle(gripCoordinates[i],endCoordinates[i]);
			angles.push(angle);
            angle = Math.round(angle * 10) / 10;
			angle = angle.toFixed(1);
			angleTextarea.value += angle + "\n";
		}
		for (i=0; i<gripCoordinates.length-1; i++) {
			var angvel = ((angles[i+1] - angles[i]) / (1/240));
			angvel = Math.round(angvel * 10) / 10;
			angvel = angvel.toFixed(1);
			angvelTextarea.value += angvel + "\n";
			angularvel.push(angvel);
		}
	}
});

// Start capturing grip coordinates when the button is clicked
function clearGripCoordinates() {
	isGripClickEnabled = true;
	gripCoordinates = [];
	angularvel = [];
	angles = [];
	gripCoordinatesTextarea.value = '';
	angvelTextarea.value = '';
	angleTextarea.value = '';
	currentImageIndex = 0;
	currentImage.src = images[currentImageIndex];
	
}

// Clear endCoordinates array and textarea
function clearEndCoordinates() {
	isGripClickEnabled = false;
	endCoordinates = [];
	angularvel = [];
	angles = [];
	endCoordinatesTextarea.value = '';
	angvelTextarea.value = '';
	angleTextarea.value = '';
	currentImageIndex = 0;
	currentImage.src = images[currentImageIndex];
}

// Set the first image
currentImage.src = images[currentImageIndex];

// Calculate the angle between two points
function calculateAngle(point1, point2) {
    var deltaX = point2.x - point1.x;
    var deltaY = point2.y - point1.y;
	var radians = 0;

	// Up
	if (deltaX==0 && deltaY>0) {
		radians = Math.PI/2;
	}
	
	// Left
	if (deltaX<0 && deltaY==0) {
		radians = 2 * Math.PI;
	}
	
	// Down
	if (deltaX==0 && deltaY<0) {
		radians = 3 * Math.PI / 2;
	}
	
	// Right
	if (deltaX>0 && deltaY==0) {
		radians = 0;
	}
	
	// Quadrant I
	if (deltaX<0 && deltaY>0) {
		radians = Math.atan2(deltaY, deltaX);
	}
	//Quadrant II
	if (deltaX<0 && deltaY<0) {
		radians = 2*Math.PI + Math.atan2(deltaY, deltaX);
	}
	//Quadrant III
	if (deltaX>0 && deltaY<0) {
		radians = 2*Math.PI + Math.atan2(deltaY, deltaX);
	}
	//Quadrant IV
	if (deltaX>0 && deltaY>0) {
		radians = Math.atan2(deltaY, deltaX);
	}
	
    var degrees = radians * (180 / Math.PI);
    return degrees;
}

// Copy data to clipboard
function copyToClipboard() {
    var clipboardData = '';

    // Prepare the data for copying
    for (var i = 0; i < angles.length; i++) {
        var endCoord = endCoordinates[i];
        var gripCoord = gripCoordinates[i];
        var angle = angles[i];
		if (i==angles.length-1) {
			angvel = "";
		}
		else
			{
				var angvel = angularvel[i];
			}
		
        clipboardData += endCoord.x + '\t' + endCoord.y + '\t' +
                         gripCoord.x + '\t' + gripCoord.y + '\t' +
                         angle  + '\t' + angvel + '\n';
    }

    // Create a temporary textarea element to hold the data
    var tempTextarea = document.createElement('textarea');
    tempTextarea.value = clipboardData;
    document.body.appendChild(tempTextarea);

    // Select and copy the data
    tempTextarea.select();
    document.execCommand('copy');

    // Remove the temporary textarea
    document.body.removeChild(tempTextarea);

	// Create the time labels
  var timeLabels = [];
  for ( i = 0; i < angles.length; i++) {
    timeLabels.push((i / 120).toFixed(3));
  }

  // Create the chart data
  var chartData = {
    labels: timeLabels,
    datasets: [
      {
        label: "Angular Position (deg)",
        data: angles,
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        yAxisID: "position",
      },
      {
        label: "Angular Velocity (deg/s)",
        data: angularvel,
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        yAxisID: "velocity",
      },
    ],
  };

// Create the chart options
var chartOptions = {
  responsive: true,
  scales: {
    x: {
      title: {
        display: true,
        text: "Time",
        font: {
          size: 16, // Increase the font size for the x-axis title
        },
      },
      ticks: {
        font: {
          size: 12, // Increase the font size for the x-axis labels
        },
      },
    },
    position: {
      type: "linear",
      position: "left",
      title: {
        display: true,
        text: "Angular Position",
        font: {
          size: 16, // Increase the font size for the y-axis title
        },
      },
      ticks: {
        font: {
          size: 12, // Increase the font size for the y-axis labels
        },
      },
    },
    velocity: {
      type: "linear",
      position: "right",
      title: {
        display: true,
        text: "Angular Velocity",
        font: {
          size: 16, // Increase the font size for the y-axis title
        },
      },
      ticks: {
        font: {
          size: 12, // Increase the font size for the y-axis labels
        },
      },
    },
  },
  plugins: {
    legend: {
      display: true,
      position: "bottom",
      labels: {
        font: {
          size: 14, // Increase the font size for the legend labels
        },
      },
    },
  },
};


  // Create the chart
  var ctx = document.getElementById("chart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: chartData,
    options: chartOptions,
  });

  // Notify the user that the data has been copied
  alert("Data copied to clipboard!");
}
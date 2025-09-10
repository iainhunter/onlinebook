        

var images = [];

// Load images into the array
for (var i = 0; i < 88; i++) {
	var imageName = "vertjump" + String(i).padStart(2, '0');
	var imagePath = "images/" + imageName + ".jpg";
	images.push(imagePath);
}

var currentImageIndex = 0;
var imageContainer = document.getElementById("image-container");
var currentImage = document.getElementById("current-image");
var endCoordinatesTextarea = document.getElementById("coordinates-end");
var txtvelocity = document.getElementById("txtvelocity");
var txtaccel = document.getElementById("txtaccel");
var endCoordinates = [];
var velocities = [];
var accels = [];
var timeInterval = 1/120;

function butterworth(angle,samplingfreq,cutoff) {
	var filteredAngles = [];
	var w = Math.tan(Math.PI * cutoff / 0.802 / samplingfreq);
	var K1 = Math.sqrt(2) * w;
	var K2 = Math.pow(w, 2);
	var a0 = K2 / (1 + K1 + K2);
	var K3 = 2 * a0 / K2;
	var a1 = 2 * a0;
	var a2 = a0;
	var b1 = -2 * a0 + K3;
	var b2 = 1 - 2 * a0 - K3;
	filteredAngles[0] = angle[0];
	filteredAngles[1] = angle[1];
	for (i = 2; i < angle.length-1; i++) {
		filteredAngles[i] = a0 * angle[i] + a1 * angle[i - 1] + a2 * angle[i - 2] + b1 * filteredAngles[i - 1] + b2 * filteredAngles[i - 2];
	}
	var w2 = Math.tan(Math.PI * cutoff / 0.435 / samplingfreq);
	var K12 = Math.sqrt(2) * w2;
	var K22 = Math.pow(w2, 2);
	var a02 = K22 / (1 + K12 + K22);
	var K32 = 2 * a02 / K22;
	var a12 = 2 * a02;
	var a22 = a02;
	var b12 = -2 * a02 + K32;
	var b22 = 1 - 2 * a02 - K32;
	filteredAngles[angle.length - 1] = angle[angle.length - 1];
	filteredAngles[angle.length - 2] = angle[angle.length - 2];
	for (i = angle.length - 3; i >= 0; i--) {
		filteredAngles[i] = a02 * angle[i + 2] + a12 * angle[i + 1] + a22 * angle[i] + b12 * filteredAngles[i + 1] + b22 * filteredAngles[i + 2];
	}
	return filteredAngles;
}


// Click event handler for the image container
imageContainer.addEventListener("click", function(event) {
    if (currentImageIndex === images.length - 1) {
        return; // Do nothing if it's the last image
    }

    var offsetY = 500 - event.offsetY;

	// Add the coordinates to the endCoordinates array
	endCoordinates.push((offsetY/200 - 0.209).toFixed(2));

	// Update the end of bat coordinates textarea
	endCoordinatesTextarea.value = endCoordinates.map(function(coord) {
		return coord;
	}).join("\n");

    // Advance to the next image
    currentImageIndex = (currentImageIndex + 1) % images.length;
    currentImage.src = images[currentImageIndex];

	if (endCoordinates.length == 87) { copyToClipboard(); }
});

// Set the first image
currentImage.src = images[currentImageIndex];

// Function to calculate velocity
function calculateVelocity() {
	var tmpvelocities = [];
	for (var i = 1; i < endCoordinates.length; i++) {
		var deltaY = parseFloat(endCoordinates[i]) - parseFloat(endCoordinates[i - 1]);
		var velocity = deltaY / timeInterval;
		tmpvelocities.push(parseFloat(velocity).toFixed(1));
	}
	return tmpvelocities;
}

// Function to calculate acceleration
function calculateAccel() {
    var tmpaccelerations = [];
    for (var i = 1; i < endCoordinates.length-1; i++) {
        var deltaV = velocities[i] - velocities[i - 1];
        var acceleration = deltaV / timeInterval;
        tmpaccelerations.push(parseFloat(acceleration).toFixed(0));
    }
    return tmpaccelerations;
}

// Copy data to clipboard
function copyToClipboard() {
	endCoordinates = butterworth(endCoordinates,120,6)
	
	// Calculate velocity and acceleration
	txtaccel.value="";
	txtvelocity.value="";
	velocities = calculateVelocity();
	accels = calculateAccel();
    velocities = butterworth(velocities,120,6)
    accels = butterworth(accels,120,6)
	
	for (var i=0; i<endCoordinates.length-1; i++) {
		endCoordinates[i] = parseFloat(endCoordinates[i]).toFixed(2);
		velocities[i] = parseFloat(velocities[i]).toFixed(2);
		accels[i] = parseFloat(accels[i]).toFixed(2);
	}
	
	endCoordinatesTextarea.value = endCoordinates.join("\n");
	txtvelocity.value = velocities.join("\n");
	txtaccel.value = accels.join("\n");
    var clipboardData = '';


    // Prepare the data for copying
    for (var i = 0; i < velocities.length; i++) {
        var endCoord = endCoordinates[i];
        var velocity = velocities[i];
		if (i==velocities.length-1) {
			accel = "";
		}
		else
			{
				var accel = accels[i];
			}
		
        clipboardData += endCoord + '\t' + velocity  + '\t' + accel + '\n';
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
  for ( i = 0; i < velocities.length; i++) {
    timeLabels.push((i / 120).toFixed(3));
  }

// Create the chart data
var chartData = {
  labels: timeLabels,
  datasets: [
    {
      label: "Vertical Velocity (m/s)",
      data: velocities,
      borderColor: "rgb(75, 192, 192)",
      backgroundColor: "rgba(75, 192, 192, 0.2)",
      yAxisID: "velocity",
    },
    {
      label: "Vertical Acceleration (m/s/s)",
      data: accels,
      borderColor: "rgb(255, 99, 132)",
      backgroundColor: "rgba(255, 99, 132, 0.2)",
      yAxisID: "acceleration",
    },
    {
      label: "Hip Height (m)",
      data: endCoordinates,
      borderColor: "rgb(54, 162, 235)",
      backgroundColor: "rgba(54, 162, 235, 0.2)",
      yAxisID: "position",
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
        text: "Hip Height (m)",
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
        text: "Vertical Velocity",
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
    acceleration: {
      type: "linear",
      position: "right",
      title: {
        display: true,
        text: "Vertical Acceleration",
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
var chart = new Chart(ctx, {
  type: "line",
  data: chartData,
  options: chartOptions,
  plugins: [
    {
      id: 'addLinePlugin',
      afterDraw: chart => {
        if (chart.data.labels.length < 40) return; // make sure you have enough data points
        var xAxis = chart.scales.x;
        var xPoint = xAxis.getPixelForValue(chart.data.labels[39]); // gets the pixel value for the 40th data point
        chart.ctx.beginPath();
        chart.ctx.moveTo(xPoint, 0);
        chart.ctx.lineTo(xPoint, chart.height);
        chart.ctx.strokeStyle = '#00dddd'; // the color of the line
        //chart.ctx.stroke();
        chart.ctx.closePath();
      }
    }
  ]
});
document.getElementById("chart").style.backgroundColor = 'white';



  // Notify the user that the data has been copied
  alert("Data copied to clipboard!");
}
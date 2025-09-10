var images = [];

// Load images into the array
for (var i = 0; i < 97; i++) {
    var imageName = "triplejump" + String(i).padStart(2, '0');
    var imagePath = "images/" + imageName + ".jpg";
    images.push(imagePath);
}

var currentImageIndex = 0;
var imageContainer = document.getElementById("image-container");
var currentImage = document.getElementById("current-image");
var trajectoryImage = document.getElementById("trajectory-image");
var trajectoryCanvas = document.getElementById("trajectory-canvas");
var takeoffAngle = document.getElementById("takeoffAngle");

var ctx = trajectoryCanvas.getContext('2d');
ctx.lineWidth = 5; // Set line width
ctx.strokeStyle = "#FF0000"; // Set line color
var endCoordinatesTextarea = document.getElementById("coordinates-end");
var angles = [];
var endCoordinates = [];
var scaledendCoordinates = [];
var energy = [];
var toAngle = 0;

function butterworth(data,samplingfreq,cutoff) {
	var filteredData = [];
	var w = Math.tan(Math.PI * cutoff / 0.802 / samplingfreq);
	var K1 = Math.sqrt(2) * w;
	var K2 = Math.pow(w, 2);
	var a0 = K2 / (1 + K1 + K2);
	var K3 = 2 * a0 / K2;
	var a1 = 2 * a0;
	var a2 = a0;
	var b1 = -2 * a0 + K3;
	var b2 = 1 - 2 * a0 - K3;
	filteredData[0] = data[0];
	filteredData[1] = data[1];
	for (i = 2; i < data.length-1; i++) {
		filteredData[i] = a0 * data[i] + a1 * data[i - 1] + a2 * data[i - 2] + b1 * filteredData[i - 1] + b2 * filteredData[i - 2];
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
	filteredData[data.length - 1] = data[data.length - 1];
	filteredData[data.length - 2] = data[data.length - 2];
	for (i = data.length - 3; i >= 0; i--) {
		filteredData[i] = a02 * data[i + 2] + a12 * data[i + 1] + a22 * data[i] + b12 * filteredData[i + 1] + b22 * filteredData[i + 2];
	}
	return filteredData;
}

trajectoryImage.onload = function() {
    trajectoryCanvas.width = trajectoryImage.width;
    trajectoryCanvas.height = trajectoryImage.height;
    ctx.lineWidth = 2; // Set line width
    ctx.strokeStyle = "yellow"; // Set line color
    }


// Click event handler for the image container
imageContainer.addEventListener("click", function(event) {
    var xValues = endCoordinates.map(obj => obj.x);
	var yValues = endCoordinates.map(obj => obj.y);
	
	xValues = butterworth(xValues,120,6)
	yValues = butterworth(yValues,120,6)

	angles = [];
	for (var i = 1; i < xValues.length; i++) {
		var dx = xValues[i] - xValues[i-1];
		var dy = yValues[i] - yValues[i-1];

		var angleInRadians = Math.PI-Math.atan2(dy, dx);
		var angleInDegrees = angleInRadians * (180 / Math.PI);
		
		angles.push(angleInDegrees);
		if (angles.length == 24) {
			let sum = 0;
			const start = 10;
			const end = 15;

			// Calculate the sum of the elements within the range
			for (let i = start; i <= end; i++) {
			sum += angles[i];
			}

			// Calculate the average
			const average = sum / (end - start + 1);

			// Store the average in the 'toAngle' float variable
			const toAngle = parseFloat(average.toFixed(1)); // Assuming you want to round to 2 decimal places
			console.log(toAngle);
			takeoffAngle.value = toAngle;
		}
	}
	if (currentImageIndex === images.length - 1) {
		copyToClipboard();
        return; // Do nothing if it's the last image
    }

    var offsetX = event.offsetX;
    var offsetY = currentImage.height - event.offsetY;
	var scaledX = Math.round((offsetX)*(2.1/(417-55)) * 100) / 100;
    var scaledY = Math.round((offsetY-55)*(2.1/(417-55)) * 100) / 100;
    
    // Add the coordinates to the endCoordinates array
    endCoordinates.push({x: offsetX, y: offsetY});
	scaledendCoordinates.push({x: scaledX, y: scaledY});

    // Update the end of bat coordinates textarea
    endCoordinatesTextarea.value = scaledendCoordinates.map(function(coord) {
        return "X: " + coord.x + ", Y: " + coord.y;
    }).join("\n");

    // Draw on the trajectory canvas
    if (endCoordinates.length > 1) {
        var prevCoord = endCoordinates[endCoordinates.length - 2];
        var prevScaledCoord = scaledendCoordinates[scaledendCoordinates.length-2];
		ctx.beginPath();
        ctx.moveTo(prevCoord.x, currentImage.height - prevCoord.y);
        ctx.lineTo(offsetX, currentImage.height - offsetY);
        ctx.stroke();

    }

    // Advance to the next image
    currentImageIndex = (currentImageIndex + 1) % images.length;
    currentImage.src = images[currentImageIndex];
});

// Set the first image
currentImage.src = images[currentImageIndex];
trajectoryImage.src = images[0];

// Copy data to clipboard
function copyToClipboard() {
	


	var clipboardData = "";

    // Prepare the data for copying
    for (var i = 0; i < angles.length; i++) {
        var endCoordText = yValues[i];
		
        clipboardData += endCoordText + '\t' + angles + '\n';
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
  for ( i = 0; i < yValues.length; i++) {
    timeLabels.push((i / 120).toFixed(3));
  }

// Create the chart data
var chartData = {
  labels: timeLabels,
  datasets: [
    {
      label: "Angle (deg)",
      data: angles,
      borderColor: "rgb(75, 192, 192)",
      backgroundColor: "rgba(75, 192, 192, 0.2)",
      yAxisID: "gravitationalEnergy",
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
        text: "Bar Height (m)",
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
        text: "Gravitational Energy (J)",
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
        text: "Kinetic Energy (J)",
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

  // Notify the user that the data has been copied
  alert("Data copied to clipboard!");
	return;
	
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
        chart.ctx.stroke();
        chart.ctx.closePath();
      }
    }
  ]
});




}
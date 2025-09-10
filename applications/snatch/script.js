var images = [];

// Load images into the array
for (var i = 0; i < 93; i++) {
    var imageName = "snatch" + String(i).padStart(2, '0');
    var imagePath = "images/" + imageName + ".jpg";
    images.push(imagePath);
}

var currentImageIndex = 0;
var imageContainer = document.getElementById("image-container");
var currentImage = document.getElementById("current-image");
var trajectoryImage = document.getElementById("trajectory-image");
var trajectoryCanvas = document.getElementById("trajectory-canvas");
var ctx = trajectoryCanvas.getContext('2d');
ctx.lineWidth = 5; // Set line width
ctx.strokeStyle = "#FF0000"; // Set line color
var endCoordinatesTextarea = document.getElementById("coordinates-end");
var kineticEnergyTextarea = document.getElementById("kinetic-energy");
var gravitationalEnergyTextarea = document.getElementById("gravitational-energy");
var totalEnergyTextarea = document.getElementById("total-energy");
var endCoordinates = [];
var scaledendCoordinates = [];
var energy = [];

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
        

		// Calculate energies here, for example:
		var kineticEnergy = 0; // calculated kinetic energy
		var gravitationalEnergy = 0; // calculated gravitational energy
		var velocity = Math.sqrt(Math.pow(scaledX-prevScaledCoord.x,2) + Math.pow(scaledY-prevScaledCoord.y,2))/(1/240);
		kineticEnergy = 0.5*40*Math.pow(velocity,2);
		gravitationalEnergy = 40*9.8*scaledY;
		var totalEnergy = kineticEnergy + gravitationalEnergy; // total energy

		energy.push({kinetic: kineticEnergy, gravitational: gravitationalEnergy, total: totalEnergy});

		// Update the textareas
		kineticEnergyTextarea.value = energy.map(function(coord) {
			return Math.round(coord.kinetic);
		}).join("\n");
		
		gravitationalEnergyTextarea.value = energy.map(function(coord) {
			return Math.round(coord.gravitational);
		}).join("\n");
		totalEnergyTextarea.value = energy.map(function(coord) {
			return Math.round(coord.total);
		}).join("\n");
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
	
	var yValues = endCoordinates.map(obj => obj.y);
	var kineticEnergy = energy.map(obj => obj.kinetic);
	var gravitationalEnergy = energy.map(obj => obj.gravitational);
	var totalEnergy = energy.map(obj => obj.total);
	
	yValues = butterworth(yValues,120,6)
	kineticEnergy = butterworth(kineticEnergy,120,6)
	gravitationalEnergy = butterworth(gravitationalEnergy,120,6)
	totalEnergy = butterworth(totalEnergy,120,6)
	
	
	console.log("GE: " + energy.gravitationalEnergy);
	console.log("KE: " + kineticEnergy);
	console.log("Height: " + yValues);
	
	var clipboardData = "";

    // Prepare the data for copying
    for (var i = 0; i < kineticEnergy.length; i++) {
        var endCoordText = yValues[i];
		if (i==endCoordText.length-1) {
			kineticEnergyText[i] = "";
			gravitationalEnergyText[i] = "";
			totalEnergyText[i] = "";
		}
		else
			{
				var kineticEnergyText = kineticEnergy[i];
				var gravitationalEnergyText = gravitationalEnergy[i];
				var totalEnergyText = totalEnergy[i];
			}
		
        clipboardData += endCoordText + '\t' + kineticEnergyText  + '\t' + gravitationalEnergyText + '\t' + totalEnergyText + '\n';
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
      label: "Gravitational Energy (J)",
      data: gravitationalEnergy,
      borderColor: "rgb(75, 192, 192)",
      backgroundColor: "rgba(75, 192, 192, 0.2)",
      yAxisID: "GE",
    },
    {
      label: "Kinetic Energy (J)",
      data: kineticEnergy,
      borderColor: "rgb(255, 99, 132)",
      backgroundColor: "rgba(255, 99, 132, 0.2)",
      yAxisID: "KE",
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
    GE: {
      type: "linear",
      position: "left",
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
    KE: {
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


// Create the chart
var ctx = document.getElementById("chart").getContext("2d");
var chart = new Chart(ctx, {
  type: "line",
  data: chartData,
  options: chartOptions,
});



  // Notify the user that the data has been copied
  alert("Data copied to clipboard!");
}
document.addEventListener('DOMContentLoaded', function() {
    let scatterChart;
    let dataStorage = {}; // Object to store datasets by running speed

    // Function to convert speed to pace
    function speedToPace(speed) {
        let pacePerMile = 26.8224 / speed; // Conversion factor from m/s to min/mi
        let minutes = Math.floor(pacePerMile);
        let seconds = Math.round((pacePerMile - minutes) * 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')} min/mi`;
    }

    // Function to calculate drag force
    function calculateDragForce(runningSpeed, windSpeed) {
        const coefficientOfDrag = 0.8;
        const frontalArea = 1.0;
        const airDensity = 1.2;
        const velocity = runningSpeed - windSpeed;
        const dragForce = 0.5 * coefficientOfDrag * frontalArea * airDensity * Math.pow(velocity, 2);
        return dragForce.toFixed(2); // Rounds to 2 decimal places
    }

    // Function to create a single select box
    function createSelectBox(options, id, defaultValue) {
        const select = document.createElement('select');
        select.id = id;
        options.forEach(function(option) {
            const opt = document.createElement('option');
            opt.value = option;
            opt.textContent = option;
            if (option === defaultValue) {
                opt.selected = true;
            }
            select.appendChild(opt);
        });
        return select;
    }

// Function to update data storage
function updateDataStorage(runningSpeed, wind, dragForce) {
    // If this speed doesn't have an entry yet, create an empty array for it
    if (!dataStorage[runningSpeed]) {
        dataStorage[runningSpeed] = [];
    }

    // Find if a data point with the same wind value already exists
    let existingDataPointIndex = dataStorage[runningSpeed].findIndex(dp => dp.x === wind);

    if (existingDataPointIndex !== -1) {
        // Update the existing data point
        dataStorage[runningSpeed][existingDataPointIndex] = { x: wind, y: parseFloat(dragForce) };
    } else {
        // If no existing wind speed is found, add the new data point
        dataStorage[runningSpeed].push({ x: wind, y: parseFloat(dragForce) });
    }
}

    // Function to get a unique color based on index
    function getColor(index) {
        const colors = [
            'rgba(54, 162, 235, 0.5)',   // Blue
            'rgba(255, 99, 132, 0.5)',   // Red
            'rgba(255, 206, 86, 0.5)',   // Yellow
            'rgba(75, 192, 192, 0.5)',   // Green
            'rgba(153, 102, 255, 0.5)',  // Purple
            'rgba(255, 159, 64, 0.5)',   // Orange
            'rgba(231, 233, 237, 0.5)',  // Gray
            'rgba(255, 205, 210, 0.5)'   // Pink
        ];
        
        return colors[index % colors.length];
    }

// Function to update the chart
function updateChart() {
    scatterChart.data.datasets = Object.keys(dataStorage).map((speed, index) => {
        // Sort the data by the x-value (wind speed) before mapping to the dataset
        const sortedData = dataStorage[speed].sort((a, b) => a.x - b.x);
        return {
            label: `Running Speed: ${speed} m/s`,
            data: sortedData,
            backgroundColor: getColor(index), // Get a unique color based on the index
            borderColor: getColor(index).replace('0.5', '1'), // Darker color for the border
            showLine: true, // Connect the data points with a line
            lineTension: 0, // Set to 0 for straight lines
            fill: false // No fill under the line
        };
    });
    scatterChart.update();
}

    // Function to initialize the chart
    function initializeChart() {
        const ctx = document.getElementById('scatterChart').getContext('2d');
        scatterChart = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: []
            },
            options: {
                scales: {
                    x: {
                        type: 'linear',
                        position: 'bottom',
                        title: {
                            display: true,
                            text: 'Wind Speed (m/s)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Drag Force (N)'
                        }
                    }
                }
            }
        });
    }

    // Function to create a new row in the table
    function createRow(rowIndex) {
        const tableBody = document.getElementById('speedWindTable').querySelector('tbody');
        const row = document.createElement('tr');

        // Create select box for running speed with default value 4 m/s
        const runningSpeedOptions = [3, 4, 5, 6, 7, 8, 9, 10];
        const runningSpeedSelect = createSelectBox(runningSpeedOptions, `runningSpeed-${rowIndex}`, 4);
        const runningSpeedCell = document.createElement('td');
        runningSpeedCell.appendChild(runningSpeedSelect);
        row.appendChild(runningSpeedCell);

        // Create pace label
        const paceLabel = document.createElement('span');
        paceLabel.id = `paceLabel-${rowIndex}`;
        paceLabel.textContent = speedToPace(4); // Default pace for 4 m/s
        runningSpeedCell.appendChild(paceLabel);

        // Create select box for wind speed with default value 0 m/s
        const windSpeedOptions = Array.from({ length: 21 }, (_, i) => i - 10); // From -10 to +10 m/s
        const windSpeedSelect = createSelectBox(windSpeedOptions, `windSpeed-${rowIndex}`, 0);
        const windSpeedCell = document.createElement('td');
        windSpeedCell.appendChild(windSpeedSelect);
        row.appendChild(windSpeedCell);

        // Calculate and display default drag force
        const dragForce = calculateDragForce(4, 0); // Default values for 4 m/s and 0 m/s wind
        const dragForceCell = document.createElement('td');
        dragForceCell.textContent = dragForce;
        row.appendChild(dragForceCell);

        tableBody.appendChild(row);

        // Add change event listener for running speed select box
        runningSpeedSelect.addEventListener('change', function() {
            const selectedSpeed = parseFloat(this.value);
            const selectedWind = parseFloat(windSpeedSelect.value);
            const newPace = speedToPace(selectedSpeed);
            const newDragForce = calculateDragForce(selectedSpeed, selectedWind);
            paceLabel.textContent = newPace;
            dragForceCell.textContent = newDragForce;
            updateDataStorage(selectedSpeed, selectedWind, newDragForce);
            updateChart();
        });

        // Add change event listener for wind speed select box
        windSpeedSelect.addEventListener('change', function() {
            const selectedSpeed = parseFloat(runningSpeedSelect.value);
            const selectedWind = parseFloat(this.value);
            const newDragForce = calculateDragForce(selectedSpeed, selectedWind);
            dragForceCell.textContent = newDragForce;
            updateDataStorage(selectedSpeed, selectedWind, newDragForce);
            updateChart();
        });

        // Update chart with default values for the first row
        if (rowIndex === 0) {
            updateDataStorage(4, 0, dragForce); // 4 m/s and 0 m/s wind
            updateChart();
        }
    }

    // Add event listener for "Add Row" button
    document.getElementById('addRowButton').addEventListener('click', function() {
        const tableBody = document.getElementById('speedWindTable').querySelector('tbody');
        createRow(tableBody.rows.length);
    });

    // Initialize chart and create the first row in the table
    initializeChart();
    createRow(0);
});

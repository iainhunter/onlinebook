// Function to load and parse CSV data
async function loadCSVData(filePath) {
    let response = await fetch(filePath);
    let data = await response.text();
    return Papa.parse(data, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true
    }).data;
}

// Function to plot the data
function plotData(chartId, data) {
    const ctx = document.getElementById(chartId).getContext('2d');
    const datasets = [{
        label: 'Elbow Angle',
        data: data.map(d => d['Elbow Angle']),
        borderColor: chartId === 'curl20Chart' ? 'green' : 'blue', // Green for curl20Chart, blue for curl10Chart
        yAxisID: 'y',
        pointRadius: 0, // Remove points
        lineTension: 0.8 // Add line tension for smoothing
    }, {
        label: 'Biceps RMS',
        data: data.map(d => d['Biceps RMS']),
        borderColor: chartId === 'curl20Chart' ? 'fuchsia' : 'red', // Fuchsia for curl20Chart, red for curl10Chart
        yAxisID: 'y1',
        pointRadius: 0, // Remove points
        lineTension: 0.8 // Add line tension for smoothing
    }];

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(d => d['Time (s)']),
            datasets: datasets
        },
        options: {
            scales: {
                y: {
                    // For Chart.js version 3 or later, use `title` instead of `scaleLabel`
                    title: {
                        display: true,
                        text: 'Elbow Angle (deg)'
                    }
                },
                y1: {
                    title: {
                        display: true,
                        text: 'EMG (% of max)'
                    },
                    min: 0, // set minimum value
                    max: 100, // set maximum value
                    // Make sure the `id` property is set for y1 axis
                    id: 'y1',
                    position: 'right',
                    grid: {
                        drawOnChartArea: false,
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Time (s)'
                    }
                }
            }
        }
        
        
        
    });
}


// Load and plot the data for both files
document.addEventListener('DOMContentLoaded', async () => {
    const curl20Data = await loadCSVData('curl20.csv');
    plotData('curl20Chart', curl20Data);

    const curl10Data = await loadCSVData('curl10.csv');
    plotData('curl10Chart', curl10Data);
});

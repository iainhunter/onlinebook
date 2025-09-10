async function fetchData() {
    const response = await fetch('data.csv');
    const data = await response.text();
    return Papa.parse(data, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
    }).data;
}

function createChart(ctx, data, labels, yAxesConfig) {
    let scales = {};
    yAxesConfig.forEach((axisConfig, index) => {
        scales[`y${index}`] = {
            ...axisConfig,
            title: {
                display: true,
                text: axisConfig.axisLabel // Add the axis label here
            }
        };
    });

    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: data.map(dataset => ({
                ...dataset,
                pointRadius: 0,
                lineTension: 0.8
            })),
        },
        options: {
            scales: scales,
            plugins: {
                annotation: {
                    annotations: []
                }
            },
            legend: {
                position: 'bottom'
            }
        },
    });
}

function prepareDataForChart(data, forceKey, angleKey, emg1Key, emg2Key) {
    const forceData = data.map(item => item[forceKey]);
    const angleData = data.map(item => item[angleKey]);
    const emg1Data = data.map(item => item[emg1Key]);
    const emg2Data = data.map(item => item[emg2Key]);
    const labels = data.map(item => item['Time']);

    return {
        labels: labels,
        forceData: forceData,
        angleData: angleData,
        emg1Data: emg1Data,
        emg2Data: emg2Data,
    };
}

function drawVerticalLine(canvas, chart, frameNumber, totalFrames) {
    const ctx = canvas.getContext('2d');
    const canvasWidth = 600; // Fixed width of the chart
    const x = (frameNumber / totalFrames) * canvasWidth; // Calculate x-coordinate

    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.stroke();
}


document.addEventListener('DOMContentLoaded', async function () {
    const rawData = await fetchData();
    const leftData = prepareDataForChart(rawData, 'frontfoot-ap', 'Lankle', 'EMG1', 'EMG3');
    const rightData = prepareDataForChart(rawData, 'backfoot-ap', 'Rankle', 'EMG2', 'EMG4');

    const ctxLeft = document.getElementById('leftAnkleChart').getContext('2d');
    const ctxRight = document.getElementById('rightAnkleChart').getContext('2d');

    const leftAnkleChart = createChart(ctxLeft, [
        {
            label: 'Front Foot AP Force',
            data: leftData.forceData,
            borderColor: 'blue',
            yAxisID: 'y1',
            pointRadius: 0 // No points on the line
        },
        {
            label: 'Left Ankle Angle',
            data: leftData.angleData,
            borderColor: 'green',
            yAxisID: 'y2',
            pointRadius: 0
        },
        {
            label: 'Left Soleus',
            data: leftData.emg1Data,
            borderColor: 'red',
            yAxisID: 'y3',
            pointRadius: 0
        },
        {
            label: 'Left Gastroc',
            data: leftData.emg2Data,
            borderColor: 'purple',
            yAxisID: 'y3',
            pointRadius: 0
        }], leftData.labels, [
        { type: 'linear', position: 'left', axisLabel: 'EMG (mV)' },
        { type: 'linear', position: 'right', axisLabel: 'AP Force (N)' },
        { type: 'linear', position: 'right', axisLabel: 'Angle (deg)' }
    ]);

    const rightAnkleChart = createChart(ctxRight, [
        {
            label: 'Front Foot AP Force',
            data: rightData.forceData,
            borderColor: 'blue',
            yAxisID: 'y1',
            pointRadius: 0 // No points on the line
        },
        {
            label: 'Right Ankle Angle',
            data: rightData.angleData,
            borderColor: 'green',
            yAxisID: 'y2',
            pointRadius: 0
        },
        {
            label: 'Right Soleus',
            data: rightData.emg1Data,
            borderColor: 'red',
            yAxisID: 'y3',
            pointRadius: 0
        },
        {
            label: 'Right Gastroc',
            data: rightData.emg2Data,
            borderColor: 'purple',
            yAxisID: 'y3',
            pointRadius: 0
        }], rightData.labels, [
        { type: 'linear', position: 'left', axisLabel: 'EMG (mV)' },
        { type: 'linear', position: 'right', axisLabel: 'AP Force (N)' },
        { type: 'linear', position: 'right', axisLabel: 'Angle (deg)' }
    ]);

    const video = document.getElementById('motionVideo');
    const frameRate = 50; // Assuming 50Hz video frame rate

    const leftOverlay = document.getElementById('leftAnkleOverlay');
    const rightOverlay = document.getElementById('rightAnkleOverlay');

    // Adjust size of overlay canvases to match the charts
    leftOverlay.width = leftAnkleChart.width;
    leftOverlay.height = leftAnkleChart.height;
    rightOverlay.width = rightAnkleChart.width;
    rightOverlay.height = rightAnkleChart.height;

    document.getElementById('btnGun').addEventListener('click', function() {
        totalFrames = 101;
        video.currentTime = 50 / frameRate; // Assuming frameRate is defined
        drawVerticalLine(leftOverlay, leftAnkleChart, 50, totalFrames); // Assuming totalFrames is defined
        drawVerticalLine(rightOverlay, rightAnkleChart, 50, totalFrames);
    });

    document.getElementById('btnBackFootLeaving').addEventListener('click', function() {
        totalFrames = 101;
        video.currentTime = 60 / frameRate;
        drawVerticalLine(leftOverlay, leftAnkleChart, 60, totalFrames); // Assuming totalFrames is defined
        drawVerticalLine(rightOverlay, rightAnkleChart, 60, totalFrames);
    });

    document.getElementById('btnFrontFootLeaving').addEventListener('click', function() {
        totalFrames = 101;
        video.currentTime = 71 / frameRate;
        drawVerticalLine(leftOverlay, leftAnkleChart, 71, totalFrames); // Assuming totalFrames is defined
        drawVerticalLine(rightOverlay, rightAnkleChart, 71, totalFrames);
    });
});
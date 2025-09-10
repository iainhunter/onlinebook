document.addEventListener('DOMContentLoaded', function() {
    
    // Function to synchronize sliders
    function syncSliders(changedSlider) {
        const bicepsBrachii = document.getElementById('bicepsBrachii');
        const brachialis = document.getElementById('brachialis');
        const brachioradialis = document.getElementById('brachioradialis');

        if (changedSlider === bicepsBrachii) {
            brachialis.value = bicepsBrachii.value;
            brachioradialis.value = 10.5 + (parseFloat(bicepsBrachii.value) - 2) * 2.5;
        } else if (changedSlider === brachialis) {
            bicepsBrachii.value = brachialis.value;
            brachioradialis.value = 10.5 + (parseFloat(brachialis.value) - 2) * 2.5;
        } else { // brachioradialis changed
            let computedValue = 2 + (parseFloat(brachioradialis.value) - 10.5) * 0.4;
            bicepsBrachii.value = computedValue.toFixed(1);
            brachialis.value = computedValue.toFixed(1);
        }
        
        document.getElementById('bicepsBrachiiValue').textContent = bicepsBrachii.value;
        document.getElementById('brachialisValue').textContent = brachialis.value;
        document.getElementById('brachioradialisValue').textContent = brachioradialis.value;
    }

    // Event listeners for each slider
    document.getElementById('bicepsBrachii').addEventListener('input', function() {
        syncSliders(this);
    });

    document.getElementById('brachialis').addEventListener('input', function() {
        syncSliders(this);
    });

    document.getElementById('brachioradialis').addEventListener('input', function() {
        syncSliders(this);
    });

    // Your existing code for the chart and animation
    let velocityChart = null; // Store the chart instance

    document.getElementById('start').addEventListener('click', function() {
        // Declare and get values from the sliders
    let bicepsDistance = parseFloat(document.getElementById('bicepsBrachii').value) / 100;  // Convert cm to meters
    let brachialisDistance = parseFloat(document.getElementById('brachialis').value) / 100;  // Convert cm to meters
    let radialisDistance = parseFloat(document.getElementById('brachioradialis').value) / 100;  // Convert cm to meters
    let m = parseFloat(document.getElementById('dumbellmass').value);  

    // Checking if any of the distances are NaN or out of expected range
    if (isNaN(bicepsDistance) || bicepsDistance <= 0 || bicepsDistance > 0.04 || 
        isNaN(brachialisDistance) || brachialisDistance <= 0 || brachialisDistance > 0.04 ||
        isNaN(radialisDistance) || radialisDistance <= 0.1 || radialisDistance > 0.155) {
        alert('Please adjust the sliders to valid distances!');
        return;
    }

        const L_meters = 0.4;  // meters
      
        // Incrementally calculate the total time of movement
        const totalDisplacement = 140;
        let accumulatedAngle = [];
        let accumulatedAngleDeg = [];
        let incrementalTime = 0.01;
        let accumulatedTime = 0;
        let muscleforce = 0;
        let n=0;
        let angularVelocityData = [];
        let muscleForceData = [];
        let totalTime = 0;
        accumulatedAngle[0] = 0;
        accumulatedAngleDeg[0] = 0;
        let torquedata = [];
        let animationTime = [];
        incTime1 = -0.1 * radialisDistance+0.02;
        incTime2 = -0.25 * brachialisDistance + 0.015;
        incTime3 = -0.25 * bicepsDistance + 0.015;
        incrementalTime = (incTime1 + incTime2 + incTime3)/3; //Adjusting for muscle length required change
        console.log(incTime1 + " " + incTime2 + " " + incTime3 + " " + (incTime1 + incTime2 + incTime3)/3);

        while (accumulatedAngleDeg[n] < totalDisplacement) {
            n=n+1;
            accumulatedTime = accumulatedTime + incrementalTime;
            animationTime[n] = accumulatedTime/100;
            muscleforceBiceps = -0.0565 * Math.pow(accumulatedAngleDeg[n-1], 2) + 9.096 * accumulatedAngleDeg[n-1] + 330;
            muscleforceBrachialis = -0.0565 * Math.pow(accumulatedAngleDeg[n-1], 2) + 9.096 * accumulatedAngleDeg[n-1] + 330;
            muscleforceRadialis = -0.0565 * Math.pow(accumulatedAngleDeg[n-1], 2) + 9.096 * accumulatedAngleDeg[n-1] + 330;
            torque = muscleforceBiceps * bicepsDistance + muscleforceBrachialis * brachialisDistance + muscleforceRadialis * radialisDistance - 2 * 9.8 * 0.2 - m * 9.8 * 0.4;
            if (torque<=0) {alert("Dumbell is too heavy to lift.  Try a different mass or tendon insertion point."); break;}
            angularAcc = torque/(1/3*(2+m)*Math.pow(4,2));
            torquedata[n] = muscleforceBiceps + muscleforceBrachialis + muscleforceRadialis;
            angularVelocityData[n] = angularAcc * incrementalTime;
            accumulatedAngle[n] = accumulatedAngle[n-1] + angularVelocityData[n] * incrementalTime;   
            accumulatedAngleDeg[n] = accumulatedAngle[n] * 57.3;  
            muscleForceData.push(muscleforce);   
            console.log(n + " " + incrementalTime + " " + accumulatedTime + " " + accumulatedAngleDeg[n] + " " + torquedata[n] + " " + muscleforceBiceps + " " + muscleforceBrachialis + " " + muscleforceRadialis);
            totalTime=accumulatedTime/100;
            if (n==1000000) {break};
        }
        const intervals = n/accumulatedTime*100;

        // Destroy the existing chart if it exists
        if (velocityChart) {
            velocityChart.destroy();
        }

        // Create chart data arrays
        let chartLabels = [];
        let angularVelocityChartData = [];
        let torqueChartData = [];

        // Fill in chart data arrays
        for (let i = 0; i <= n; i++) {
            chartLabels.push(i / intervals); // Round to integer
            angularVelocityChartData.push(angularVelocityData[i]*57.3);
            torqueChartData.push(torquedata[i]);
            //console.log("Time: " + animationTime[i] + " Angle: " + accumulatedAngleDeg[i]);
        }

         // Create the new chart
         const ctx = document.getElementById('velocityChart').getContext('2d');
         velocityChart = new Chart(ctx, {
             type: 'line',
             data: {
                 labels: chartLabels,
                 datasets: [
                    {
                        label: 'Angular Velocity',
                        data: angularVelocityChartData,
                        borderColor: 'blue',
                        fill: false,
                        pointRadius: 0,  // This removes the display of data points
                        yAxisID: 'angularVelocityYAxis'
                    },
                    {
                        label: 'Muscle Torque',
                        data: torqueChartData,
                        borderColor: 'green',
                        fill: false,
                        pointRadius: 0,  // This removes the display of data points
                        yAxisID: 'torqueYAxis'
                    }
                ]
                
             },
             options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        type: 'linear',
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Time (s)'
                        }
                    },
                    angularVelocityYAxis: {
                        type: 'linear',
                        position: 'left', // Position on the left side
                        title: {
                            display: true,
                            text: 'Angular Velocity (deg/s)'
                        },
                        min: 0,  // Explicitly set the minimum value of the y-axis to 0
                    },
                    torqueYAxis: {
                        type: 'linear',
                        position: 'right', // Position on the right side
                        title: {
                            display: true,
                            text: 'Torque (Nm)'
                        },
                        min: 0,  // Explicitly set the minimum value of the y-axis to 0
                    }
                }
            }
         });

        // Display the total time
        let totalTimeDiv = document.getElementById('totaltime');
        totalTimeDiv.innerHTML = `Total time of movement: ${totalTime.toFixed(2)} seconds`;



        // Animation
let forearm = document.querySelector('.forearm');
let rotation = -20;  // Starting angle
let dataIndex = 0;  // Index to traverse the animationTime and accumulatedAngleDeg arrays
let rangeofmotion = 0;

let animationInterval = setInterval(function() {
    if (dataIndex < animationTime.length - 1) {
        let timeInterval = (animationTime[dataIndex + Math.round(totalTime*100)] - animationTime[dataIndex]) * 1000;  // Convert time difference between successive frames from seconds to milliseconds
        let angleChange = accumulatedAngleDeg[dataIndex +  Math.round(totalTime*100)] - accumulatedAngleDeg[dataIndex];  // Calculate angle change during the current interval

        rotation -= angleChange;  // Subtract because the rotation is in the opposite direction
        rangeofmotion = rangeofmotion+angleChange;
        //console.log("Angle change: " + angleChange + " range of motion: " + rangeofmotion);
        if (rangeofmotion > 140) {clearInterval(animationInterval);}
        forearm.style.transform = `rotate(${rotation}deg)`;

        dataIndex++;
        
        // Adjust the interval for the next iteration
        //clearInterval(animationInterval);
        //animationInterval = setInterval(arguments.callee, timeInterval);
    } else {
        clearInterval(animationInterval);
    }
}, (animationTime[2] - animationTime[1]) * 1000);  // Initial interval is the time difference between the first two frames



    });
    // Initialize the display values of sliders
    document.getElementById('bicepsBrachiiValue').textContent = document.getElementById('bicepsBrachii').value;
    document.getElementById('brachialisValue').textContent = document.getElementById('brachialis').value;
    document.getElementById('brachioradialisValue').textContent = document.getElementById('brachioradialis').value;
});
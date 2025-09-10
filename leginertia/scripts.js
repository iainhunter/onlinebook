document.addEventListener("DOMContentLoaded", function() {
    // Define the function to calculate angular inertia
    function calculateInertia() {
        // Radii of gyration (as fraction of segment length)
        const thighRadiusOfGyration = 0.30;
        const shankRadiusOfGyration = 0.302;
        const footRadiusOfGyration = 0.475;

        // Masses of the segments
        const thighMass = parseFloat(document.getElementById('thighMass').value);
        const shankMass = parseFloat(document.getElementById('shankMass').value);
        const ankleMass = parseFloat(document.getElementById('ankleMass').value);

        // TODO: Get lengths of the segments (if needed for accurate calculation)

        // Calculate angular inertia for each segment
        const thighInertia = thighMass * Math.pow(thighRadiusOfGyration, 2);
        const shankInertia = shankMass * Math.pow(shankRadiusOfGyration, 2);
        const footInertia = ankleMass * Math.pow(footRadiusOfGyration, 2);

        // Sum the inertias to get the overall inertia
        const totalInertia = thighInertia + shankInertia + footInertia;

        document.getElementById('angularInertia').value = totalInertia.toFixed(2);
    }

    // Attach event listeners to sliders for real-time updates
    document.getElementById('kneeAngle').addEventListener('input', function (e) {
        document.getElementById('kneeAngleValue').textContent = e.target.value;
        calculateInertia();  // Recalculate inertia when the slider changes
    });

    document.getElementById('ankleAngle').addEventListener('input', function (e) {
        document.getElementById('ankleAngleValue').textContent = e.target.value;
        calculateInertia();  // Recalculate inertia when the slider changes
    });

    // Calculate inertia upon page load
    calculateInertia();
});

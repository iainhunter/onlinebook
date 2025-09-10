document.addEventListener("DOMContentLoaded", function() {
    // Radii of gyration (as fraction of segment length)
    const thighRadiusOfGyration = 0.30;
    const shankRadiusOfGyration = 0.302;

    // Lengths of the segments in meters
    const thighLength = 0.45;  // 45cm
    const shankLength = 0.47;  // 47cm
    const footLength = 0.31;   // 31cm

    // Calculate angular inertia
    function calculateInertia() {
        // Get the knee angle from the slider in radians
        const kneeAngleRadians = parseFloat(document.getElementById('kneeAngle').value) * Math.PI / 180;

        // Radii of gyration in meters
        const shankRadiusOfGyrationM = shankLength * shankRadiusOfGyration;

        // Calculate the radius of rotation for the shank using the Law of Cosines
        const radiusRotationShank = Math.sqrt(
            Math.pow(thighLength, 2) + 
            Math.pow(shankRadiusOfGyrationM, 2) - 
            2 * thighLength * shankRadiusOfGyrationM * Math.cos(kneeAngleRadians)
        );

        // Estimate radius of rotation for the foot
        const radiusRotationFoot = radiusRotationShank + footLength / 2;

        // Masses of the segments
        const thighMass = parseFloat(document.getElementById('thighMass').value);
        const shankMass = parseFloat(document.getElementById('shankMass').value);
        const ankleMass = parseFloat(document.getElementById('ankleMass').value);

        // Calculate angular inertia for each segment using the updated formula
        const thighInertia = thighMass * Math.pow(thighRadiusOfGyration * thighLength, 2);
        const shankInertia = shankMass * (Math.pow(shankRadiusOfGyrationM, 2) + Math.pow(radiusRotationShank, 2));
        const footInertia = ankleMass * Math.pow(radiusRotationFoot, 2);

        // Sum the inertias to get the overall inertia
        const totalInertia = thighInertia + shankInertia + footInertia;

        document.getElementById('angularInertia').value = totalInertia.toFixed(2);
        document.getElementById('hipToThighCoM').value = (thighLength / 2).toFixed(2);
        document.getElementById('hipToShankCoM').value = (radiusRotationShank - shankLength / 2).toFixed(2);
        document.getElementById('hipToFootCoM').value = radiusRotationFoot.toFixed(2);
        document.getElementById('kneeAngleValue').textContent = (kneeAngleRadians * 180 / Math.PI).toFixed(0);

        // Adjust the rotation of the lower leg image based on the knee angle
        const lowerLegRotation = 90 - parseFloat(document.getElementById('kneeAngle').value);

        document.getElementById('lowerLeg').style.transform = `rotate(${lowerLegRotation}deg)`;
    }

    // Attach event listeners to sliders for real-time updates
    document.getElementById('kneeAngle').addEventListener('input', calculateInertia);

    // Calculate inertia upon page load
    calculateInertia();
});

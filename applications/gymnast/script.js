window.addEventListener('DOMContentLoaded', function() {
  var videoPlayer = document.getElementById('videoPlayer');
  var scrubber = document.getElementById('scrubber');
  var timecode = document.getElementById('timecode');
  var playPauseButton = document.getElementById('playPauseButton');
  var stepBackwardButton = document.getElementById('stepBackwardButton');
  var stepForwardButton = document.getElementById('stepForwardButton');
  var timeInputs = document.querySelectorAll('.timeInput');
  var tableRows = document.querySelectorAll('table tr');

  var frameRate = 30; // Adjust this value to match your video's frame rate

  videoPlayer.addEventListener('waiting', function() {
    console.log('Video is waiting for more data');
  });

  videoPlayer.addEventListener('loadedmetadata', function() {
    scrubber.max = videoPlayer.duration;
  });

  videoPlayer.addEventListener('timeupdate', function() {
    scrubber.value = videoPlayer.currentTime;
    updateTimecode();
  });

  scrubber.addEventListener('input', function() {
    videoPlayer.currentTime = scrubber.value;
    updateTimecode();
  });

  scrubber.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      videoPlayer.currentTime -= 1 / frameRate;
      updateTimecode();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      videoPlayer.currentTime += 1 / frameRate;
      updateTimecode();
    }
  });

  playPauseButton.addEventListener('click', function() {
    if (videoPlayer.paused) {
      videoPlayer.play();
      playPauseButton.textContent = 'Pause';
    } else {
      videoPlayer.pause();
      playPauseButton.textContent = 'Play';
    }
  });

  stepBackwardButton.addEventListener('click', function() {
    videoPlayer.currentTime -= 1 / frameRate;
    updateTimecode();
  });

  stepForwardButton.addEventListener('click', function() {
    videoPlayer.currentTime += 1 / frameRate;
    updateTimecode();
  });

timeInputs.forEach(function(input, index) {
  input.addEventListener('input', function() {
    var timeValue = parseFloat(input.value);
    var angularVelocityRad = (timeValue !== 0) ? ((8 * Math.PI) / timeValue).toFixed(1) : '';
    var angularVelocityDeg = (timeValue !== 0) ? Math.round(1440 / timeValue) : '';
    var angularMomentum = 18;
	var mass = 50;
	var angularInertia = angularMomentum/angularVelocityRad;
	var radiusOfGyration = Math.sqrt(angularInertia/mass);
	
    var angularVelocityInputs = tableRows[index + 1].querySelectorAll('.angularVelocityInput');
    var massInputs = tableRows[index + 1].querySelectorAll('.massInput');
    var angularMomentumInputs = tableRows[index + 1].querySelectorAll('.angularMomentumInput');
    var angularInertiaInputs = tableRows[index + 1].querySelectorAll('.angularInertiaInput');
	var radiusInputs = tableRows[index + 1].querySelectorAll('.radiusInput');
	
    angularVelocityInputs[0].textContent = angularVelocityRad;
    angularVelocityInputs[1].textContent = angularVelocityDeg;
	angularMomentumInputs[0].textContent = angularMomentum;
	massInputs[0].textContent = mass;
	angularInertiaInputs[0].textContent = angularInertia.toFixed(2);
	radiusInputs[0].textContent = radiusOfGyration.toFixed(2);
  });
});



function updateTimecode() {
  var playbackTime = videoPlayer.currentTime; // This is the current playback time
  var realTime = playbackTime / 26; // This adjusts for the 240Hz recording

  var wholeSeconds = Math.floor(realTime);
  var fractionalSeconds = (realTime % 1).toFixed(3).slice(2);

  timecode.textContent = wholeSeconds + '.' + fractionalSeconds;
}


  updateTimecode(); // Initialize timecode display as "0.00"
});

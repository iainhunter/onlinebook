var vTag = document.getElementById('video');
vTag.play();
var wasPausedBefore1 = 0;
var wasPausedBefore2 = 0;
var wasPausedBefore3 = 0;

vTag.ontimeupdate = function(e) {
    cTime = vTag.currentTime;
    if (cTime < 1) { 
        wasPausedBefore1 = 0; 
        wasPausedBefore2 = 0; 
        wasPausedBefore3 = 0;
    } else if (cTime > 2.8 && cTime < 3.1 && wasPausedBefore1 == 0) {
        vTag.pause();
        wasPausedBefore1 = 1;
        setTimeout(function() {
            vTag.play();
        }, 4000);
    } else if(cTime > 3.3 && cTime < 3.6 && wasPausedBefore2 == 0){
        vTag.pause();
        wasPausedBefore2 = 1;
        setTimeout(function() {
            vTag.play();
        }, 4000);
    } else if(cTime > 3.8 && cTime < 4.0 && wasPausedBefore3 == 0){
        vTag.pause();
        wasPausedBefore3 = 1;
        setTimeout(function() {
            vTag.play();
        }, 4000);
    }
};
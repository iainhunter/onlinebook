<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Video Lesson</title>
	<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
	<script type="text/javascript" src="https://rawgit.com/allensarkisyan/VideoFrame/master/VideoFrame.min.js"></script>
	<link href="css/videoquiz.php" rel="stylesheet" type="text/css" />
	<link href="https://fonts.googleapis.com/css?family=Open Sans" rel="stylesheet" type="text/css" />
    
    <script src="js/w3.js"></script>
	
	<style>
		.complete {color: darkgreen;
		font-weight: bold;
		}
		.incomplete {color: darkred;
		font-weight: bold;
		}
	</style>
	
</head>

<body>

	
	
		 <h1>Video Quiz Results</h1>
	<p><b>Quiz 1: Long Jump</b> <div id="quiz01"></div></p>
	<p><b>Quiz 2: Sprinting</b> <div id="quiz02"></div></p>
	<p><b>Quiz 3: Shot Put</b> <div id="quiz03"></div></p>
	<p><b>Quiz 4: Race Start</b> <div id="quiz04"></div></p>
	<p><b>Quiz 5: Pole Vault</b> <div id="quiz05"></div></p>
	<p><b>Quiz 6: High Jump</b> <div id="quiz06"></div></p>
	<p><b>Quiz 7: Running</b> <div id="quiz07"></div></p>
	<p><b>Quiz 8: Gymnast Spin</b> <div id="quiz08"></div></p>
	
	    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="js/bootstrap.js"></script>
    <script>w3.includeHTML();</script>
		

<script>
  // Flexible date parser: handles "dd-MMM-yyyy" and "yyyy-mm-dd[ HH:MM:SS]"
  function parseFlexibleDate(s) {
    if (!s) return null;
    s = String(s).trim();
    if (!s) return null;

    // Old format: 09-Sep-2025
    const oldRE = /^(\d{2})-([A-Za-z]{3})-(\d{4})$/;
    const oldMatch = s.match(oldRE);
    if (oldMatch) {
      const [, dd, mmm, yyyy] = oldMatch;
      const monMap = {
        Jan:0, Feb:1, Mar:2, Apr:3, May:4, Jun:5,
        Jul:6, Aug:7, Sep:8, Oct:9, Nov:10, Dec:11
      };
      const mi = monMap[mmm];
      if (mi !== undefined) return new Date(+yyyy, mi, +dd);
    }

    // New format: 2025-09-09 or 2025-09-09 14:03:22
    const newRE = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}):(\d{2}))?$/;
    const newMatch = s.match(newRE);
    if (newMatch) {
      const [, Y, M, D, hh='00', mm='00', ss='00'] = newMatch;
      return new Date(+Y, +M - 1, +D, +hh, +mm, +ss);
    }

    // Fallback: let JS try to parse
    const d = new Date(s);
    return isNaN(d) ? null : d;
  }

  // Format date for display (British style)
  function formatNiceDate(d, fallback) {
    if (!(d instanceof Date) || isNaN(d)) return fallback ?? '';
    return d.toLocaleString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  function renderQuizStatus(divId, payload) {
    if (payload && payload.length > 3) {
      const pieces = payload.split(';;');
      const rawDate = pieces[pieces.length - 1];
      const dt = parseFlexibleDate(rawDate);
      const pretty = formatNiceDate(dt, rawDate);
      document.getElementById(divId).innerHTML =
        "<span class='complete'>You completed this quiz on " + pretty + ".</span>";
    } else {
      document.getElementById(divId).innerHTML =
        "<span class='incomplete'>You have not completed this quiz yet.</span>";
    }
  }

  // AJAX to fetch summary and render
  (function() {
    var xmlhttp = window.XMLHttpRequest ? new XMLHttpRequest()
                                        : new ActiveXObject("Microsoft.XMLHTTP");

    xmlhttp.onreadystatechange = function() {
      if (this.readyState === 4 && this.status === 200) {
        var receiveddata = (this.responseText || "").split(":::");
        // Map quiz indices to element IDs
        var ids = ["quiz01","quiz02","quiz03","quiz04","quiz05","quiz06","quiz07","quiz08"];
        for (var i = 0; i < ids.length; i++) {
          renderQuizStatus(ids[i], receiveddata[i] || "");
        }
      }
    };

    xmlhttp.open("GET", "php/checksummary.php", true);
    xmlhttp.send();
  })();
</script>


</body>
                                                

</html>

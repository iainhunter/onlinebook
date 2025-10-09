<?php
  // --- Auth & access window -------------------------------------------------
  require("login/common.php");

  if (empty($_SESSION['user'])) {
      header("Location: login/login.php");
      die("Redirecting to login.php");
  }

  $date1 = strtotime($_SESSION['user']['Register_Date']);
  $date2 = strtotime(date('Y-m-d'));
  $secs  = $date2 - $date1;

  // Allow admin override using 1111-11-11
  if ($_SESSION['user']['Register_Date'] === '1111-11-11') {
      $secs = 0;
  }

  // Expired? -> access page
  if ($secs >= 31536000) { // 1 year (seconds)
      header("Location: access.php");
      die("Redirecting to access.php");
  }
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Forces</title>
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  <!-- Fonts & styles -->
  <link href="https://fonts.googleapis.com/css?family=Open+Sans|Roboto" rel="stylesheet" />
  <link href="css/videoquiz.php" rel="stylesheet" type="text/css" />

  <!-- Scripts -->
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
  <script src="js/VideoFrame.min.js"></script>
  <script src="js/w3.js"></script>

  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=UA-109277761-1"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'UA-109277761-1');
  </script>

  <style>
    @media (max-width: 1000px) {
      .grid-container  {
        grid-template-areas:
          'header'
          'left'
          'right'
          'footer';
      }
      h3 { margin-top: 70px; }
    }
  </style>
</head>
<body>
  <div class="grid-container">
    <div class="header">
      <img align="left" src="images/wcmarathon.png" width="139" height="140" alt="Logo" />
      <div class="HeaderTitle">
        Physics of Human Movement
        <div style="font-size: 15px" id="txtCourse"></div>
      </div>
      <p>Video Quiz: Race Start</p>
      <div id="menubar"></div>
    </div>

    <div class="left">
      <div style="float:left; width: 720px">
        <div style="height:720px;">
          <h1>Video Application: Chapter 4 — Standing Start</h1>

          <video border="1" controls style="max-width: 720px;" id="video">
            <source src="movies/standingstart.mp4" type="video/mp4">
            <source src="movies/standingstart.webm" type="video/webm">
          </video>

          <div class="grid-container" style="margin-top:10px;">
            <div class="grid-item">
              <button class="quizButton" id="Q1">Image for Questions 1 &amp; 2</button>
            </div>
            <div class="grid-item">
              <button class="quizButton" id="Q5">Image for Question 5</button>
            </div>
            <div class="grid-item">
              <button id="submitbutton">Submit</button>
            </div>
          </div>

          <!-- Optional: current frame readout -->
          <div id="currentFrame" style="margin-top:6px; font-family:monospace;"></div>
        </div>
      </div>
    </div>

    <div class="middle">
      <div style="background-color: white; float: right; max-width: 600px; height: auto; overflow:auto;">
        <div class="info" id="info"></div>

        <div class="info">
          <h2>Introduction</h2>
          <h3>
            Notice in the video how the front foot comes off the ground, then back down without moving forward much as the runner begins the start. Coaches often called this a “wasted step” and tried to have athletes avoid lifting the front foot at the start. Let’s see if we can determine some value to this “wasted step”. The green curve on the graph represents the force in the anterior/posterior direction from the ground onto the back foot. The red represents the anterior/posterior force from the ground onto the front foot.
          </h3>
        </div>

        <h2>Questions</h2>
        <ol>
          <li>
            <h3>
              If the vertical force on the front and back foot is equal at the beginning of the video, the centre of mass will be exactly halfway between the feet. However, at this point, the vertical force on the front foot is close to double that of the back foot. Calculate where the centre of mass will be in relation to the back foot.
            </h3>
            <div>
              <input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
              <label for="question-1-answers-A">A) 0% of the distance between the feet <span id="q1A"></span></label>
            </div>
            <div>
              <input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
              <label for="question-1-answers-B">B) 25% of the distance between the feet <span id="q1B"></span></label>
            </div>
            <div>
              <input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
              <label for="question-1-answers-C">C) 75% of the distance between the feet <span id="q1C"></span></label>
            </div>
            <div>
              <input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
              <label for="question-1-answers-D">D) 100% of the distance between the feet <span id="q1D"></span></label>
            </div>
          </li>

          <li>
            <h3>Notice how the forces before the start show that the runner is pushing away from the centre. How will this affect his performance?</h3>
            <div>
              <input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
              <label for="question-2-answers-A">A) This will help him push upwards when he lifts the front foot <span id="q2A"></span></label>
            </div>
            <div>
              <input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
              <label for="question-2-answers-B">B) This will not affect his performance <span id="q2B"></span></label>
            </div>
            <div>
              <input type="radio" name="question-2-answers" id="question-2-answers-C" value="C" />
              <label for="question-2-answers-C">C) When he lifts the front foot, he will not accelerate forwards <span id="q2C"></span></label>
            </div>
            <div>
              <input type="radio" name="question-2-answers" id="question-2-answers-D" value="D" />
              <label for="question-2-answers-D">D) When he lifts the front foot, the back foot will already be accelerating him forwards <span id="q2D"></span></label>
            </div>
          </li>

          <li>
            <h3>Which of these is <em>not</em> an external force acting on the runner?</h3>
            <div>
              <input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
              <label for="question-3-answers-A">A) Muscle force <span id="q3A"></span></label>
            </div>
            <div>
              <input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
              <label for="question-3-answers-B">B) Ground reaction force <span id="q3B"></span></label>
            </div>
            <div>
              <input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
              <label for="question-3-answers-C">C) Friction <span id="q3C"></span></label>
            </div>
            <div>
              <input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
              <label for="question-3-answers-D">D) Gravity <span id="q3D"></span></label>
            </div>
          </li>

          <li>
            <h3>If this person were running this race on the moon (impossible), their weight would be drastically changed. Why?</h3>
            <div>
              <input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
              <label for="question-4-answers-A">A) Mass would be different on the moon <span id="q4A"></span></label>
            </div>
            <div>
              <input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
              <label for="question-4-answers-B">B) The surface of the moon is drastically different than Earth’s surface <span id="q4B"></span></label>
            </div>
            <div>
              <input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
              <label for="question-4-answers-C">C) Acceleration due to gravity would be different on the moon <span id="q4C"></span></label>
            </div>
            <div>
              <input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
              <label for="question-4-answers-D">D) None of the above <span id="q4D"></span></label>
            </div>
          </li>

          <li>
            <h3>At this point what type of friction is the front foot experiencing?</h3>
            <div>
              <input type="radio" name="question-5-answers" id="question-5-answers-A" value="A" />
              <label for="question-5-answers-A">A) Dynamic <span id="q5A"></span></label>
            </div>
            <div>
              <input type="radio" name="question-5-answers" id="question-5-answers-B" value="B" />
              <label for="question-5-answers-B">B) Static <span id="q5B"></span></label>
            </div>
          </li>

          <li>
            <h3>The back foot has a greater peak force and impulse as it pushes off the ground. How will the velocity caused by the back foot compare to that of the front foot? Why?</h3>
            <div>
              <textarea name="question-6-answers" id="question-6-answers-A" rows="4" style="width:100%;"></textarea>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </div>

  <!-- Page JS -->
  <script>
    // --- Video frame display --------------------------------------------------
    const $currentFrame = $('#currentFrame');
    const vf = VideoFrame({
      id: 'video',
      frameRate: 10,
      callback: frame => $currentFrame.html(frame)
    });

    // Jump to key moments for image buttons
    const videoEl = document.getElementById('video');
    document.getElementById('Q1').addEventListener('click', () => {
      videoEl.currentTime = 1.2;
      videoEl.pause();
    });
    document.getElementById('Q5').addEventListener('click', () => {
      videoEl.currentTime = 8;
      videoEl.pause();
    });

    // --- Helpers --------------------------------------------------------------
    function renderChecks(correctTags) {
      // correctTags: ["CorrectA","CorrectD","CorrectB","CorrectC","CorrectB"]
      const allSpanIds = [
        "q1A","q1B","q1C","q1D",
        "q2A","q2B","q2C","q2D",
        "q3A","q3B","q3C","q3D",
        "q4A","q4B","q4C","q4D",
        "q5A","q5B"
      ];
      // Clear all
      allSpanIds.forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = ""; });

      // Paint five correct marks
      for (let i = 0; i < 5; i++) {
        const tag = (correctTags[i] || "").trim();
        if (!tag.startsWith("Correct")) continue;
        const letter = tag.slice("Correct".length); // "A" | "B" | "C" | "D"
        const host = document.getElementById(`q${i+1}${letter}`);
        if (host) {
          const img = document.createElement("img");
          img.src = "quiz/check.png";
          img.alt = "Correct";
          host.appendChild(img);
        }
      }
    }

    // If checkstart.php returns *letters* rather than "CorrectX", set your key here:
    // q1..q5 — update this to match the quiz’s correct answers
    const ANSWER_KEY = ["C","D","A","C","B"];

    function toCorrectTags(parts) {
      // parts is first 5 tokens from server
      return parts.map((tok, i) => {
        const t = (tok || "").trim();
        if (!t) return "";
        if (t.startsWith("Correct")) return t; // already CorrectX
        // Otherwise assume it's a letter like "A"/"B"/...
        const upper = t.toUpperCase();
        return (upper === ANSWER_KEY[i]) ? ("Correct" + upper) : ("Wrong" + upper);
      });
    }

    // --- Load course label & menu --------------------------------------------
    (async function initHeader() {
      try {
        const resCourse = await fetch("php/getcourse.php", { credentials: 'same-origin' });
        if (resCourse.ok) {
          document.getElementById('txtCourse').innerHTML = await resCourse.text();
        }
      } catch (e) { console.warn("getcourse failed", e); }

      try {
        const resType = await fetch("php/getaccounttype.php", { credentials: 'same-origin' });
        if (resType.ok) {
          const accounttype = (await resType.text()).trim();
          if (accounttype === "Teacher") {
            document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarteacher.html?v=1.1'></div>";
          } else if (accounttype === "TA") {
            document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarta.html?v=1.1'></div>";
          } else {
            document.getElementById('menubar').innerHTML = "<div w3-include-html='navbarcss.html?v=1.1'></div>";
          }
          w3.includeHTML();
        }
      } catch (e) { console.warn("getaccounttype failed", e); }
    })();

    // --- Load previous results & draw ticks (robust to either format) --------
    (async function fetchPreviousResults() {
      try {
        const res = await fetch(`php/checkstart.php?_=${Date.now()}`, {
          credentials: 'same-origin',
          cache: 'no-store'
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        // Normalise and split
        const raw = (await res.text()).replace(/^\uFEFF/, '').trim();
        console.log("checkstart raw:", raw);

        let parts = raw.split(";;").map(s => s.trim());
        // strip empty tokens at either end
        while (parts.length && parts[0] === "") parts.shift();
        while (parts.length && parts[parts.length-1] === "") parts.pop();

        if (parts.length === 0) throw new Error("Empty response");

        const timestamp = parts[parts.length - 1];
        const answersPart = parts.slice(0, 5);

        if (answersPart.length === 5) {
          const correctTags = toCorrectTags(answersPart);
          renderChecks(correctTags);
        }

        if (timestamp && timestamp.length > 2) {
          document.getElementById('info').innerHTML =
            `<div class='welcome'>You completed this quiz on ${timestamp}. ` +
            `Check other <a href="vidlessonsummary.php">quizzes</a></div>`;
        } else {
          document.getElementById('info').innerHTML =
            `<div class='welcome'>You have not completed this Video Quiz yet. ` +
            `Check other <a href="vidlessonsummary.php">quizzes</a></div>`;
        }
      } catch (err) {
        console.error('Failed previous-results parse:', err);
        document.getElementById('info').innerHTML =
          `<div class='welcome'>Unable to check previous attempts just now. ` +
          `You can still complete and submit the quiz.</div>`;
      }
    })();

    // --- Grading --------------------------------------------------------------
    async function checkOnline() {
      try {
        const res = await fetch("php/checkonline.php", { credentials: 'same-origin' });
        const txt = await res.text();
        // Original heuristic: long HTML means “not logged in”
        return txt.length <= 100;
      } catch (_) {
        return false;
      }
    }

    async function gradeQuiz() {
      const online = await checkOnline();
      if (!online) {
        document.getElementById("info").innerHTML =
          "<div class='welcome'><span style='color:darkred;'>Results were not submitted because you are not logged in. " +
          "Open a new tab, log in to the book again and retry submission.</span></div>";
        return;
      }

      // Gather answers
      const pick = (name, letters) => letters.find(L => document.getElementById(`${name}-${L}`).checked) || "O";
      const q1 = pick("question-1-answers", ["A","B","C","D"]);
      const q2 = pick("question-2-answers", ["A","B","C","D"]);
      const q3 = pick("question-3-answers", ["A","B","C","D"]);
      const q4 = pick("question-4-answers", ["A","B","C","D"]);
      const q5 = pick("question-5-answers", ["A","B"]);
      const q6 = document.getElementById("question-6-answers-A").value || "";

      // Submit for grading
      const url = `php/gradestart.php?q1=${q1}&q2=${q2}&q3=${q3}&q4=${q4}&q5=${q5}&q6=${encodeURIComponent(q6)}`;
      try {
        const res = await fetch(url, { credentials: 'same-origin' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.text();
        const answers = data.replace(/^\uFEFF/, '').trim().split(";;").map(s => s.trim());

        // Paint ticks from server result
        renderChecks(answers.slice(0, 5));

        // Confirmation
        document.getElementById("info").innerHTML =
          "<div class='welcome'>Results have been submitted. " +
          "Click <a href='vidlessonsummary.php'>here</a> to check other quizzes.</div>";

      } catch (err) {
        console.error("grading failed:", err);
        document.getElementById("info").innerHTML =
          "<div class='welcome'><span style='color:darkred;'>There was a problem submitting your results. " +
          "Please try again.</span></div>";
      }
    }

    // Hook the submit button
    document.getElementById('submitbutton').addEventListener('click', gradeQuiz);
  </script>
</body>
</html>

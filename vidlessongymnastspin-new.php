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

// Admin override using 1111-11-11
if ($_SESSION['user']['Register_Date'] === '1111-11-11') {
    $secs = 0;
}

// Expired? -> access page
if ($secs >= 31536000) { // 1 year in seconds
    header("Location: access.php");
    die("Redirecting to access.php");
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Gymnast Spin — Video Quiz</title>
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  <!-- Fonts & styles -->
  <link href="https://fonts.googleapis.com/css?family=Open+Sans|Roboto" rel="stylesheet" />
  <link href="css/videoquiz.php" rel="stylesheet" type="text/css" />

  <!-- Scripts -->
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.2.4/jquery.min.js"></script>
  <script src="js/VideoFrame.min.js"></script>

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
    <img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" />
    <div class="HeaderTitle">
      Physics of Human Movement
      <div style="font-size: 15px" id="txtCourse"></div>
    </div>
    <p>Video Quiz: Gymnast</p>
    <div id="menubar"></div>
  </div>

  <div class="left">
    <!-- Fixed at top -->
    <div style="float:left; width: 720px">
      <div style="height:800px;">
        <h1>Video Application: Chapter 9 - Gymnast Spin</h1>

        <video border="1" controls height="auto" style="max-width: 720px;" id="video">
          <source src="movies/gymnastspin.mp4" type="video/mp4">
          <source src="movies/gymnastspin.webm" type="video/webm">
        </video>

        <div class="grid-container" style="margin-top:10px;">
          <div class="grid-item"><button class="quizButton" id="Q1">Image for Question 1</button></div>
          <div class="grid-item"><button class="quizButton" id="Q3">Image for Question 3</button></div>
          <div class="grid-item"><button class="quizButton" id="Q5">Image for Question 5</button></div>
          <div class="grid-item"><button id="submitbutton">Submit</button></div>
        </div>

        <div id="currentFrame" style="margin-top:6px; font-family:monospace;"></div>
      </div>
    </div>
  </div>

  <div class="middle">
    <!--  Scrollable  -->
    <div style="background-color: white; float: right; max-width: 600px; height: auto; overflow:auto;">
      <div class="info" id="info"></div>
      <h2>Questions:</h2>
      <div class="info"></div>
      <ol>
        <li>
          <h3>Assuming that angular momentum is conserved: How will angular inertia change when the gymnast brings her legs together?</h3>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
            <label for="question-1-answers-A">A) It will increase <span id="q1A"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
            <label for="question-1-answers-B">B) It will decrease <span id="q1B"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
            <label for="question-1-answers-C">C) It will not change <span id="q1C"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
            <label for="question-1-answers-D">D) It will increase exponentially <span id="q1D"></span></label></div>
        </li>

        <li>
          <h3>Assuming that angular momentum is conserved: How are angular inertia (I) and angular velocity (w) correlated?</h3>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
            <label for="question-2-answers-A">A) They are linearly correlated <span id="q2A"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
            <label for="question-2-answers-B">B) They are inversely correlated <span id="q2B"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-C" value="C" />
            <label for="question-2-answers-C">C) They are not related to each other <span id="q2C"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-D" value="D" />
            <label for="question-2-answers-D">D) They are exponentially related <span id="q2D"></span></label></div>
        </li>

        <li>
          <h3>For the gymnast to start moving, another person has to apply a torque to her body. Calculate the torque applied by using the following information: &Delta;t (time of torque application)=1.3 s, &Delta;&omega;=4.2 rad/s<sup>2</sup>, k=0.42 m, mass=51 kg.</h3>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
            <label for="question-3-answers-A">A) 58.2 Nm <span id="q3A"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
            <label for="question-3-answers-B">B) 2.91 Nm <span id="q3B"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
            <label for="question-3-answers-C">C) 29.1 Nm <span id="q3C"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
            <label for="question-3-answers-D">D) 5.82 Nm <span id="q3D"></span></label></div>
        </li>

        <li>
          <h3>Assuming that angular momentum is conserved: If we wanted to stop the gymnast while she was spinning, would it take more torque to stop her when her legs are wide, or when they are together?</h3>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
            <label for="question-4-answers-A">A) Legs wide <span id="q4A"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
            <label for="question-4-answers-B">B)Legs together <span id="q4B"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
            <label for="question-4-answers-C">C) No difference <span id="q4C"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
            <label for="question-4-answers-D">D) Not enough information <span id="q4D"></span></label></div>
        </li>

        <li>
          <h3>Why will it be a challenge to keep her hips adducted?</h3>
          <div><input type="radio" name="question-5-answers" id="question-5-answers-A" value="A" />
            <label for="question-5-answers-A">A) She will be working against centripetal accelerations <span id="q5A"></span></label></div>
          <div><input type="radio" name="question-5-answers" id="question-5-answers-B" value="B" />
            <label for="question-5-answers-B">B) She will be working against centrifugal accelerations <span id="q5B"></span></label></div>
          <div><input type="radio" name="question-5-answers" id="question-5-answers-C" value="C" />
            <label for="question-5-answers-C">C) She will be working against gravitational force <span id="q5C"></span></label></div>
          <div><input type="radio" name="question-5-answers" id="question-5-answers-D" value="D" />
            <label for="question-5-answers-D">D) None of the above <span id="q5D"></span></label></div>
        </li>

        <li>
          <h3>If she were to cut her longitudinal radius of gyration in half without a decrease in angular momentum, what will happen to her angular velocity?</h3>
          <div><input type="radio" name="question-6-answers" id="question-6-answers-A" value="A" />
            <label for="question-6-answers-A">A) It will be cut in half<span id="q6A"></span></label></div>
          <div><input type="radio" name="question-6-answers" id="question-6-answers-B" value="B" />
            <label for="question-6-answers-B">B) It will stay the same <span id="q6B"></span></label></div>
          <div><input type="radio" name="question-6-answers" id="question-6-answers-C" value="C" />
            <label for="question-6-answers-C">C) It will be doubled<span id="q6C"></span></label></div>
          <div><input type="radio" name="question-6-answers" id="question-6-answers-D" value="D" />
            <label for="question-6-answers-D">D) It will be quadrupled <span id="q6D"></span></label></div>
        </li>

        <li>
          <h3>Why will the gymnast eventually stop spinning?</h3>
          <div><textarea name="question-7-answers" id="question-7-answers-A" rows="4" style="width:100%;"></textarea></div>
        </li>
      </ol>
    </div>
  </div>
</div>

<!-- Page JS -->
<script>
// =================== PAGE CONFIG (Gymnast Spin) ============================
const CHECK_URL = "php/checkgymnastspin.php";
const GRADE_URL_BASE = "php/gradegymnastspin.php";

// ⚠️ Fill this if checkgymnastspin.php returns only the completion timestamp.
// Example: const ANSWER_KEY_MAP = {1:"B", 2:"B", 3:"C", 4:"A", 5:"B", 6:"D"};
const ANSWER_KEY_MAP = { /* 1:"?", 2:"?", 3:"?", 4:"?", 5:"?", 6:"?" */ };

// =================== Helpers ==============================================
async function fetchText(url) {
  const res = await fetch(url, { credentials: 'same-origin', cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.text()).replace(/^\uFEFF/, '').trim();
}

// Returns [{index: 1, letters: ["A","B","C","D"]}, ...] in DOM order
function getMcQuestionGroups() {
  const radios = Array.from(document.querySelectorAll('input[type="radio"][name^="question-"][name$="-answers"]'));
  const byIndex = new Map();
  for (const r of radios) {
    const name = r.getAttribute('name'); // e.g. question-3-answers
    const m = name && name.match(/^question-(\d+)-answers$/);
    if (!m) continue;
    const idx = Number(m[1]);
    const id = r.id || ""; // e.g. question-3-answers-C
    const letter = (id.split('-').pop() || "").toUpperCase();
    if (!byIndex.has(idx)) byIndex.set(idx, new Set());
    if (letter) byIndex.get(idx).add(letter);
  }
  return Array.from(byIndex.entries())
    .sort((a,b) => a[0]-b[0])
    .map(([index, set]) => ({ index, letters: Array.from(set).sort() }));
}

function renderChecks(correctTags) {
  const groups = getMcQuestionGroups();
  for (const g of groups) for (const L of g.letters) {
    const span = document.getElementById(`q${g.index}${L}`);
    if (span) span.innerHTML = "";
  }
  const N = Math.min(groups.length, correctTags.length);
  for (let i = 0; i < N; i++) {
    const tag = (correctTags[i] || "").trim();
    if (!/^Correct[A-D]$/i.test(tag)) continue;
    const letter = tag.slice("Correct".length).toUpperCase();
    const span = document.getElementById(`q${groups[i].index}${letter}`);
    if (span) {
      const img = document.createElement("img");
      img.src = "quiz/check.png";
      img.alt = "Correct";
      span.appendChild(img);
    }
  }
}

function toCorrectTagsFromLetters(letterArray) {
  const groups = getMcQuestionGroups();
  const N = Math.min(groups.length, letterArray.length);
  const out = [];
  for (let i = 0; i < N; i++) {
    const idx = groups[i].index;
    const chosen = (letterArray[i] || "").toUpperCase();
    const key = (ANSWER_KEY_MAP[idx] || "").toUpperCase();
    if (!chosen || !key) { out.push(""); continue; }
    out.push(chosen === key ? ("Correct" + chosen) : ("Wrong" + chosen));
  }
  return out;
}

// =================== Header: course label & menu ===========================
(async function loadHeaderAndMenu() {
  try {
    const courseTxt = await fetchText("php/getcourse.php");
    const el = document.getElementById('txtCourse');
    if (el) el.innerHTML = courseTxt;
  } catch (e) { console.warn("getcourse failed", e); }

  try {
    const accounttype = (await fetchText("php/getaccounttype.php")).trim();
    const view = accounttype === "Teacher" ? "navbarteacher.html"
              : accounttype === "TA"      ? "navbarta.html"
              :                             "navbarcss.html";
    const html = await fetchText(`${view}?v=1.1&_=${Date.now()}`);
    const menubar = document.getElementById("menubar");
    if (!menubar) return;
    menubar.innerHTML = html;
    // Re-execute any <script> tags inside injected HTML
    const scripts = Array.from(menubar.querySelectorAll("script"));
    for (const old of scripts) {
      const s = document.createElement("script");
      if (old.src) { s.src = old.getAttribute("src"); s.async = false; }
      else { s.textContent = old.textContent; }
      if (old.type) s.type = old.type;
      menubar.appendChild(s);
      old.remove();
    }
  } catch (e) {
    console.error("menu load failed:", e);
    const menubar = document.getElementById("menubar");
    if (menubar) menubar.innerHTML = "<div style='color:darkred;'>Menu failed to load.</div>";
  }
})();

// =================== Video & cue buttons ==================================
(function initVideo() {
  try {
    if (typeof VideoFrame === "function") {
      const $currentFrame = $('#currentFrame');
      VideoFrame({
        id: 'video',
        frameRate: 10,
        callback: frame => $currentFrame.length && $currentFrame.html(frame)
      });
    }
  } catch (e) { console.warn("VideoFrame init failed:", e); }

  const videoEl = document.getElementById('video');
  const cue = (btnId, time) => {
    const b = document.getElementById(btnId);
    if (videoEl && b) b.addEventListener('click', () => { videoEl.currentTime = time; videoEl.pause(); });
  };
  cue("Q1", 10.0);
  cue("Q3", 1.0);
  cue("Q5", 13.4);
})();

// =================== Previous results =====================================
(async function fetchPreviousResults() {
  try {
    const raw = await fetchText(`${CHECK_URL}?_=${Date.now()}`);
    let parts = raw.split(";;").map(s => s.trim());
    while (parts.length && parts[0] === "") parts.shift();
    while (parts.length && parts[parts.length-1] === "") parts.pop();

    const groups = getMcQuestionGroups(); // 6 MC groups
    const timestamp = parts[parts.length - 1] || "";
    const answersPart = parts.slice(0, Math.min(groups.length, parts.length - 1));

    const isCorrectTag = s => /^Correct[A-D]$/i.test(s || "");
    const isLetter     = s => /^[A-D]$/i.test(s || "");

    let correctTags = [];

    if (answersPart.length > 0) {
      if (answersPart.every(isCorrectTag)) {
        correctTags = answersPart;
      } else if (answersPart.every(isLetter)) {
        correctTags = answersPart.map(L => "Correct" + L.toUpperCase());
      } else if (Object.keys(ANSWER_KEY_MAP).length) {
        correctTags = groups.map(g => {
          const L = (ANSWER_KEY_MAP[g.index] || "").toUpperCase();
          return L ? ("Correct" + L) : "";
        });
      }
    } else if (timestamp && timestamp.length > 2 && Object.keys(ANSWER_KEY_MAP).length) {
      correctTags = groups.map(g => {
        const L = (ANSWER_KEY_MAP[g.index] || "").toUpperCase();
        return L ? ("Correct" + L) : "";
      });
    }

    if (correctTags.length) renderChecks(correctTags);

    const info = document.getElementById('info');
    if (info) {
      if (timestamp && timestamp.length > 2) {
        info.innerHTML = `<div class='welcome'>You completed this quiz on ${timestamp}. ` +
                         `Check other <a href="vidlessonsummary.php">quizzes</a></div>`;
      } else {
        info.innerHTML = `<div class='welcome'>You have not completed this Video Quiz yet. ` +
                         `Check other <a href="vidlessonsummary.php">quizzes</a></div>`;
      }
    }
  } catch (err) {
    console.error('Previous-results error:', err);
    const info = document.getElementById('info');
    if (info) {
      info.innerHTML = `<div class='welcome'>Unable to check previous attempts just now. ` +
                       `You can still complete and submit the quiz.</div>`;
    }
  }
})();

// =================== Grading ==============================================
async function checkOnline() {
  try {
    const txt = await fetchText("php/checkonline.php");
    return txt.length <= 100;
  } catch { return false; }
}

async function gradeQuiz() {
  if (!(await checkOnline())) {
    const info = document.getElementById("info");
    if (info) {
      info.innerHTML = "<div class='welcome'><span style='color:darkred;'>Results were not submitted because you are not logged in. " +
                       "Open a new tab, log in to the book again and retry submission.</span></div>";
    }
    return;
  }

  const groups = getMcQuestionGroups(); // should capture Q1..Q6
  const params = new URLSearchParams();

  // MC q1..q6
  for (const g of groups) {
    if (g.index > 6) continue; // only first 6 are MC
    const picked = g.letters.find(L => {
      const el = document.getElementById(`question-${g.index}-answers-${L}`);
      return el && el.checked;
    }) || "O";
    params.set(`q${g.index}`, picked);
  }

  // Text q7
  params.set("q7", document.getElementById("question-7-answers-A")?.value || "");

  try {
    const data = await fetchText(`${GRADE_URL_BASE}?${params.toString()}`);
    const parts = data.split(";;").map(s => s.trim());
    const isTags = !!(parts[0] && parts[0].startsWith("Correct"));
    const correctTags = isTags ? parts.slice(0, 6) : toCorrectTagsFromLetters(parts.slice(0, 6));

    renderChecks(correctTags);

    const info = document.getElementById("info");
    if (info) {
      info.innerHTML = "<div class='welcome'>Results have been submitted. " +
                       "Click <a href='vidlessonsummary.php'>here</a> to check other quizzes.</div>";
    }
  } catch (err) {
    console.error("grading failed:", err);
    const info = document.getElementById("info");
    if (info) {
      info.innerHTML = "<div class='welcome'><span style='color:darkred;'>There was a problem submitting your results. " +
                       "Please try again.</span></div>";
    }
  }
}

document.getElementById('submitbutton')?.addEventListener('click', gradeQuiz);
</script>

<!-- Keep site JS if needed; ensure jQuery is only loaded once -->
<script src="js/bootstrap.js"></script>
<script src="js/quizforces.js"></script>
</body>
</html>

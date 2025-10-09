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
  <title>High Jump — Video Quiz</title>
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
    <p>Video Quiz: High Jump</p>
    <div id="menubar"></div>
  </div>

  <div class="left">
    <!-- Fixed at top -->
    <div style="float:left; width: 1000px">
      <div style="height:800px;">

        <h1>Video Application: Chapter 6 — High Jump</h1>

        <video border="1" controls style="max-width: 800px;" id="video">
          <source src="movies/highjumpcm.mp4" type="video/mp4">
          <source src="movies/highjumpcm.webm" type="video/webm">
        </video>

        <div class="grid-container" style="margin-top:10px;">
          <div class="grid-item"><button class="quizButton" id="Q1">Image for Question 1</button></div>
          <div class="grid-item"><button class="quizButton" id="Q2">Image for Question 2 &amp; 3</button></div>
          <div class="grid-item"><button class="quizButton" id="Q4">Image for Question 4</button></div>
          <div class="grid-item"><button id="submitbutton">Submit</button></div>
        </div>

        <!-- Optional: current frame readout -->
        <div id="currentFrame" style="margin-top:6px; font-family:monospace;"></div>
      </div>
    </div>
  </div>

  <div class="middle">
    <!-- Scrollable -->
    <div style="background-color: white; float: right; max-width: 600px; height: auto; overflow:auto;">
      <div class="info" id="info"></div>
      <h2>Questions:</h2>
      <div class="info"></div>

      <ol>
        <li>
          <h3>At the instant of takeoff, she has raised her center of mass substantially compared with the initial contact with the ground going into takeoff. This is a benefit because...</h3>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
            <label for="question-1-answers-A">A) Her center of mass is closer to the ground <span id="q1A"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
            <label for="question-1-answers-B">B) She goes through a larger vertical displacement from the lowest point of foot contact to the takeoff point leading to more work done to her body <span id="q1B"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
            <label for="question-1-answers-C">C) Her center of mass would be more spread out through her body <span id="q1C"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
            <label for="question-1-answers-D">D) Her center of mass would be outside her body at this point <span id="q1D"></span></label></div>
        </li>

        <li>
          <h3>When the high jumper raises her arms during takeoff, where does her center of mass go within her body?</h3>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
            <label for="question-2-answers-A">A) More inferior <span id="q2A"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
            <label for="question-2-answers-B">B) More superior <span id="q2B"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-C" value="C" />
            <label for="question-2-answers-C">C) The location of her center of mass cannot be changed <span id="q2C"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-D" value="D" />
            <label for="question-2-answers-D">D) Her center of mass will be enlarged <span id="q2D"></span></label></div>
        </li>

        <li>
          <h3>What is the benefit of raising her arms while she pushes off?</h3>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
            <label for="question-3-answers-A">A) This raises her center of mass relative to the ground prior to takeoff <span id="q3A"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
            <label for="question-3-answers-B">B) This increases the vertical velocity of her center of mass <span id="q3B"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
            <label for="question-3-answers-C">C) This pushes her body harder to the ground leading to a greater ground reaction force <span id="q3C"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
            <label for="question-3-answers-D">D) All of the above <span id="q3D"></span></label></div>
        </li>

        <li>
          <h3>Where will the ground reaction force coming from her right foot be directed during takeoff? Remember that her body needs to be rotating while in the air.</h3>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
            <label for="question-4-answers-A">A) Horizontal to the ground <span id="q4A"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
            <label for="question-4-answers-B">B) Through her center of mass <span id="q4B"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
            <label for="question-4-answers-C">C) To the left of her center of mass <span id="q4C"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
            <label for="question-4-answers-D">D) To the right of her center of mass <span id="q4D"></span></label></div>
        </li>

        <li>
          <h3>What makes it possible to have the center of mass go under the bar without the body knocking the bar off?</h3>
          <div><textarea name="question-5-answers" id="question-5-answers-A" rows="4" style="width:100%;"></textarea></div>
        </li>
      </ol>
    </div>
  </div>
</div>

<!-- Page JS -->
<script>
// =================== PAGE CONFIG (specific to High Jump) ===================
const CHECK_URL = "php/checkhighjump.php";
const GRADE_URL_BASE = "php/gradehighjump.php";

// ⚠️ Fill this if checkhighjump.php returns only the completion timestamp
// e.g., const ANSWER_KEY_MAP = {1:"B",2:"B",3:"D",4:"C"};
const ANSWER_KEY_MAP = { /* 1:"?", 2:"?", 3:"?", 4:"?" */ };

// Video cue buttons
const VIDEO_CUES = [
  { btnId: "Q1", time: 1.85 },
  { btnId: "Q2", time: 3.5  }, // covers Q2 & Q3
  { btnId: "Q4", time: 1.5  }
];

// =================== Utility: fetch text with trim/BOM-strip =================
async function fetchText(url) {
  const res = await fetch(url, { credentials: 'same-origin', cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.text()).replace(/^\uFEFF/, '').trim();
}

// =================== Discover MC groups dynamically =========================
// Returns [{index: 1, letters: ["A","B","C","D"]}, ...] in DOM order
function getMcQuestionGroups() {
  const radios = Array.from(document.querySelectorAll('input[type="radio"][name^="question-"][name$="-answers"]'));
  const byIndex = new Map();
  for (const r of radios) {
    const name = r.getAttribute('name'); // e.g. question-3-answers
    const m = name && name.match(/^question-(\d+)-answers$/);
    if (!m) continue;
    const idx = Number(m[1]);
    const id = r.id || "";               // e.g. question-3-answers-C
    const letter = (id.split('-').pop() || "").toUpperCase();
    if (!byIndex.has(idx)) byIndex.set(idx, new Set());
    if (letter) byIndex.get(idx).add(letter);
  }
  return Array.from(byIndex.entries())
    .sort((a,b) => a[0]-b[0])
    .map(([index, set]) => ({ index, letters: Array.from(set).sort() }));
}

// =================== Tick-mark rendering ====================================
function renderChecks(correctTags) {
  const groups = getMcQuestionGroups();

  // Clear all tick hosts
  for (const g of groups) {
    for (const L of g.letters) {
      const span = document.getElementById(`q${g.index}${L}`);
      if (span) span.innerHTML = "";
    }
  }

  // Draw ticks aligned with groups
  const N = Math.min(groups.length, correctTags.length);
  for (let i = 0; i < N; i++) {
    const tag = (correctTags[i] || "").trim(); // "CorrectA"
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

// Convert LETTERS to Correct/Wrong tags using ANSWER_KEY_MAP (by index)
function toCorrectTagsFromLetters(letterArray) {
  const groups = getMcQuestionGroups();
  const N = Math.min(groups.length, letterArray.length);
  const out = [];
  for (let i = 0; i < N; i++) {
    const idx = groups[i].index;
    const chosen = (letterArray[i] || "").toUpperCase();
    const key = (ANSWER_KEY_MAP[idx] || "").toUpperCase();
    if (!chosen) { out.push(""); continue; }
    if (!key)    { out.push(""); continue; } // no key -> skip marking
    out.push(chosen === key ? ("Correct" + chosen) : ("Wrong" + chosen));
  }
  return out;
}

// =================== Header: course label & menu ============================
(async function loadHeaderAndMenu() {
  // Course label
  try {
    const courseTxt = await fetchText("php/getcourse.php");
    const el = document.getElementById('txtCourse');
    if (el) el.innerHTML = courseTxt;
  } catch (e) { console.warn("getcourse failed", e); }

  // Menu (no w3.js required)
  try {
    const accounttype = (await fetchText("php/getaccounttype.php")).trim();
    const view = accounttype === "Teacher" ? "navbarteacher.html"
               : accounttype === "TA"      ? "navbarta.html"
               :                             "navbarcss.html";

    // Fetch the navbar fragment directly
    const html = await fetchText(`${view}?v=1.1&_=${Date.now()}`);
    const menubar = document.getElementById("menubar");
    if (!menubar) return;

    menubar.innerHTML = html;

    // Re-execute any <script> tags contained in the injected menu
    const scripts = Array.from(menubar.querySelectorAll("script"));
    for (const old of scripts) {
      const s = document.createElement("script");
      if (old.src) {
        s.src = old.getAttribute("src");
        s.async = false;
      } else {
        s.textContent = old.textContent;
      }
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

// =================== Video (frame readout + cue buttons) ====================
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
  if (videoEl) {
    VIDEO_CUES.forEach(({btnId, time}) => {
      const btn = document.getElementById(btnId);
      if (btn) btn.addEventListener('click', () => { videoEl.currentTime = time; videoEl.pause(); });
    });
  }
})();

// =================== Previous results: show ticks on load ===================
(async function fetchPreviousResults() {
  try {
    const raw = await fetchText(`${CHECK_URL}?_=${Date.now()}`);
    // Possible formats:
    //   "CorrectA;;CorrectD;;CorrectB;;CorrectC;;2024-09-30 12:34"
    //   "A;;D;;B;;C;;2024-09-30 12:34"
    //   "2024-09-30 12:34"
    let parts = raw.split(";;").map(s => s.trim());
    while (parts.length && parts[0] === "") parts.shift();
    while (parts.length && parts[parts.length-1] === "") parts.pop();

    const groups = getMcQuestionGroups();
    const timestamp = parts[parts.length - 1] || "";
    const answersPart = parts.slice(0, Math.min(groups.length, parts.length - 1));

    const isCorrectTag = s => /^Correct[A-D]$/i.test(s || "");
    const isLetter     = s => /^[A-D]$/i.test(s || "");

    let correctTags = [];

    if (answersPart.length > 0) {
      if (answersPart.every(isCorrectTag)) {
        // Format A: "CorrectX"
        correctTags = answersPart;
      } else if (answersPart.every(isLetter)) {
        // Format B: letters only — assume these are the correct answers
        correctTags = answersPart.map(L => "Correct" + L.toUpperCase());
      } else if (Object.keys(ANSWER_KEY_MAP).length) {
        // Mixed/unknown: fall back to our answer key
        correctTags = groups.map(g => {
          const L = (ANSWER_KEY_MAP[g.index] || "").toUpperCase();
          return L ? ("Correct" + L) : "";
        });
      }
    } else if (timestamp && timestamp.length > 2 && Object.keys(ANSWER_KEY_MAP).length) {
      // Format C: timestamp only — use local answer key
      correctTags = groups.map(g => {
        const L = (ANSWER_KEY_MAP[g.index] || "").toUpperCase();
        return L ? ("Correct" + L) : "";
      });
    }

    if (correctTags.length) {
      renderChecks(correctTags);
    } else {
      console.warn("No answers available to render; provide ANSWER_KEY_MAP for timestamp-only responses.");
    }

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

// =================== Grading ===============================================
async function checkOnline() {
  try {
    const txt = await fetchText("php/checkonline.php");
    // Heuristic: short response => logged in; long HTML => not logged in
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

  const groups = getMcQuestionGroups();

  // Build q1..qN from discovered groups (by actual question index)
  const params = new URLSearchParams();
  for (const g of groups) {
    const picked = g.letters.find(L => {
      const el = document.getElementById(`question-${g.index}-answers-${L}`);
      return el && el.checked;
    }) || "O";
    params.set(`q${g.index}`, picked);
  }

  // Text answer (q5) if present
  const ta = document.getElementById("question-5-answers-A");
  if (ta) params.set("q5", ta.value || "");

  try {
    const data = await fetchText(`${GRADE_URL_BASE}?${params.toString()}`);
    const parts = data.split(";;").map(s => s.trim());
    const isTags = !!(parts[0] && parts[0].startsWith("Correct"));
    const correctTags = isTags ? parts.slice(0, groups.length)
                               : toCorrectTagsFromLetters(parts.slice(0, groups.length));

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

// Hook up submit button
document.getElementById('submitbutton')?.addEventListener('click', gradeQuiz);
</script>

<!-- (Optional) old libs kept for consistency; not required by this page logic -->
<script src="js/jquery-1.11.3.min.js"></script>
<script src="js/bootstrap.js"></script>
</body>
</html>

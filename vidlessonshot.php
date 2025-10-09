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
  <title>Shot Put — Video Quiz</title>
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  <!-- Fonts & styles -->
  <link href="https://fonts.googleapis.com/css?family=Open+Sans|Roboto" rel="stylesheet" />
  <link href="css/videoquiz.php" rel="stylesheet" type="text/css" />

  <!-- Scripts (load BEFORE we call w3.includeHTML) -->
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
    <img align="left" src="images/wcmarathon.png" width="139" height="140" alt="" />
    <div class="HeaderTitle">
      Physics of Human Movement
      <div style="font-size: 15px" id="txtCourse"></div>
    </div>
    <p>Video Quiz: Shot Put</p>
    <div id="menubar"></div>
  </div>

  <div class="left">
    <!-- Fixed at top -->
    <div style="float:left; width: 720px">
      <div style="height:800px;">
        <h1>Video Application: Chapter 3 — Shot Put</h1>

        <video border="1" controls style="max-width: 720px;" id="video">
          <source src="movies/wspCarterM1974.mp4" type="video/mp4">
          <source src="movies/wspCarterM1974.webm" type="video/webm">
        </video>

        <div class="grid-container" style="margin-top:10px;">
          <div class="grid-item"><button class="quizButton" id="Q1">Image for Question 1</button></div>
          <div class="grid-item"><button class="quizButton" id="Q2">Image for Question 2</button></div>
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

      <div class="info">
        <ol>
          <li>
            <h3>What is vertical acceleration at this point (the shot is completely airborne)?</h3>
            <div><input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
              <label for="question-1-answers-A">A) 9.8 m/s<sup>2</sup> <span id="q1A"></span></label></div>
            <div><input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
              <label for="question-1-answers-B">B) 0 m/s<sup>2</sup> <span id="q1B"></span></label></div>
            <div><input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
              <label for="question-1-answers-C">C) -9.8 m/s<sup>2</sup> <span id="q1C"></span></label></div>
            <div><input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
              <label for="question-1-answers-D">D) Not enough information given <span id="q1D"></span></label></div>
          </li>

          <li>
            <h3>At this point (high point of flight), how does the vertical velocity compare to the instant after release? Disregard wind resistance.</h3>
            <div><input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
              <label for="question-2-answers-A">A) Vertical velocity is now zero <span id="q2A"></span></label></div>
            <div><input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
              <label for="question-2-answers-B">B) Vertical velocity is decreased <span id="q2B"></span></label></div>
            <div><input type="radio" name="question-2-answers" id="question-2-answers-C" value="C" />
              <label for="question-2-answers-C">C) Vertical velocity is increased <span id="q2C"></span></label></div>
            <div><input type="radio" name="question-2-answers" id="question-2-answers-D" value="D" />
              <label for="question-2-answers-D">D) Vertical velocity is unchanged <span id="q2D"></span></label></div>
          </li>

          <li>
            <h3>At this point (high point of flight), how does horizontal velocity compare to the instant after release? Disregard wind resistance.</h3>
            <div><input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
              <label for="question-3-answers-A">A) Horizontal velocity is now zero <span id="q3A"></span></label></div>
            <div><input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
              <label for="question-3-answers-B">B) Horizontal velocity is decreased <span id="q3B"></span></label></div>
            <div><input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
              <label for="question-3-answers-C">C) Horizontal velocity is increased <span id="q3C"></span></label></div>
            <div><input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
              <label for="question-3-answers-D">D) Horizontal velocity is unchanged <span id="q3D"></span></label></div>
          </li>

          <li>
            <h3>Look at the flight time equation. If initial vertical velocity is doubled, how will flight time change?</h3>
            <div><input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
              <label for="question-4-answers-A">A) It will not change <span id="q4A"></span></label></div>
            <div><input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
              <label for="question-4-answers-B">B) It will double <span id="q4B"></span></label></div>
            <div><input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
              <label for="question-4-answers-C">C) It will quadruple <span id="q4C"></span></label></div>
            <div><input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
              <label for="question-4-answers-D">D) It depends upon what happens to horizontal velocity <span id="q4D"></span></label></div>
          </li>

          <li>
            <h3>If initial horizontal velocity is increased how will flight time change?</h3>
            <div><input type="radio" name="question-5-answers" id="question-5-answers-A" value="A" />
              <label for="question-5-answers-A">A) Flight time will increase <span id="q5A"></span></label></div>
            <div><input type="radio" name="question-5-answers" id="question-5-answers-B" value="B" />
              <label for="question-5-answers-B">B) Flight time will decrease <span id="q5B"></span></label></div>
            <div><input type="radio" name="question-5-answers" id="question-5-answers-C" value="C" />
              <label for="question-5-answers-C">C) Flight time will not be affected <span id="q5C"></span></label></div>
            <div><input type="radio" name="question-5-answers" id="question-5-answers-D" value="D" />
              <label for="question-5-answers-D">D) Need more information <span id="q5D"></span></label></div>
          </li>

          <li>
            <h3>For this throw, flight time was 1.91 seconds and horizontal velocity was 10.34 m/s. Calculate the horizontal displacement. If the athlete were to throw again with 10% greater horizontal velocity, what would the new horizontal displacement be?</h3>
            <div><input type="radio" name="question-6-answers" id="question-6-answers-A" value="A" />
              <label for="question-6-answers-A">A) 17.77 m <span id="q6A"></span></label></div>
            <div><input type="radio" name="question-6-answers" id="question-6-answers-B" value="B" />
              <label for="question-6-answers-B">B) 19.74 m <span id="q6B"></span></label></div>
            <div><input type="radio" name="question-6-answers" id="question-6-answers-C" value="C" />
              <label for="question-6-answers-C">C) 21.72 m <span id="q6C"></span></label></div>
            <div><input type="radio" name="question-6-answers" id="question-6-answers-D" value="D" />
              <label for="question-6-answers-D">D) 23.29 m <span id="q6D"></span></label></div>
          </li>

          <li>
            <h3>What should a shot putter consider in determining the optimal angle of release?</h3>
            <div><textarea name="question-7-answers" id="question-7-answers-A" rows="4" style="width:100%;"></textarea></div>
          </li>
        </ol>
      </div>
    </div>
  </div>
</div>

<!-- Page JS -->
<script>
// =================== CONFIG (Shot Put) ======================================
const CHECK_URL = "php/checkshot.php";
const GRADE_URL_BASE = "php/gradeshot.php";

// If check returns LETTERS (A/B/...), fill this map: { 1:"C", 2:"B", ... } keyed by question index.
// If your endpoint returns "CorrectX" tags, this map is ignored.
const ANSWER_KEY_MAP = { 1:"C", 2:"A", 3:"D", 4:"B", 5:"C", 6:"C" };

// Video cue buttons -> times
const VIDEO_CUES = [
  { btnId: "Q1", time: 5.8 },
  { btnId: "Q2", time: 6.8 }
];

// =================== Utilities ==============================================
async function fetchText(url) {
  const res = await fetch(url, { credentials: 'same-origin', cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.text()).replace(/^\uFEFF/, '').trim();
}
function reexecuteScripts(container) {
  const scripts = Array.from(container.querySelectorAll('script'));
  for (const old of scripts) {
    const s = document.createElement('script');
    if (old.src) { s.src = old.src; s.async = false; } else { s.textContent = old.textContent; }
    if (old.type) s.type = old.type;
    old.replaceWith(s);
  }
}

// =================== Menu & Course header (w3 include) ======================
(async function initHeader() {
  // Course label
  try {
    const courseTxt = await fetchText("php/getcourse.php");
    const el = document.getElementById('txtCourse');
    if (el) el.innerHTML = courseTxt;
  } catch (e) { console.warn("getcourse failed", e); }

  // Menu
  try {
    const accounttype = (await fetchText("php/getaccounttype.php")).trim();
    const view = accounttype === "Teacher" ? "navbarteacher.html"
               : accounttype === "TA"      ? "navbarta.html"
               :                             "navbarcss.html";

    const menubar = document.getElementById('menubar');
    if (!menubar) return;

    menubar.innerHTML = `<div w3-include-html="${view}?v=1.1"></div>`;

    if (window.w3 && typeof w3.includeHTML === "function") {
      w3.includeHTML(function () {
        reexecuteScripts(menubar);      // run any scripts inside the navbar
        if (window.initNavbar) {        // optional custom initializer
          try { window.initNavbar(); } catch (e) { console.warn('initNavbar failed', e); }
        }
      });
    } else {
      console.error("w3.includeHTML not available; ensure js/w3.js is loaded before this script.");
    }
  } catch (e) {
    console.error("menu load failed:", e);
    const menubar = document.getElementById("menubar");
    if (menubar) menubar.innerHTML = "<div style='color:darkred;'>Menu failed to load.</div>";
  }
})();

// =================== Video (frame readout + cue buttons) ====================
(function initVideo() {
  if (typeof VideoFrame === "function") {
    const $currentFrame = $('#currentFrame');
    try {
      VideoFrame({
        id: 'video',
        frameRate: 10,
        callback: frame => $currentFrame.length && $currentFrame.html(frame)
      });
    } catch (e) { console.warn("VideoFrame init failed:", e); }
  }
  const videoEl = document.getElementById('video');
  if (videoEl) {
    VIDEO_CUES.forEach(({btnId, time}) => {
      const btn = document.getElementById(btnId);
      if (btn) btn.addEventListener('click', () => { videoEl.currentTime = time; videoEl.pause(); });
    });
  }
})();

// =================== Discover MC questions dynamically ======================
// Returns [{index: 1, letters: ["A","B","C","D"]}, ...] in DOM order
function getMcQuestionGroups() {
  const radios = Array.from(document.querySelectorAll('input[type="radio"][name^="question-"][name$="-answers"]'));
  const byIndex = new Map();
  for (const r of radios) {
    const name = r.getAttribute('name'); // e.g. question-3-answers
    const m = name.match(/^question-(\d+)-answers$/);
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
    if (!tag.startsWith("Correct")) continue;
    const letter = tag.slice("Correct".length);
    const span = document.getElementById(`q${groups[i].index}${letter}`);
    if (span) {
      const img = document.createElement("img");
      img.src = "quiz/check.png";
      img.alt = "Correct";
      span.appendChild(img);
    }
  }
}

// Convert LETTERS to Correct/Wrong tags using ANSWER_KEY_MAP.
// If no key for a question index, we SKIP marking (safe default).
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

// =================== Previous results: show ticks on load ===================
(async function fetchPreviousResults() {
  try {
    const raw = await fetchText(`${CHECK_URL}?_=${Date.now()}`);
    let parts = raw.split(";;").map(s => s.trim()).filter(s => s !== "");
    if (!parts.length) throw new Error("Empty response");

    const groups = getMcQuestionGroups();
    const timestamp = parts[parts.length - 1];
    const answersPart = parts.slice(0, Math.min(groups.length, parts.length - 1));

    // Determine whether we received letters or "CorrectX" tags
    const isTags = !!(answersPart[0] && answersPart[0].startsWith("Correct"));
    const correctTags = isTags ? answersPart : toCorrectTagsFromLetters(answersPart);

    renderChecks(correctTags);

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
    // heuristic: short response => logged in; long HTML => not logged in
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

  // Text answer (q7) if present
  const ta = document.getElementById("question-7-answers-A");
  if (ta) params.set("q7", ta.value || "");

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

<!-- If your navbar uses Bootstrap or custom JS, include them after jQuery -->
<script src="js/bootstrap.js"></script>

</body>
</html>

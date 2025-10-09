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
  <title>Pole Vault — Video Quiz</title>
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  <!-- Fonts & styles -->
  <link href="https://fonts.googleapis.com/css?family=Open+Sans|Roboto" rel="stylesheet" />
  <link href="css/videoquiz.php" rel="stylesheet" type="text/css" />

  <!-- Scripts (only once) -->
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
    <p>Video Quiz: Pole Vault</p>
    <div id="menubar"></div>
  </div>

  <div class="left">
    <!-- Fixed at top -->
    <div style="float:left; width: 720px">
      <div style="height:800px;">
        <h1>Video Application: Chapter 5 — Pole Vault</h1>

        <video border="1" controls style="max-width: 720px;" id="video">
          <source src="movies/mpvKendricksS595xxo.mp4" type="video/mp4">
          <source src="movies/mpvKendricksS595xxo.webm" type="video/webm">
        </video>

        <div class="grid-container" style="margin-top:10px;">
          <div class="grid-item"><button class="quizButton" id="Q1">Image for Question 1</button></div>
          <div class="grid-item"><button class="quizButton" id="Q2">Image for Question 2</button></div>
          <div class="grid-item"><button class="quizButton" id="Q3">Image for Question 3</button></div>
          <div class="grid-item"><button class="quizButton" id="Q4">Image for Question 4</button></div>
          <div class="grid-item"><button id="submitbutton">Submit</button></div>
        </div>

        <div id="currentFrame" style="margin-top:6px; font-family:monospace;"></div>
      </div>
    </div>
  </div>

  <div class="middle">
    <!-- Scrollable -->
    <div style="background-color: white; float: right; max-width: 600px; height: auto; overflow:auto;">
      <div class="info" id="info"></div>
      <h2>Questions:</h2>

      <ol>
        <li>
          <h3>The kinetic energy built up in the running start is converted to what other types of energy throughout the vault?</h3>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-A" value="A" />
            <label for="question-1-answers-A">A) Magnetic and electrical <span id="q1A"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-B" value="B" />
            <label for="question-1-answers-B">B) Gravitational and electrical <span id="q1B"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-C" value="C" />
            <label for="question-1-answers-C">C) Strain and chemical <span id="q1C"></span></label></div>
          <div><input type="radio" name="question-1-answers" id="question-1-answers-D" value="D" />
            <label for="question-1-answers-D">D) Gravitational and strain <span id="q1D"></span></label></div>
        </li>

        <li>
          <h3>If Sam (170 lb) is going at 10 m/s the instant before the pole touches the ground, how much KE does he have?</h3>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-A" value="A" />
            <label for="question-2-answers-A">A) 7727 J <span id="q2A"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-B" value="B" />
            <label for="question-2-answers-B">B) 3864 J <span id="q2B"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-C" value="C" />
            <label for="question-2-answers-C">C) 0 J <span id="q2C"></span></label></div>
          <div><input type="radio" name="question-2-answers" id="question-2-answers-D" value="D" />
            <label for="question-2-answers-D">D) -3864 J <span id="q2D"></span></label></div>
        </li>

        <li>
          <h3>If Sam was to complete a second vault and the pole bent twice as far as in this example, how would the strain energy be affected? Hint: look at the equation for strain energy.</h3>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-A" value="A" />
            <label for="question-3-answers-A">A) Strain energy would decrease by a factor of 2 <span id="q3A"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-B" value="B" />
            <label for="question-3-answers-B">B) Strain energy would increase by a factor of 2 <span id="q3B"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-C" value="C" />
            <label for="question-3-answers-C">C) Strain energy would increase by a factor of 4 <span id="q3C"></span></label></div>
          <div><input type="radio" name="question-3-answers" id="question-3-answers-D" value="D" />
            <label for="question-3-answers-D">D) Strain energy would not be affected <span id="q3D"></span></label></div>
        </li>

        <li>
          <h3>Assuming there are no external forces except gravity, how does the total amount of mechanical energy compare at this point to the instant after take-off (ignore any energy lost as heat)?</h3>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-A" value="A" />
            <label for="question-4-answers-A">A) Total energy is the same <span id="q4A"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-B" value="B" />
            <label for="question-4-answers-B">B) Total energy is increased <span id="q4B"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-C" value="C" />
            <label for="question-4-answers-C">C) Total energy is decreased <span id="q4C"></span></label></div>
          <div><input type="radio" name="question-4-answers" id="question-4-answers-D" value="D" />
            <label for="question-4-answers-D">D) Total energy has dropped to zero <span id="q4D"></span></label></div>
        </li>

        <li>
          <h3>What happens to the total mechanical energy when the athlete hits the mat and comes to a stop?</h3>
          <div><input type="radio" name="question-5-answers" id="question-5-answers-A" value="A" />
            <label for="question-5-answers-A">A) Mechanical energy goes to zero as the mat performs negative work on the athlete <span id="q5A"></span></label></div>
          <div><input type="radio" name="question-5-answers" id="question-5-answers-B" value="B" />
            <label for="question-5-answers-B">B) Mechanical energy increases as the mat performs positive work on the athlete <span id="q5B"></span></label></div>
          <div><input type="radio" name="question-5-answers" id="question-5-answers-C" value="C" />
            <label for="question-5-answers-C">C) Mechanical energy is preserved inside the mat <span id="q5C"></span></label></div>
          <div><input type="radio" name="question-5-answers" id="question-5-answers-D" value="D" />
            <label for="question-5-answers-D">D) Mechanical energy does not change <span id="q5D"></span></label></div>
        </li>

        <li>
          <h3>Describe the transitions of energy from initial contact of the pole with the ground until coming to a stop in the pit.</h3>
          <div><textarea name="question-6-answers" id="question-6-answers-A" rows="4" style="width:100%;"></textarea></div>
        </li>
      </ol>
    </div>
  </div>
</div>

<!-- Page JS -->
<script>
// =================== PAGE CONFIG (Pole Vault) ===============================
const CHECK_URL = "php/checkpolevault.php";
const GRADE_URL_BASE = "php/gradepolevault.php";

// If CHECK_URL returns LETTERS (A/B/...), list the right answers here by question index.
// If it returns "CorrectX" tags, this map is ignored.
const ANSWER_KEY_MAP = { 1: "D", 2: "B", 3: "C", 4: "A", 5: "A"};

// Jump-to cues for the four buttons on this page
const VIDEO_CUES = [
  { btnId: "Q1", time: 8.0 },
  { btnId: "Q2", time: 10.2 },
  { btnId: "Q3", time: 16.0 },
  { btnId: "Q4", time: 27.0 }
];

// =================== Utility: fetch text with trim/BOM-strip ================
async function fetchText(url) {
  const res = await fetch(url, { credentials: 'same-origin', cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.text()).replace(/^\uFEFF/, '').trim();
}

// =================== Load course label & menu ===============================
(async function loadHeaderAndMenu() {
  // Course label
  try {
    const courseTxt = await fetchText("php/getcourse.php");
    const el = document.getElementById('txtCourse');
    if (el) el.innerHTML = courseTxt;
  } catch (e) { console.warn("getcourse failed", e); }

  // Menu (Teacher/TA/Student)
  try {
    const accounttype = (await fetchText("php/getaccounttype.php")).trim();
    const view = accounttype === "Teacher" ? "navbarteacher.html"
               : accounttype === "TA"      ? "navbarta.html"
               :                             "navbarcss.html";

    // Fetch and inject navbar fragment (no w3.includeHTML needed)
    const html = await fetchText(`${view}?v=1.1&_=${Date.now()}`);
    const menubar = document.getElementById("menubar");
    if (!menubar) return;

    menubar.innerHTML = html;

    // Re-execute any scripts embedded in the injected HTML (for active menu logic)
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

// =================== Discover MC groups dynamically =========================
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

  // Draw ticks by group order
  const N = Math.min(groups.length, correctTags.length);
  for (let i = 0; i < N; i++) {
    const tag = (correctTags[i] || "").trim(); // "CorrectA" / "WrongA"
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
// If a key for a question index is missing, skip marking that question.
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

// =================== Previous results: show ticks on load ===================
(async function fetchPreviousResults() {
  try {
    const raw = await fetchText(`${CHECK_URL}?_=${Date.now()}`);
    let parts = raw.split(";;").map(s => s.trim());
    // remove empties at ends
    while (parts.length && parts[0] === "") parts.shift();
    while (parts.length && parts[parts.length-1] === "") parts.pop();

    if (!parts.length) throw new Error("Empty response");

    const groups = getMcQuestionGroups();
    const timestamp = parts[parts.length - 1];
    const answersPart = parts.slice(0, Math.min(groups.length, parts.length - 1));

    // Decide format and render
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
    // Your heuristic: short response => logged in; long HTML => not logged in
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

  // Text answer (q6) if present
  const ta = document.getElementById("question-6-answers-A");
  if (ta) params.set("q6", ta.value || "");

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

<!-- (Optional) Other site scripts you already use -->
<script src="js/bootstrap.js"></script>
<script src="js/quizforces.js"></script>
</body>
</html>

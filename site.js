/* Apple II Academy — shared scripts: quiz grading + animated diagrams */

/* ---------------- Quiz ----------------
   Markup:
   <div class="quiz-q" data-answer="b">
     <p class="q-text">Question?</p>
     <label><input type="radio" name="q1" value="a"> ...</label>
     ...
     <p class="feedback"></p>
   </div>
*/
document.querySelectorAll(".quiz-q").forEach(function (q) {
  var answer = q.dataset.answer;
  var feedback = q.querySelector(".feedback");
  q.querySelectorAll("input[type=radio]").forEach(function (input) {
    input.addEventListener("change", function () {
      q.querySelectorAll("label").forEach(function (l) {
        l.classList.remove("correct", "incorrect");
      });
      var label = input.closest("label");
      if (input.value === answer) {
        label.classList.add("correct");
        feedback.textContent = "*** CORRECT ***";
        feedback.className = "feedback ok";
      } else {
        label.classList.add("incorrect");
        feedback.textContent = "?SYNTAX ERROR — TRY AGAIN";
        feedback.className = "feedback no";
      }
    });
  });
});

/* ---------------- Animation engine ----------------
   A tiny stepper: an animation is a list of steps; each step is a
   function that mutates SVG state. Controls: play / pause / step / reset.

   registerAnim(rootId, steps, opts)
     rootId: id of the <figure> containing .anim-status and .controls buttons
             with data-act="play|step|reset"
     steps:  array of { desc: string, apply: function(svgRoot) }
     opts:   { interval: ms between steps when playing (default 900),
               loop: restart automatically after the last step (default false) }
*/
function registerAnim(rootId, steps, opts) {
  opts = opts || {};
  var root = document.getElementById(rootId);
  if (!root) return;
  var status = root.querySelector(".anim-status");
  var btnPlay = root.querySelector('[data-act="play"]');
  var btnStep = root.querySelector('[data-act="step"]');
  var btnReset = root.querySelector('[data-act="reset"]');
  var interval = opts.interval || 900;
  var idx = -1;
  var timer = null;

  function setStatus(text) {
    if (status) status.textContent = text;
  }

  function stopTimer() {
    if (timer) { clearInterval(timer); timer = null; }
    if (btnPlay) btnPlay.textContent = "▶ PLAY";
  }

  function reset() {
    stopTimer();
    idx = -1;
    if (opts.reset) opts.reset(root);
    setStatus("READY. PRESS PLAY OR STEP.");
  }

  function step() {
    idx++;
    if (idx >= steps.length) {
      if (opts.loop && timer) {
        if (opts.reset) opts.reset(root);
        idx = 0;
      } else {
        stopTimer();
        idx = steps.length - 1;
        setStatus(steps[idx].desc + "  — DONE. PRESS RESET TO RUN AGAIN.");
        return;
      }
    }
    steps[idx].apply(root);
    setStatus("[" + (idx + 1) + "/" + steps.length + "] " + steps[idx].desc);
  }

  function play() {
    if (timer) { stopTimer(); return; }
    if (idx >= steps.length - 1 && !opts.loop) reset();
    timer = setInterval(step, interval);
    if (btnPlay) btnPlay.textContent = "❚❚ PAUSE";
    step();
  }

  if (btnPlay) btnPlay.addEventListener("click", play);
  if (btnStep) btnStep.addEventListener("click", function () { stopTimer(); step(); });
  if (btnReset) btnReset.addEventListener("click", reset);
  reset();
}

/* Helpers used by diagram pages */
function $id(id) { return document.getElementById(id); }

/* Use inline style (not attributes): SVG <style> rules would override
   presentation attributes, but inline style wins over both. */
function setFill(id, color) {
  var el = $id(id);
  if (el) el.style.fill = color;
}

function setStroke(id, color, width) {
  var el = $id(id);
  if (!el) return;
  el.style.stroke = color;
  if (width) el.style.strokeWidth = width;
}

function setText(id, text) {
  var el = $id(id);
  if (el) el.textContent = text;
}

function show(id, visible) {
  var el = $id(id);
  if (el) el.setAttribute("opacity", visible ? "1" : "0");
}

/* Highlight the current page in the nav */
(function () {
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav.main a").forEach(function (a) {
    var target = a.getAttribute("href").split("/").pop();
    if (target === here) a.classList.add("active");
  });
})();

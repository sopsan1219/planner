let currentUser = null;

/* 로그인 */
function login() {
  const name = document.getElementById("username").value;
  if (!name) return alert("아이디 입력");
  currentUser = name;
  localStorage.setItem("user", name);
  showPlanner();
  loadAll();
}

function logout() {
  localStorage.removeItem("user");
  location.reload();
}

function showPlanner() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("plannerBox").classList.remove("hidden");
  document.getElementById("welcome").innerText = `${currentUser}의 플래너`;
}

/* ================= 시험 날짜 ================= */
function saveExamDate() {
  const date = document.getElementById("examDate").value;
  if (!date) return alert("날짜 선택");
  localStorage.setItem(`exam_${currentUser}`, date);
  updateDDay();
  drawCalendar();
}

function updateDDay() {
  const date = localStorage.getItem(`exam_${currentUser}`);
  if (!date) return;

  const today = new Date();
  const exam = new Date(date);
  const diff = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));

  document.getElementById("dDay").innerText =
    diff > 0 ? `D-${diff}` : diff === 0 ? "D-Day" : "시험 종료";
}

/* ================= 캘린더 ================= */
function drawCalendar() {
  const cal = document.getElementById("calendar");
  cal.innerHTML = "";

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const examDate = localStorage.getItem(`exam_${currentUser}`);
  const examDay = examDate ? new Date(examDate).getDate() : null;

  const lastDay = new Date(year, month + 1, 0).getDate();

  for (let i = 1; i <= lastDay; i++) {
    const div = document.createElement("div");
    div.className = "day";
    div.innerText = i;
    if (i === examDay) div.classList.add("exam-day");
    cal.appendChild(div);
  }
}

/* ================= 타이머 ================= */
let timerInterval = null;
let remainingTime = 0;
let isRunning = false;

const examTimes = {
  korean: 80,
  math: 100,
  english: 70,
  science: 30
};

function setExamTimer(subject) {
  if (timerInterval) clearInterval(timerInterval);
  isRunning = false;
  remainingTime = examTimes[subject] * 60;
  document.getElementById("minutes").value = examTimes[subject];
  updateTimer();
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;

  timerInterval = setInterval(() => {
    remainingTime--;
    updateTimer();
    if (remainingTime <= 0) {
      clearInterval(timerInterval);
      alert("시험 종료!");
      isRunning = false;
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timerInterval);
  remainingTime = 0;
  isRunning = false;
  document.getElementById("timer").innerText = "00:00";
}

function updateTimer() {
  const m = String(Math.floor(remainingTime / 60)).padStart(2, "0");
  const s = String(remainingTime % 60).padStart(2, "0");
  document.getElementById("timer").innerText = `${m}:${s}`;
}

/* ================= 로드 ================= */
function loadAll() {
  updateDDay();
  drawCalendar();
}

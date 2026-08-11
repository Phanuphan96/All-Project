const VALID_USERS = [
  { email: "tester@qa.lab", password: "Test@1234", name: "QA Tester" },
  { email: "admin@qa.lab", password: "Admin@5678", name: "Admin User" },
];

const MAX_ATTEMPTS = 5;
const LOCK_DURATION_MS = 60 * 1000;
const LOGIN_DELAY_MS = 800;

const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const alertBanner = document.getElementById("alert-banner");
const submitBtn = document.getElementById("submit-btn");
const btnText = submitBtn.querySelector(".btn-text");
const spinner = submitBtn.querySelector(".spinner");
const togglePasswordBtn = document.getElementById("toggle-password");
const forgotLink = document.getElementById("forgot-link");
const rememberCheckbox = document.getElementById("remember");

function getAttemptsKey(email) {
  return `login_attempts_${email.toLowerCase().trim()}`;
}

function getLockKey(email) {
  return `login_lock_${email.toLowerCase().trim()}`;
}

function getAttempts(email) {
  return parseInt(localStorage.getItem(getAttemptsKey(email)) || "0", 10);
}

function setAttempts(email, count) {
  localStorage.setItem(getAttemptsKey(email), String(count));
}

function isLocked(email) {
  const lockUntil = localStorage.getItem(getLockKey(email));
  if (!lockUntil) return false;
  if (Date.now() < parseInt(lockUntil, 10)) return true;
  localStorage.removeItem(getLockKey(email));
  setAttempts(email, 0);
  return false;
}

function lockAccount(email) {
  localStorage.setItem(getLockKey(email), String(Date.now() + LOCK_DURATION_MS));
}

function getRemainingLockSeconds(email) {
  const lockUntil = parseInt(localStorage.getItem(getLockKey(email)) || "0", 10);
  return Math.max(0, Math.ceil((lockUntil - Date.now()) / 1000));
}

function showAlert(message, type = "error") {
  alertBanner.textContent = message;
  alertBanner.className = `alert ${type}`;
  alertBanner.classList.remove("hidden");
}

function hideAlert() {
  alertBanner.classList.add("hidden");
}

function showFieldError(input, errorEl, message) {
  input.classList.add("invalid");
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
}

function clearFieldError(input, errorEl) {
  input.classList.remove("invalid");
  errorEl.textContent = "";
  errorEl.classList.add("hidden");
}

function validateEmail(value) {
  if (!value.trim()) return "กรุณากรอกอีเมล";
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(value.trim())) return "รูปแบบอีเมลไม่ถูกต้อง";
  return null;
}

function validatePassword(value) {
  if (!value) return "กรุณากรอกรหัสผ่าน";
  if (value.length < 8) return "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร";
  return null;
}

function setLoading(loading) {
  submitBtn.disabled = loading;
  btnText.classList.toggle("hidden", loading);
  spinner.classList.toggle("hidden", !loading);
}

function saveSession(user, remember) {
  const session = {
    email: user.email,
    name: user.name,
    loginTime: new Date().toISOString(),
  };
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem("qa_session", JSON.stringify(session));
}

function redirectIfLoggedIn() {
  const session =
    JSON.parse(localStorage.getItem("qa_session") || "null") ||
    JSON.parse(sessionStorage.getItem("qa_session") || "null");
  if (session) {
    window.location.href = "dashboard.html";
  }
}

togglePasswordBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.setAttribute(
    "aria-label",
    isPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"
  );
  togglePasswordBtn.textContent = isPassword ? "🙈" : "👁";
});

forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  showAlert("ฟีเจอร์ลืมรหัสผ่านยังไม่พร้อมใช้งาน — ใช้ทดสอบ Negative Case ได้", "warning");
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAlert();
  clearFieldError(emailInput, emailError);
  clearFieldError(passwordInput, passwordError);

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const remember = rememberCheckbox.checked;

  const emailErr = validateEmail(email);
  const passwordErr = validatePassword(password);

  if (emailErr) showFieldError(emailInput, emailError, emailErr);
  if (passwordErr) showFieldError(passwordInput, passwordError, passwordErr);
  if (emailErr || passwordErr) return;

  if (isLocked(email)) {
    const seconds = getRemainingLockSeconds(email);
    showAlert(`บัญชีถูกล็อกชั่วคราว กรุณารอ ${seconds} วินาที`, "error");
    return;
  }

  setLoading(true);

  await new Promise((resolve) => setTimeout(resolve, LOGIN_DELAY_MS));

  const user = VALID_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (user) {
    setAttempts(email, 0);
    saveSession(user, remember);
    showAlert("เข้าสู่ระบบสำเร็จ กำลังเปลี่ยนหน้า...", "success");
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 600);
    return;
  }

  const attempts = getAttempts(email) + 1;
  setAttempts(email, attempts);
  const remaining = MAX_ATTEMPTS - attempts;

  if (remaining <= 0) {
    lockAccount(email);
    showAlert(
      `ใส่รหัสผิดเกิน ${MAX_ATTEMPTS} ครั้ง บัญชีถูกล็อก ${LOCK_DURATION_MS / 1000} วินาที`,
      "error"
    );
  } else {
    showAlert(`อีเมลหรือรหัสผ่านไม่ถูกต้อง (เหลือโอกาสอีก ${remaining} ครั้ง)`, "error");
  }

  setLoading(false);
});

redirectIfLoggedIn();

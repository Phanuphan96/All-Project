function getSession() {
  return (
    JSON.parse(localStorage.getItem("qa_session") || "null") ||
    JSON.parse(sessionStorage.getItem("qa_session") || "null")
  );
}

function requireAuth() {
  const session = getSession();
  if (!session) {
    window.location.href = "index.html";
    return null;
  }
  return session;
}

const session = requireAuth();
if (session) {
  document.getElementById("user-email").textContent = session.email;
  document.getElementById("welcome-title").textContent = `ยินดีต้อนรับ, ${session.name}!`;

  if (session.loginTime) {
    const time = new Date(session.loginTime);
    document.getElementById("login-time").textContent = time.toLocaleString("th-TH");
  }
}

document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("qa_session");
  sessionStorage.removeItem("qa_session");
  window.location.href = "index.html";
});

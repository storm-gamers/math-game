function login() {
  const user = document.getElementById("username").value;
  const email = document.getElementById("email").value;

  if (!user || !email) {
    alert("Fill everything, warrior.");
    return;
  }

  localStorage.setItem("player", user);
  window.location.href = "game.html";
}

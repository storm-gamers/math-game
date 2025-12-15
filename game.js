const game = document.getElementById("game");
const input = document.getElementById("answer");
const scoreBox = document.getElementById("score");
const livesBox = document.getElementById("lives");

const pop = document.getElementById("pop");
const wrong = document.getElementById("wrong");
const gameover = document.getElementById("gameover");

document.getElementById("player").innerText =
  "Warrior: " + localStorage.getItem("player");

let score = 0;
let lives = 3;
let speed = 1.6;
let balloon = null;

function jeeQuestion() {
  let type = Math.floor(Math.random() * 4);

  let a = Math.floor(Math.random() * 30) + 10;
  let b = Math.floor(Math.random() * 20) + 5;
  let c = Math.floor(Math.random() * 10) + 2;

  if (type === 0)
    return { q: `${a} × ${b} − ${c}`, a: a * b - c };

  if (type === 1)
    return { q: `${a}² − ${b}²`, a: a * a - b * b };

  if (type === 2)
    return { q: `(${a} + ${b}) × ${c}`, a: (a + b) * c };

  return { q: `${a * b} ÷ ${b} + ${c}`, a: a + c };
}

function spawn() {
  const Q = jeeQuestion();
  const el = document.createElement("div");
  el.className = "balloon";
  el.innerText = Q.q;
  el.style.left = Math.random() * (window.innerWidth - 120) + "px";

  game.appendChild(el);
  let y = -70;

  let fall = setInterval(() => {
    y += speed;
    el.style.top = y + "px";

    if (y > game.clientHeight - 60) {
      clearInterval(fall);
      game.removeChild(el);
      loseLife();
    }
  }, 20);

  balloon = { el, ans: Q.a, fall };
}

function loseLife() {
  lives--;
  wrong.play();
  livesBox.innerText = "❤️".repeat(lives);

  if (lives === 0) {
    gameover.play();
    saveScore();
    alert("🔥 GAME OVER 🔥\nScore: " + score);
    location.reload();
  } else spawn();
}

function saveScore() {
  let board = JSON.parse(localStorage.getItem("board")) || [];
  board.push({ name: localStorage.getItem("player"), score });
  board.sort((a, b) => b.score - a.score);
  localStorage.setItem("board", JSON.stringify(board.slice(0, 5)));
}

input.addEventListener("keydown", e => {
  if (e.key === "Enter" && balloon) {
    if (Number(input.value) === balloon.ans) {
      clearInterval(balloon.fall);
      game.removeChild(balloon.el);
      pop.play();
      score++;
      scoreBox.innerText = "Score: " + score;
      input.value = "";

      if (score % 4 === 0) speed += 0.4;
      spawn();
    }
  }
});

spawn();

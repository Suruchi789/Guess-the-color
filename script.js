const sky = document.getElementById("sky");
const info = document.getElementById("info");
const colors = {
  RED: "#e63946", ORANGE: "#f7d600", GREEN: "#2a9d3f",
  BLUE: "#2563eb", PURPLE: "#9d4edd"
};
const names = Object.keys(colors);
let target, score = 0;

const random = n => Math.floor(Math.random() * n);
const pick = () => names[random(names.length)];
const dot = name => `<span class="dot" style="background:${colors[name]}"></span>`;

function showTarget() {
  info.innerHTML = `Pop ${dot(target)} <b style="color:${colors[target]}">${target}</b> &nbsp; ⭐ ${score}`;
}

function newTarget() {
  let next;
  do next = pick(); while (next === target);
  target = next;
  showTarget();
}

function addBalloon() {
  if (document.hidden) return;
  const name = Math.random() < 0.4 ? target : pick();
  const b = document.createElement("button");
  b.className = "balloon";
  b.setAttribute("aria-label", name + " balloon");
  b.style.left = random(Math.max(1, sky.clientWidth - 80)) + "px";
  b.style.background = colors[name];
  b.style.animationDuration = 6 + random(3) + "s";
  b.onpointerdown = b.onclick = () => {
    if (name !== target) {
      info.innerHTML = `That is ${name}. Find ${dot(target)} ${target}! 😊`;
      return;
    }
    b.remove();
    score++;
    newTarget();
  };
  b.onanimationend = () => b.remove();
  sky.appendChild(b);
}

newTarget();
addBalloon();
setInterval(addBalloon, 900);

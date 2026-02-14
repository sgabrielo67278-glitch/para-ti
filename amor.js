const correctPassword = "04/02/2026"; 
const text = "Eres lo más lindo que me pudo pasar en esta vida, te amo y quiero que sepas que no quiero perderte jamás, eres la única persona por la cual estoy dispuesto a todo y no tengo miedo a nada si tú estás a mi lado. TE AMO DEMASIADO MI AMORCITO MÍO 💖";

let index = 0;

function checkPassword() {
  const input = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (input === correctPassword) {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("intro").classList.remove("hidden");
    error.textContent = "";
  } else {
    error.textContent = "Esa no es nuestra fecha 😏 intenta otra vez";
  }
}

function startLove() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("card").classList.remove("hidden");
  document.getElementById("typing").textContent = "";
  index = 0;
  typeWriter();
}

function typeWriter() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter, 50);
  }
}

function extraLove() {
  for (let i = 0; i < 30; i++) {
    createHeart();
  }
}

function restart() {
  document.getElementById("card").classList.add("hidden");
  document.getElementById("intro").classList.remove("hidden");
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 30 + 20 + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}
function playMusic() {
  const music = document.getElementById("bgMusic");
  music.play();
}

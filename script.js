const images = [
  "Helmet.png",
  "Arfa.png",
  "Venok.png",
  "Molnia.png",
  "Rybun.png",
  "Saphur.png",
  "Threezyb.png",
  "Chasha.png"
];

let attempt = 1;
let username;

do {
  username = prompt("Введіть своє ім’я, смертний, щоб Зевс міг спостерігати за твоїми діями:");
} while (!username || username.trim() === "");

document.getElementById("username").textContent = username;

const status = document.getElementById("status");
const generateBtn = document.getElementById("generateBtn");
const restartBtn = document.getElementById("restartBtn");
const cells = document.querySelectorAll(".cell");

function generateRandomImages() {
  const usedInColumn = [[], [], []];
  let index = 0;

  for (let col = 0; col < 3; col++) {
    for (let row = 0; row < 3; row++) {
      let img;
      do {
        img = images[Math.floor(Math.random() * images.length)];
      } while (usedInColumn[col].includes(img));

      usedInColumn[col].push(img);
      cells[index].innerHTML = `<img src="images/${img}" alt="">`;
      index++;
    }
  }
}

function checkWin() {
  const firstImg = cells[1].querySelector("img");
  const secondImg = cells[4].querySelector("img");
  const thirdImg = cells[7].querySelector("img");

  if (firstImg && secondImg && thirdImg) {
    const first = firstImg.src.split("/").pop();
    const second = secondImg.src.split("/").pop();
    const third = thirdImg.src.split("/").pop();

    if (first === second && second === third) return true;
  }

  return false;
}

const music = document.getElementById("slotMusic");
music.volume = 0.5;

let isMusicPlaying = false;

generateBtn.addEventListener("click", () => {
  if (attempt > 3) return;

  if (!isMusicPlaying) {
    music.play();
    isMusicPlaying = true;
  }

  generateBtn.disabled = true;
  cells.forEach(c => {
    c.innerHTML = "";
    c.classList.add("spinning");
  });

  setTimeout(() => {
    generateRandomImages();
    cells.forEach(c => c.classList.remove("spinning"));

    if (checkWin()) {
      status.textContent = `Аполлон освітлює твій шлях до тріумфу, ${username}!`;
      generateBtn.disabled = true;
    } else {
      if (attempt < 3) {
        attempt++;
        status.textContent = `Гефест кує твою долю… Спроба ${attempt} з 3`;
        generateBtn.disabled = false;
      } else {
        status.textContent = `Аїд затримав твій успіх у підземеллях, ${username}.`;
      }
    }
  }, 1000);
});

restartBtn.addEventListener("click", () => {
  attempt = 1;
  status.textContent = "Гефест кує твою долю… Спроба 1 з 3";
  generateBtn.disabled = false;
  cells.forEach(c => {
    c.innerHTML = "";
    c.classList.remove("spinning");
  });

  music.pause();
  music.currentTime = 0;
  isMusicPlaying = false;
});

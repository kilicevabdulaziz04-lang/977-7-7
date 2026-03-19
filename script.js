let player = null;
let botMode = "random";

let pScore = 0;
let bScore = 0;
let dScore = 0;

function setPlayer(choice) {
  player = choice;
}

function setBotMode(mode) {
  botMode = mode;
}

function getBotChoice() {
  if (botMode === "random") {
    const arr = ["rock", "scissors", "paper"];
    return arr[Math.floor(Math.random() * 3)];
  }
  return botMode;
}

function icon(choice) {
  if (choice === "rock") return "✊";
  if (choice === "scissors") return "✂";
  if (choice === "paper") return "📄";
}

function playGame() {
  if (!player) {
    alert("Выбери свой ход!");
    return;
  }

  const bot = getBotChoice();

  const playerIcon = document.getElementById("playerIcon");
  const botIcon = document.getElementById("botIcon");

  playerIcon.innerText = "❔";
  botIcon.innerText = "❔";

  playerIcon.classList.add("animate");
  botIcon.classList.add("animate");

  setTimeout(() => {
    playerIcon.classList.remove("animate");
    botIcon.classList.remove("animate");

    playerIcon.innerText = icon(player);
    botIcon.innerText = icon(bot);

    let result;

    if (player === bot) {
      result = "draw";
      dScore++;
      document.getElementById("drawSound").play();
    } else if (
      (player === "rock" && bot === "scissors") ||
      (player === "scissors" && bot === "paper") ||
      (player === "paper" && bot === "rock")
    ) {
      result = "win";
      pScore++;
      document.getElementById("winSound").play();
    } else {
      result = "lose";
      bScore++;
      document.getElementById("loseSound").play();
    }

    document.getElementById("result").innerText =
      result === "win" ? "Ты выиграл 🎉" :
      result === "lose" ? "Ты проиграл 😢" :
      "Ничья 🤝";

    document.getElementById("pScore").innerText = pScore;
    document.getElementById("bScore").innerText = bScore;
    document.getElementById("dScore").innerText = dScore;

  }, 500);
}
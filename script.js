
"use strict";

const GAME_NAME = "MY CHESS, MY RULES";

const messageBox = document.getElementById("messageBox");
const playButton = document.getElementById("playButton");

function showMessage(message) {
  messageBox.textContent = message;
  messageBox.hidden = false;

  clearTimeout(showMessage.timer);

  showMessage.timer = setTimeout(() => {
    messageBox.hidden = true;
  }, 2500);
}

function openGameModes() {
  const oldDialog = document.getElementById("modeDialog");
  if (oldDialog) oldDialog.remove();

  const dialog = document.createElement("section");
  dialog.id = "modeDialog";
  dialog.className = "mode-dialog";

  const title = document.createElement("h2");
  title.textContent = "OYUN MODUNU SEÇ";

  const description = document.createElement("p");
  description.textContent = "Nasıl oynamak istiyorsun?";

  const modes = [
    ["🤖", "Bilgisayara Karşı", "bot"],
    ["🌍", "Rastgele Rakip", "online"],
    ["👥", "Arkadaşımla Oyna", "friend"]
  ];

  dialog.append(title, description);

  modes.forEach(([icon, name, mode]) => {
    const button = document.createElement("button");
    button.className = "mode-option";
    button.textContent = `${icon} ${name}`;

    button.addEventListener("click", () => {
  dialog.remove();

  if (mode === "bot") {
    openChessGame();
  } else {
    showMessage(name + " modu yakında!");
  }
});

    dialog.appendChild(button);
  });

  const close = document.createElement("button");
  close.className = "mode-close";
  close.textContent = "KAPAT";
  close.addEventListener("click", () => dialog.remove());

  dialog.appendChild(close);
  document.body.appendChild(dialog);
}

playButton.addEventListener("click", openGameModes);

document.querySelectorAll(".menu-button").forEach(button => {
  button.addEventListener("click", () => {
    const pages = {
      friends: "Arkadaşlar sistemi hazırlanıyor!",
      missions: "Görevler sistemi hazırlanıyor!",
      profile: "Profil sistemi hazırlanıyor!",
      shop: "Mağaza hazırlanıyor!",
      collection: "Mini oyun koleksiyonu hazırlanıyor!",
      settings: "Ayarlar hazırlanıyor!"
    };

    showMessage(pages[button.dataset.page] || "Yakında!");
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.getElementById("modeDialog")?.remove();
  }
});

console.log(GAME_NAME + " başarıyla başlatıldı!");

// ===== CHESS ARENA =====

const chessBoard = document.getElementById("chessBoard");
const chessGame = document.getElementById("chessGame");
const backToMenu = document.getElementById("backToMenu");
const turnInfo = document.getElementById("turnInfo");

let chessTurn = "w";
let selectedSquare = null;

let chessPieces = [
  "rnbqkbnr",
  "pppppppp",
  "........",
  "........",
  "........",
  "........",
  "PPPPPPPP",
  "RNBQKBNR"
].join("").split("");

const pieceIcons = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟"
};

function openChessGame() {
  const menu = document.querySelector(".main-menu");

  menu.style.setProperty("display", "none", "important");

  chessGame.hidden = false;
  chessGame.style.setProperty("display", "block", "important");

  renderChessBoard();
}

function renderChessBoard() {
  chessBoard.innerHTML = "";

  chessPieces.forEach((piece, index) => {
    const square = document.createElement("div");
    const row = Math.floor(index / 8);
    const col = index % 8;

    square.className = "chess-square " +
      ((row + col) % 2 === 0 ? "light" : "dark");

    if (selectedSquare === index) {
      square.classList.add("selected");
    }

    square.textContent = pieceIcons[piece] || "";
    square.dataset.index = index;

    chessBoard.appendChild(square);
  });

  turnInfo.textContent =
    chessTurn === "w" ? "Beyazın sırası" : "Siyahın sırası";
}

function isWhite(piece) {
  return piece !== "." && piece === piece.toUpperCase();
}

function validBasicMove(from, to) {
  const piece = chessPieces[from];
  const target = chessPieces[to];

  if (!piece || piece === "." || from === to) return false;
  if (target !== "." && isWhite(piece) === isWhite(target)) return false;
  if ((chessTurn === "w") !== isWhite(piece)) return false;

  const fr = Math.floor(from / 8);
  const fc = from % 8;
  const tr = Math.floor(to / 8);
  const tc = to % 8;
  const dr = tr - fr;
  const dc = tc - fc;
  const type = piece.toLowerCase();

  if (type === "n") {
    return (Math.abs(dr) === 2 && Math.abs(dc) === 1) ||
           (Math.abs(dr) === 1 && Math.abs(dc) === 2);
  }

  if (type === "p") {
    const direction = isWhite(piece) ? -1 : 1;
    const startRow = isWhite(piece) ? 6 : 1;

    if (dc === 0 && target === ".") {
      if (dr === direction) return true;
      if (fr === startRow && dr === 2 * direction &&
          chessPieces[from + direction * 8] === ".") return true;
    }

    if (Math.abs(dc) === 1 && dr === direction && target !== ".") {
      return true;
    }

    return false;
  }

  const straight = dr === 0 || dc === 0;
  const diagonal = Math.abs(dr) === Math.abs(dc);

  if (type === "r" && !straight) return false;
  if (type === "b" && !diagonal) return false;
  if (type === "q" && !straight && !diagonal) return false;
  if (type === "k" && Math.max(Math.abs(dr), Math.abs(dc)) !== 1) return false;

  if (type === "k") return true;

  const stepR = Math.sign(dr);
  const stepC = Math.sign(dc);
  let r = fr + stepR;
  let c = fc + stepC;

  while (r !== tr || c !== tc) {
    if (chessPieces[r * 8 + c] !== ".") return false;
    r += stepR;
    c += stepC;
  }

  return true;
}

chessBoard.addEventListener("click", event => {
  const square = event.target.closest(".chess-square");
  if (!square) return;

  const index = Number(square.dataset.index);
  const piece = chessPieces[index];

  if (selectedSquare === null) {
    if (piece !== "." &&
        isWhite(piece) === (chessTurn === "w")) {
      selectedSquare = index;
      renderChessBoard();
    }
    return;
  }

  if (validBasicMove(selectedSquare, index)) {
    chessPieces[index] = chessPieces[selectedSquare];
    chessPieces[selectedSquare] = ".";
    chessTurn = chessTurn === "w" ? "b" : "w";
    selectedSquare = null;
  } else if (piece !== "." &&
             isWhite(piece) === (chessTurn === "w")) {
    selectedSquare = index;
  } else {
    selectedSquare = null;
  }

  renderChessBoard();
});

backToMenu.addEventListener("click", () => {
  chessGame.style.setProperty("display", "none", "important");
  chessGame.hidden = true;

  const menu = document.querySelector(".main-menu");
  menu.hidden = false;
  menu.style.removeProperty("display");

  selectedSquare = null;
});


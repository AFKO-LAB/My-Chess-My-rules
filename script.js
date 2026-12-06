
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

// ===== CHESS ARENA - REAL CHESS ENGINE =====

const chessBoard = document.getElementById("chessBoard");
const chessGame = document.getElementById("chessGame");
const backToMenu = document.getElementById("backToMenu");
const turnInfo = document.getElementById("turnInfo");

let chess = null;
let selectedSquare = null;

try {
  chess = new Chess();
console.log("SATRAÇ MOTORU ÇALIŞIYOR!");
console.log("SCRIPT.JS ÇALIŞTI!");
} catch (error) {
  console.error("Satranç motoru yüklenemedi:", error);
}

const pieceIcons = {
  K: "♔", Q: "♕", R: "♖",
  B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜",
  b: "♝", n: "♞", p: "♟"
};

function openChessGame() {
  if (!chess) {
    showMessage("Satranç motoru yüklenemedi!");
    return;
  }

  const menu = document.querySelector(".main-menu");
  menu.style.setProperty("display", "none", "important");

  chessGame.hidden = false;
  chessGame.style.setProperty("display", "block", "important");

  renderChessBoard();
}

function renderChessBoard() {
  if (!chess) return;

  chessBoard.innerHTML = "";

  const board = chess.board();
console.log("TAHTA VERİSİ:", board);
console.log("KARE ALANI:", chessBoard);

  board.forEach((row, rowIndex) => {
    row.forEach((piece, colIndex) => {
      const square = document.createElement("div");

      const file = "abcdefgh"[colIndex];
      const rank = 8 - rowIndex;
      const squareName = file + rank;

      square.className = "chess-square " +
        ((rowIndex + colIndex) % 2 === 0 ? "light" : "dark");

      square.dataset.square = squareName;

      if (selectedSquare === squareName) {
        square.classList.add("selected");
      }

      const possibleMoves = selectedSquare
        ? chess.moves({ square: selectedSquare, verbose: true })
        : [];

      if (possibleMoves.some(move => move.to === squareName)) {
        square.classList.add("possible");
      }

      if (piece) {
        const symbol = piece.color === "w"
          ? piece.type.toUpperCase()
          : piece.type;

        square.textContent = pieceIcons[symbol];
      }

      chessBoard.appendChild(square);
    });
  });

  if (chess.in_checkmate()) {
    turnInfo.textContent =
      "ŞAH MAT! " + (chess.turn() === "w" ? "Siyah" : "Beyaz") + " kazandı!";
  } else if (chess.in_stalemate()) {
    turnInfo.textContent = "BERABERE! Pat.";
  } else if (chess.in_draw()) {
    turnInfo.textContent = "BERABERE!";
  } else {
    const player = chess.turn() === "w" ? "Beyaz" : "Siyah";
    turnInfo.textContent = player + "ın sırası";

    if (chess.in_check()) {
      turnInfo.textContent += " — ŞAH!";
    }
  }
}

chessBoard.addEventListener("click", event => {
  if (!chess || chess.game_over()) return;

  const square = event.target.closest(".chess-square");
  if (!square) return;

  const target = square.dataset.square;
  const piece = chess.get(target);

  if (selectedSquare) {
    const moves = chess.moves({
      square: selectedSquare,
      verbose: true
    });

    const chosenMove = moves.find(move => move.to === target);

    if (chosenMove) {
      const moveOptions = {
        from: selectedSquare,
        to: target
      };

      if (chosenMove.promotion) {
        const choice = prompt(
          "Piyonunu neye dönüştürmek istiyorsun? q=Vezir, r=Kale, b=Fil, n=At",
          "q"
        );

        const promotion = (choice || "q").toLowerCase();

        moveOptions.promotion =
          ["q", "r", "b", "n"].includes(promotion)
            ? promotion
            : "q";
      }

      const result = chess.move(moveOptions);

      if (result) {
        selectedSquare = null;
        renderChessBoard();
        return;
      }
    }
  }

  if (piece && piece.color === chess.turn()) {
    selectedSquare = target;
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



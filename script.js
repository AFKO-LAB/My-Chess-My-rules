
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

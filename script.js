const form = document.getElementById("entryForm");
const entriesList = document.getElementById("entriesList");

let entries = JSON.parse(localStorage.getItem("entries")) || [];

function saveEntries() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

function renderEntries() {
  entriesList.innerHTML = "";

  entries.forEach((entry, index) => {
    const div = document.createElement("div");
    div.classList.add("entry");

    div.innerHTML = `
      <h3>${entry.title}</h3>
      <p>${entry.description}</p>
      <small>${entry.date}</small>
      <button class="delete-btn" onclick="deleteEntry(${index})">
        Remover
      </button>
    `;

    entriesList.appendChild(div);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const date = document.getElementById("date").value;

  const newEntry = {
    title,
    description,
    date,
  };

  entries.push(newEntry);

  saveEntries();
  renderEntries();

  form.reset();
});

function deleteEntry(index) {
  entries.splice(index, 1);

  saveEntries();
  renderEntries();
}

renderEntries();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(() => {
        console.log("Service Worker registrado");
      })
      .catch((error) => {
        console.log("Erro no Service Worker:", error);
      });
  });
}

let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();

  deferredPrompt = e;

  installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;

  deferredPrompt.prompt();

  const result = await deferredPrompt.userChoice;

  if (result.outcome === "accepted") {
    console.log("App instalado");
  }

  deferredPrompt = null;

  installBtn.classList.add("hidden");
});
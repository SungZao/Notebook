const lockScreen = document.getElementById("lockScreen");
const input = document.getElementById("senhaInput");
const errorMsg = document.getElementById("errorMsg");

const sidebarItems = document.querySelectorAll(".sidebar li");
const files = document.querySelectorAll(".file");

const emptyState = document.getElementById("emptyState");
const familyView = document.getElementById("familyView");
const campView = document.getElementById("campView");

const sidebar = document.querySelector(".sidebar ul");
const titleBarText = document.querySelector(".title");


/* =====================
   HELPERS
===================== */

function esconderTudo() {
  files.forEach(el => el.style.display = "none");
  emptyState.style.display = "none";
  familyView.style.display = "none";
  campView.style.display = "none";
}

function ativarItem(item) {
  document.querySelectorAll(".sidebar li").forEach(i => i.classList.remove("active"));
  item.classList.add("active");
}

/* =====================
   DOWNLOADS
===================== */

function mostrarPastas() {
  mudarTitulo("Downloads");
  esconderTudo();

  files.forEach(file => {
    file.style.display = "block";
    file.style.animation = "emptyFadeIn 0.3s ease forwards";
  });
}


/* =====================
   ESTADO VAZIO
===================== */

function mostrarVazio() {
  esconderTudo();
  emptyState.style.display = "flex";
  emptyState.style.animation = "emptyFadeIn 0.35s ease forwards";
}

/* =====================
   ACAMPAMENTO
===================== */

function trocarParaAcampamento(item) {
  ativarItem(item);
  mudarTitulo("Shows");
  esconderTudo();
  campView.style.display = "grid";
}


/* =====================
   FAMÍLIA
===================== */

function trocarParaFamilia(item) {
  ativarItem(item);
  mudarTitulo("Família");
  esconderTudo();
  familyView.style.display = "grid";
}


function liberarFamilia() {
  if (document.getElementById("familiaItem")) return;

  const li = document.createElement("li");
  li.innerText = "Família";
  li.id = "familiaItem";

  li.addEventListener("click", () => trocarParaFamilia(li));

  sidebar.appendChild(li);
  trocarParaFamilia(li);
}

/* =====================
   PASTAS
===================== */

function abrirPasta1() {
  liberarAcampamento();
}


function abrirPastaProtegida() {
  lockScreen.style.display = "flex";
  input.focus();
}

/* =====================
   SENHA
===================== */

input.addEventListener("keydown", e => {
  if (e.key === "Enter") verificarSenha();
});

function verificarSenha() {
  const senhaNormalizada = input.value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (senhaNormalizada === "genocidio") {
    fecharLock();
    liberarFamilia();
  } else {
    errorMsg.style.display = "block";
    errorMsg.style.animation = "shake 0.3s ease";
    input.value = "";
  }
}

function fecharLock() {
  lockScreen.style.animation = "fadeOut 0.25s ease forwards";
  setTimeout(() => {
    lockScreen.style.display = "none";
    input.value = "";
    errorMsg.style.display = "none";
  }, 250);
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && lockScreen.style.display === "flex") fecharLock();
});

/* =====================
   SIDEBAR
===================== */

sidebarItems.forEach(item => {
  item.addEventListener("click", () => {
    ativarItem(item);

    if (item.innerText === "Downloads") {
      mostrarPastas();
    } else if (item.innerText === "Shows") {
      trocarParaAcampamento(item);
    } else {
      mostrarVazio();
    }
  });
});

/* =====================
   PHOTO VIEWER
===================== */

const photoViewer = document.getElementById("photoViewer");
const photoViewerImg = document.getElementById("photoViewerImg");

document.querySelectorAll(".family-photo").forEach(photo => {
  photo.addEventListener("click", () => {
    photoViewerImg.src = photo.src;
    photoViewer.style.display = "flex";
  });
});

photoViewer.addEventListener("click", () => {
  photoViewer.style.display = "none";
});

/* =====================
   INIT (ANTI-BUG REFRESH)
===================== */

mostrarPastas();

function liberarAcampamento() {
  let item = document.getElementById("acampamentoItem");

  if (!item) {
    item = document.createElement("li");
    item.innerText = "Shows";
    item.id = "acampamentoItem";

    item.addEventListener("click", () => {
      trocarParaAcampamento(item);
    });

    sidebar.appendChild(item);
  }

  trocarParaAcampamento(item);
}

function mudarTitulo(texto) {
  titleBarText.style.opacity = "0";

  setTimeout(() => {
    titleBarText.innerText = texto;
    titleBarText.style.opacity = "0.8";
  }, 150);
}

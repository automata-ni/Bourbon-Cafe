(() => {
  "use strict";

  const catalog = [
    { id: "1", width: 1280, height: 1020 },
    { id: "2", width: 1119, height: 1280 },
    { id: "3", width: 1280, height: 1270 },
    { id: "4", ext: "png", version: "2", width: 1122, height: 1402 },
    { id: "5", width: 1236, height: 1280 },
    { id: "6", width: 1030, height: 1280 },
    { id: "7", ext: "png", version: "2", width: 1122, height: 1402 },
    { id: "8", width: 1251, height: 1280 },
    { id: "9", width: 1280, height: 1147 },
    { id: "10", width: 1280, height: 1212 },
    { id: "11", width: 1021, height: 1280 },
    { id: "12", width: 1280, height: 1266 },
    { id: "13", ext: "png", version: "2", width: 1122, height: 1402 },
    { id: "14", width: 1201, height: 1280 }
  ];

  const viewer = document.querySelector("#image-viewer");
  const viewerImage = document.querySelector("#viewer-image");
  const viewerSource = document.querySelector("#viewer-source");
  const viewerCount = document.querySelector("#viewer-count");
  const galleryButtons = [...document.querySelectorAll(".gallery-item")];
  let activeIndex = 0;
  let touchStartX = 0;

  function renderViewer(index) {
    activeIndex = (index + catalog.length) % catalog.length;
    const item = catalog[activeIndex];
    const version = item.version ? `?v=${item.version}` : "";
    viewerSource.srcset = `assets/images/catalogo-webp/${item.id}.webp${version}`;
    viewerImage.src = `assets/images/catalogo/${item.id}.${item.ext || "jpeg"}${version}`;
    viewerImage.width = item.width;
    viewerImage.height = item.height;
    viewerImage.alt = "Fotografía del catálogo de Bourbon Café";
    viewerCount.textContent = `${activeIndex + 1} / ${catalog.length}`;
  }

  function openViewer(index) {
    renderViewer(index);
    viewer.showModal();
    document.body.style.overflow = "hidden";
  }

  function closeViewer() {
    viewer.close();
    document.body.style.overflow = "";
  }

  galleryButtons.forEach((button) => {
    button.addEventListener("click", () => openViewer(Number(button.dataset.index)));
  });
  document.querySelector(".viewer-close").addEventListener("click", closeViewer);
  document.querySelector(".viewer-prev").addEventListener("click", () => renderViewer(activeIndex - 1));
  document.querySelector(".viewer-next").addEventListener("click", () => renderViewer(activeIndex + 1));

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) closeViewer();
  });
  viewer.addEventListener("close", () => { document.body.style.overflow = ""; });
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") renderViewer(activeIndex - 1);
    if (event.key === "ArrowRight") renderViewer(activeIndex + 1);
  });
  viewer.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  viewer.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) < 55) return;
    renderViewer(distance > 0 ? activeIndex - 1 : activeIndex + 1);
  }, { passive: true });

  const whatsappDialog = document.querySelector("#whatsapp-dialog");
  document.querySelector("#open-whatsapp").addEventListener("click", () => whatsappDialog.showModal());
  document.querySelector(".dialog-close").addEventListener("click", () => whatsappDialog.close());
  whatsappDialog.addEventListener("click", (event) => {
    if (event.target === whatsappDialog) whatsappDialog.close();
  });

  const toast = document.querySelector("#copy-toast");
  let toastTimer;

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const successful = document.execCommand("copy");
    field.remove();
    if (!successful) throw new Error("No fue posible copiar la cuenta");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  document.querySelectorAll(".copy-account").forEach((button) => {
    button.addEventListener("click", async () => {
      const original = button.innerHTML;
      try {
        await copyText(button.dataset.account);
        button.textContent = "Cuenta copiada";
        button.classList.add("is-copied");
        showToast("Cuenta copiada");
        window.setTimeout(() => {
          button.innerHTML = original;
          button.classList.remove("is-copied");
        }, 2200);
      } catch {
        showToast("No se pudo copiar. Mantén presionado el número.");
      }
    });
  });
})();

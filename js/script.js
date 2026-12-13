// Menú móvil y formulario de solicitud de transporte
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// IMPORTANTE: coloca aquí el número oficial de WhatsApp de CLAM,
// con código de país y solo números. Ejemplo de formato Perú: 51XXXXXXXXX.
const WHATSAPP_CLAM = "51929631086";

const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  const dateInput = bookingForm.querySelector('input[name="fecha"]');
  if (dateInput) {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 10);
    dateInput.min = localDate;
  }

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);
    const message = [
      "Hola, S.T CLAM HUAYCHAO. Quisiera solicitar un servicio de transporte.",
      `Nombre: ${data.get("nombre")}`,
      `Teléfono: ${data.get("telefono")}`,
      `Servicio: ${data.get("servicio")}`,
      `Fecha: ${data.get("fecha")}`,
      `Origen: ${data.get("origen") || "Por coordinar"}`,
      `Destino: ${data.get("destino") || "Por coordinar"}`,
      `Mensaje: ${data.get("mensaje") || "Sin mensaje adicional"}`
    ].join("\n");

    const status = document.getElementById("formMessage");
    if (!WHATSAPP_CLAM) {
      if (status) status.textContent =
        "El formulario está validado. Para enviarlo, falta configurar el número oficial de WhatsApp en js/script.js (variable WHATSAPP_CLAM).";
      return;
    }
    const url = `https://wa.me/${WHATSAPP_CLAM}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    if (status) status.textContent = "Se abrió WhatsApp para que puedas revisar y enviar tu solicitud.";
  });
}

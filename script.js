// ---------- Menú mobile ----------
const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector("#sidebar");
const desktopQuery = window.matchMedia("(min-width: 75rem)");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  sidebar.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

// Cerrar con Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

// Si la pantalla pasa a escritorio, cerrar el menú
desktopQuery.addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

// ---------- Copiar contraseña del wifi ----------
const copyBtn = document.querySelector("#copy-btn");
const password = document.querySelector("#wifi-password");
const copyStatus = document.querySelector("#copy-status");

copyBtn.addEventListener("click", async () => {
  const text = password.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Alternativa para navegadores sin permiso de portapapeles
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
  copyBtn.textContent = "Copied";
  copyBtn.classList.add("is-copied");
  copyStatus.textContent = "Password copied to clipboard";

  setTimeout(() => {
    copyBtn.textContent = "Copy";
    copyBtn.classList.remove("is-copied");
    copyStatus.textContent = "";
  }, 2000);
});

// ---------- Imprimir recibo ----------
document.querySelector("#print-btn").addEventListener("click", () => {
  window.print();
});

// ---------- Agregar al calendario (archivo .ics) ----------
document.querySelector("#calendar-btn").addEventListener("click", () => {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Maison Soleil//Booking//EN",
    "BEGIN:VEVENT",
    "UID:MS-2026-0421-AH@maisonsoleil",
    "DTSTAMP:20260101T000000Z",
    "DTSTART:20260425T150000",
    "DTEND:20260429T110000",
    "SUMMARY:Stay at Maison Soleil · La Garrigue",
    "LOCATION:12 Rue des Oliviers\\, Cassis",
    "DESCRIPTION:Booking № MS-2026 0421-AH. Check in 15:00\\, check out 11:00.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "maison-soleil-stay.ics";
  link.click();
  URL.revokeObjectURL(link.href);
});

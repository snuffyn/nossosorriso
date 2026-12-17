const form = document.querySelector("#whatsapp-form");
const status = document.querySelector("#form-status");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const comparison = document.querySelector("#smile-comparison");
const whatsappNumber = "5562991075665";

if (comparison) {
  const range = comparison.querySelector(".compare-range");
  if (range) {
    const updateComparison = () => {
      const value = Math.min(100, Math.max(0, Number(range.value)));
      comparison.style.setProperty("--position", `${value}%`);
      range.setAttribute("aria-valuetext", `${value}% antes e ${100 - value}% depois`);
    };

    range.addEventListener("input", updateComparison);
    updateComparison();
  }
}

if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();
    const lines = [
      "Olá, Dra. Hailla! Gostaria de conversar sobre atendimento.",
      "",
      `Nome: ${name}`,
      `Meu WhatsApp: ${phone}`,
      `Assunto: ${service}`,
    ];

    if (message) lines.push(`Mensagem: ${message}`);

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    status.replaceChildren();
    status.append("Se o WhatsApp não abrir automaticamente, ");

    const fallbackLink = document.createElement("a");
    fallbackLink.href = whatsappUrl;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.textContent = "toque aqui para continuar";
    status.append(fallbackLink, ". Revise e envie sua mensagem pelo WhatsApp.");

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
    navigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());


document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".sanzz_menu_toggle");
  const nav = document.querySelector(".sanzz_nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("sanzz_show");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("sanzz_show");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });
  }

  document.querySelectorAll(".sanzz_faq_question").forEach(function (button) {
    button.addEventListener("click", function () {
      const item = button.closest(".sanzz_faq_item");
      const isOpen = item.classList.toggle("sanzz_open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });

  const contactForm = document.querySelector("#sanzz_contact_form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      // Nomor wa sanzz chicken
      const whatsappNumber = "6283842904905";
      const formData = new FormData(contactForm);
      const message = [
        "Halo Manajemen Sanzz Chicken, saya ingin bertanya mengenai kemitraan.",
        "",
        "Nama: " + formData.get("nama"),
        "Email: " + formData.get("email"),
        "Nomor WhatsApp: " + formData.get("telepon"),
        "Subjek: " + formData.get("subjek"),
        "Pesan: " + formData.get("pesan")
      ].join("\\n");

      const url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
      const status = document.querySelector("#sanzz_form_status");
      if (status) status.textContent = "Pesan disiapkan. Silakan lanjutkan pengiriman melalui WhatsApp.";
    });
  }

  const year = document.querySelectorAll(".sanzz_current_year");
  year.forEach(function (el) { el.textContent = new Date().getFullYear(); });
});

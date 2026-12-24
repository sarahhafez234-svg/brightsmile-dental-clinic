/* BrightSmile Dental Clinic — Sara Amr */
(function () {
  "use strict";

  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");

  // 1. Dark Mode (with safe localStorage fallback)
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("brightsmile_theme");
  } catch (_) {
    savedTheme = null;
  }

  if (savedTheme === "dark") {
    root.classList.add("dark");
  }

  const syncThemeLabel = () => {
    if (!toggleBtn) return;
    const isDark = root.classList.contains("dark");
    toggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    toggleBtn.setAttribute("aria-pressed", String(isDark));
  };

  if (toggleBtn) {
    syncThemeLabel();
    toggleBtn.addEventListener("click", () => {
      root.classList.toggle("dark");
      const nextTheme = root.classList.contains("dark") ? "dark" : "light";
      try {
        localStorage.setItem("brightsmile_theme", nextTheme);
      } catch (_) {
        // Ignore storage errors in restricted contexts
      }
      syncThemeLabel();
    });
  }

  // 2. Pre-fill doctor & service on appointment.html from URL query params
  const params = new URLSearchParams(window.location.search);
  const doctorSelect = document.getElementById("doctorSelect");
  const serviceSelect = document.getElementById("serviceSelect");

  const selectByParam = (selectEl, paramKey) => {
    if (!selectEl) return;
    const rawValue = params.get(paramKey);
    if (!rawValue) return;

    const normalized = rawValue.trim().toLowerCase();
    const matchedOption = Array.from(selectEl.options).find(
      (opt) => opt.value.trim().toLowerCase() === normalized
    );
    if (matchedOption) {
      selectEl.value = matchedOption.value;
    }
  };

  selectByParam(doctorSelect, "doctor");
  selectByParam(serviceSelect, "service");

  // 3. Appointment form validation & confirmation
  const appointmentForm = document.getElementById("appointmentForm");
  const appointmentStatus = document.getElementById("appointmentStatus");

  const setStatus = (el, message, type) => {
    if (!el) return;
    el.textContent = message;
    el.className = `status-msg ${type}`;
  };

  if (appointmentForm && appointmentStatus) {
    appointmentForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("patientName")?.value.trim() || "";
      const phone = document.getElementById("patientPhone")?.value.trim() || "";
      const date = document.getElementById("appointmentDate")?.value || "";
      const doctor = doctorSelect?.value || "Any Available Doctor";
      const service = serviceSelect?.value || "Checkup & Cleaning";

      if (!name || !phone || !date) {
        setStatus(
          appointmentStatus,
          "Please fill in your full name, phone number, and preferred date.",
          "error"
        );
        return;
      }

      setStatus(
        appointmentStatus,
        `Appointment request received for ${name} — ${service} with ${doctor} on ${date}.`,
        "success"
      );
      appointmentForm.reset();
      selectByParam(doctorSelect, "doctor");
      selectByParam(serviceSelect, "service");
    });
  }

  // 4. Contact form validation & confirmation
  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");

  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("contactName")?.value.trim() || "";
      const email = document.getElementById("contactEmail")?.value.trim() || "";
      const message = document.getElementById("contactMessage")?.value.trim() || "";
      const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !email || !message) {
        setStatus(contactStatus, "Please complete all fields before sending.", "error");
        return;
      }

      if (!emailLooksValid) {
        setStatus(contactStatus, "Please enter a valid email address.", "error");
        return;
      }

      setStatus(
        contactStatus,
        `Thank you, ${name}. Your message has been recorded.`,
        "success"
      );
      contactForm.reset();
    });
  }
})();

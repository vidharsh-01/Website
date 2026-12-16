/* Shared interactive behavior for SSVM pages. */
document.addEventListener("DOMContentLoaded", function () {
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector(".navigation");

  // Toggle the small-screen navigation and keep its accessible state in sync.
  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
        menuButton.focus();
      }
    });
  }

  // Keep the copyright year current without changing each page by hand.
  var year = document.querySelector("[data-current-year]");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Validate contact enquiries in the browser. No email service is connected.
  var contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    var notice = document.querySelector("#form-notice");
    var fields = [
      { input: document.querySelector("#name"), message: "Please enter at least 2 characters." },
      { input: document.querySelector("#email"), message: "Please enter a valid email address." },
      { input: document.querySelector("#subject"), message: "Please choose an enquiry topic." },
      { input: document.querySelector("#message"), message: "Please enter at least 10 characters." }
    ];

    function validateField(field) {
      var input = field.input;
      var error = document.querySelector("#" + input.id + "-error");
      var isValid = input.checkValidity();

      if (input.type === "text" || input.tagName === "TEXTAREA") {
        isValid = isValid && input.value.trim().length >= Number(input.getAttribute("minlength"));
      }

      input.setAttribute("aria-invalid", String(!isValid));
      error.textContent = isValid ? "" : field.message;
      return isValid;
    }

    fields.forEach(function (field) {
      field.input.addEventListener("input", function () {
        if (field.input.hasAttribute("aria-invalid")) {
          validateField(field);
        }
        notice.textContent = "";
      });
      field.input.addEventListener("change", function () {
        if (field.input.hasAttribute("aria-invalid")) {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var formIsValid = fields.map(validateField).every(Boolean);
      var firstInvalidField = contactForm.querySelector('[aria-invalid="true"]');

      if (!formIsValid) {
        notice.textContent = "Please review the highlighted fields.";
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      notice.textContent = "Your details are valid. This website is not connected to an email service, so your enquiry has not been sent.";
    });
  }
});

// Disabled: no verified PDF encryption/decryption implementation is available.
(function () { "use strict";
  const message = "PDF password protection is unavailable. No files are processed.";
  const panel = document.querySelector("main") || document.body;
  const notice = document.createElement("p");
  notice.setAttribute("role", "alert"); notice.textContent = message; panel.prepend(notice);
  document.querySelectorAll("input[type=file],button[id*=\"protect\"],button[id*=\"unlock\"],button[id*=\"download\"]").forEach(el => { el.disabled = true; });
})();

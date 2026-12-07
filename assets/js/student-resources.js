(function () {
  "use strict";

  const config = window.STUDENT_RESOURCE_DATA;
  const root = document.querySelector(".student-resources");
  if (!config || !root) return;

  const departmentId = root.dataset.department;
  const department = config.departments[departmentId];
  if (!department) return;

  const programmeSelect = root.querySelector("#sr-programme");
  const yearSelect = root.querySelector("#sr-year");
  const searchInput = root.querySelector("#sr-search");
  const subjectsNode = root.querySelector("#sr-subjects");
  const bundleNode = root.querySelector("#sr-bundle");
  const contextNode = root.querySelector("#sr-context");
  const modal = root.querySelector("#sr-modal");
  const modalContent = root.querySelector("#sr-modal-content");
  const modalDialog = root.querySelector(".sr-modal-dialog");
  const tabs = Array.from(root.querySelectorAll("[data-resource-type]"));

  let selectedType = "important";
  let lastFocus = null;

  const typeLabel = type => type === "pyq" ? "Previous-year questions" : "Important PDFs";
  const folderName = type => type === "pyq" ? "pyq" : "important-pdfs";
  const slug = value => String(value).toLowerCase()
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const currentProgram = () => department.programs.find(item => item.id === programmeSelect.value) || department.programs[0];
  const currentYear = () => Number(yearSelect.value || 1);
  const currentSubjects = () => currentProgram().subjects || department.subjects;
  const resourceKey = (program, year, type, subject) => `${departmentId}|${program.id}|${year}|${type}|${slug(subject)}`;
  const bundleKey = (program, year, type) => `${departmentId}|${program.id}|${year}|${type}`;
  const fileRoot = (program, year, type) => `assets/pdfs/${departmentId}/${program.id}/year-${year}/${folderName(type)}`;
  const subjectFile = (program, year, type, subject) => `${fileRoot(program, year, type)}/${slug(subject)}.pdf`;
  const bundleFile = (program, year, type) => `${fileRoot(program, year, type)}/all-subjects.zip`;

  function fillProgrammes() {
    programmeSelect.innerHTML = department.programs.map(item => `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)}</option>`).join("");
    fillYears();
  }

  function fillYears() {
    const program = currentProgram();
    yearSelect.innerHTML = program.years.map(year => `<option value="${year}">Year ${year}</option>`).join("");
    render();
  }

  function render() {
    const program = currentProgram();
    const year = currentYear();
    const type = selectedType;
    const otherType = type === "pyq" ? "important" : "pyq";
    const otherLabel = typeLabel(otherType);
    const search = searchInput.value.trim().toLowerCase();
    const visibleSubjects = currentSubjects().filter(subject => subject.toLowerCase().includes(search));

    contextNode.textContent = `${program.name} · Year ${year} · ${typeLabel(type)}`;
    tabs.forEach(tab => {
      const active = tab.dataset.resourceType === type;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const estimatedSaving = "Around 50% off compared with buying a typical 9–11-subject set individually";
    bundleNode.innerHTML = `
      <div>
        <div class="sr-kicker">Complete year bundle</div>
        <h3>All subjects · ${escapeHTML(typeLabel(type))}</h3>
        <p>One bundle for ${escapeHTML(program.name)}, Year ${year}. Includes all subject files in this category.</p>
        <div class="sr-price-line"><span class="sr-price">₹100</span><span class="sr-saving">${estimatedSaving}</span></div>
      </div>
      <div class="sr-bundle-action">
        <button class="sr-button" type="button" data-open-bundle>Get the ₹100 bundle</button>
      </div>
      <div class="sr-related" style="grid-column:1/-1">Also available for the same course and year: <button type="button" data-switch-type="${otherType}">Complete ${escapeHTML(otherLabel)} set</button></div>`;

    if (!visibleSubjects.length) {
      subjectsNode.innerHTML = `<div class="sr-empty">No subjects match “${escapeHTML(search)}”. Try another search.</div>`;
      return;
    }

    subjectsNode.innerHTML = visibleSubjects.map(subject => {
      const key = resourceKey(program, year, type, subject);
      return `
        <article class="sr-subject-card" data-subject-card="${escapeHTML(slug(subject))}">
          <div class="sr-subject-top"><h3>${escapeHTML(subject)}</h3><span class="sr-unit-price">₹20 / PDF</span></div>
          <div class="sr-resource-label">${escapeHTML(typeLabel(type))}</div>
          <div class="sr-unlock-row">
            <input class="sr-password" type="password" autocomplete="off" aria-label="Password for ${escapeHTML(subject)} ${escapeHTML(typeLabel(type))}" placeholder="Enter password" data-password-subject="${escapeHTML(slug(subject))}">
            <button class="sr-button small" type="button" data-unlock-subject="${escapeHTML(slug(subject))}">Unlock PDF</button>
          </div>
          <div class="sr-card-actions"><button class="sr-button secondary small" type="button" data-get-password="${escapeHTML(slug(subject))}">Get password · ₹20</button></div>
          <p class="sr-feedback" data-feedback-subject="${escapeHTML(slug(subject))}" aria-live="polite"></p>
          <div class="sr-related">Also available: <button type="button" data-switch-type="${otherType}" data-focus-subject="${escapeHTML(slug(subject))}">${escapeHTML(otherLabel)} for ${escapeHTML(subject)}</button></div>
        </article>`;
    }).join("");
  }

  function setFeedback(subjectSlug, message, success) {
    const feedback = root.querySelector(`[data-feedback-subject="${CSS.escape(subjectSlug)}"]`);
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.toggle("success", Boolean(success));
  }

  function openModal(html) {
    lastFocus = document.activeElement;
    modalContent.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalDialog.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modalContent.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function whatsappLink(message) {
    return `https://wa.me/${encodeURIComponent(config.whatsappNumber)}?text=${encodeURIComponent(message)}`;
  }

  function qrMarkup(src, label) {
    return `<div class="sr-qr-wrap"><img src="${escapeHTML(src)}" alt="${escapeHTML(label)}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span class="sr-qr-missing">QR image not found. Check the image path in assets/js/student-resources-data.js.</span></div>`;
  }

  function openIndividualPayment(subject) {
    const program = currentProgram();
    const year = currentYear();
    const message = `Hello, I want the password for this ₹20 study resource: ${department.name} | ${program.name} | Year ${year} | ${subject} | ${typeLabel(selectedType)}. I have paid and am attaching the payment receipt screenshot. Please share the password.`;
    openModal(`
      <div class="sr-kicker">Individual resource</div>
      <h3 id="sr-modal-title">Get password · ₹20</h3>
      <p><b>${escapeHTML(subject)}</b><br>${escapeHTML(program.name)} · Year ${year} · ${escapeHTML(typeLabel(selectedType))}</p>
      ${qrMarkup(config.individualQr, "₹20 payment QR code")}
      <div class="sr-upi"><span>Payment number: <b>${escapeHTML(config.paymentNumber)}</b></span><button class="sr-button secondary small" type="button" data-copy-upi>Copy</button></div>
      <div class="sr-modal-actions"><a class="sr-button" href="${whatsappLink(message)}" target="_blank" rel="noopener">Send receipt &amp; request password on WhatsApp</a></div>
      <p class="sr-manual-note">After WhatsApp opens, attach your payment screenshot manually. It cannot be attached automatically by the link.</p>`);
  }

  function openBundlePayment() {
    const program = currentProgram();
    const year = currentYear();
    const type = selectedType;
    const message = `Hello, I want the password for the ₹100 complete bundle: ${department.name} | ${program.name} | Year ${year} | All subjects | ${typeLabel(type)}. I have paid and am attaching the payment receipt screenshot. Please share the bundle password.`;
    openModal(`
      <div class="sr-kicker">Complete year bundle</div>
      <h3 id="sr-modal-title">All subjects for ₹100</h3>
      <p><b>${escapeHTML(program.name)}</b> · Year ${year}<br>${escapeHTML(typeLabel(type))} · All subjects in this resource category</p>
      <div class="sr-price-line"><span class="sr-price">₹100</span><span class="sr-saving">Around 50% off*</span></div>
      ${qrMarkup(config.bundleQr, "₹100 complete bundle payment QR code")}
      <div class="sr-modal-actions"><a class="sr-button" href="${whatsappLink(message)}" target="_blank" rel="noopener">Get bundle password on WhatsApp</a></div>
      <p class="sr-manual-note">Pay using this QR, then attach your payment receipt screenshot in WhatsApp. The message is pre-filled with your selected programme, year and bundle type.</p>
      <p class="sr-manual-note">*Approximate saving compared with buying a typical 9–11-subject set at ₹20 per subject.</p>`);
  }

  function unlockSubject(subjectSlug) {
    const program = currentProgram();
    const year = currentYear();
    const subject = currentSubjects().find(item => slug(item) === subjectSlug);
    const key = resourceKey(program, year, selectedType, subject);
    const typed = root.querySelector(`[data-password-subject="${CSS.escape(subjectSlug)}"]`).value;
    const expected = config.individualPasswords[key];
    if (!expected) {
      setFeedback(subjectSlug, "Password not configured yet. Add it in student-resources-data.js.", false);
      return;
    }
    if (typed !== expected) {
      setFeedback(subjectSlug, "That password does not match. Check it and try again.", false);
      return;
    }
    const link = subjectFile(program, year, selectedType, subject);
    setFeedback(subjectSlug, "Password accepted. Opening your PDF…", true);
    window.open(link, "_blank", "noopener");
  }

  function unlockBundle() {
    const program = currentProgram();
    const year = currentYear();
    const key = bundleKey(program, year, selectedType);
    const input = root.querySelector("#sr-bundle-password");
    const feedback = root.querySelector("#sr-bundle-feedback");
    const expected = config.bundlePasswords[key];
    if (!expected) {
      feedback.textContent = "Bundle password not configured yet. Add it in student-resources-data.js.";
      return;
    }
    if (input.value !== expected) {
      feedback.textContent = "That password does not match. Please try again.";
      return;
    }
    feedback.textContent = "Password accepted. Opening the complete bundle…";
    const link = document.createElement("a");
    link.href = bundleFile(program, year, selectedType);
    link.download = "";
    link.click();
  }

  root.addEventListener("click", event => {
    const tab = event.target.closest("[data-resource-type]");
    if (tab) {
      selectedType = tab.dataset.resourceType;
      render();
      return;
    }
    const switchButton = event.target.closest("[data-switch-type]");
    if (switchButton) {
      const subjectSlug = switchButton.dataset.focusSubject;
      selectedType = switchButton.dataset.switchType;
      render();
      if (subjectSlug) {
        const card = root.querySelector(`[data-subject-card="${CSS.escape(subjectSlug)}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    if (event.target.closest("[data-open-bundle]")) {
      openBundlePayment();
      return;
    }
    const getPassword = event.target.closest("[data-get-password]");
    if (getPassword) {
      const subject = currentSubjects().find(item => slug(item) === getPassword.dataset.getPassword);
      if (subject) openIndividualPayment(subject);
      return;
    }
    const unlock = event.target.closest("[data-unlock-subject]");
    if (unlock) {
      unlockSubject(unlock.dataset.unlockSubject);
      return;
    }
    if (event.target.closest("[data-unlock-bundle]")) {
      unlockBundle();
      return;
    }
    if (event.target.closest("[data-sr-close]")) {
      closeModal();
      return;
    }
    if (event.target.closest("[data-copy-upi]")) {
      const button = event.target.closest("[data-copy-upi]");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(config.paymentNumber).then(() => {
          button.textContent = "Copied";
        }).catch(() => {
          button.textContent = config.paymentNumber;
        });
      } else {
        button.textContent = config.paymentNumber;
      }
    }
  });

  // Bundle password is shown inside the bundle area after the QR dialog is opened.
  // This is a separate, simple gate once the password has been received via WhatsApp.
  root.addEventListener("keydown", event => {
    if (event.key === "Enter" && event.target.matches(".sr-password")) {
      const card = event.target.closest("[data-subject-card]");
      const button = card && card.querySelector("[data-unlock-subject]");
      if (button) button.click();
    }
  });

  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  // Add the password-entry field for the complete set below the bundle payment CTA.
  function addBundleUnlock() {
    const holder = bundleNode.querySelector(".sr-bundle-action");
    if (!holder || holder.querySelector("#sr-bundle-password")) return;
    holder.insertAdjacentHTML("beforeend", `
      <div class="sr-bundle-unlock">
        <input id="sr-bundle-password" class="sr-password" type="password" autocomplete="off" placeholder="Enter bundle password" aria-label="Enter bundle password">
        <button class="sr-button secondary small" type="button" data-unlock-bundle>Unlock full set</button>
        <p class="sr-feedback" id="sr-bundle-feedback" aria-live="polite"></p>
      </div>`);
  }

  const originalRender = render;
  render = function () {
    originalRender();
    addBundleUnlock();
  };

  programmeSelect.addEventListener("change", fillYears);
  yearSelect.addEventListener("change", render);
  searchInput.addEventListener("input", render);

  fillProgrammes();
})();

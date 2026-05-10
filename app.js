const patients = {
  jen: {
    initials: "JM",
    name: "Jen Morgan",
    risk: "High coordination load",
    riskClass: "chip-coral",
    context:
      "34 y/o with T2DM, breast cancer post-lumpectomy, POTS, chronic anemia, elevated liver enzymes, and urgent specialist referrals.",
    metrics: ["8", "3", "2d"],
    actions: [
      {
        level: "urgent",
        title: "Book both specialist visits and ask what to do first",
        detail: "Your doctor mentioned a blood specialist and a stomach/liver specialist. Ask if both should be scheduled now and which one is most urgent.",
      },
      {
        level: "soon",
        title: "Get repeat blood work at an in-network lab",
        detail: "Your low iron and liver blood tests need another look. Voithos360 found the lab option that should cost less with your insurance.",
      },
      {
        level: "normal",
        title: "Prepare a second-opinion summary",
        detail: "If you want another doctor to review your treatment plan, Voithos360 can make a simple summary of your records and questions.",
      },
      {
        level: "normal",
        title: "Share the visit plan with your caregiver",
        detail: "Send Maya a short update with what happened, what needs to be scheduled, and what symptoms to watch for.",
      },
    ],
    timeline: [
      {
        type: "clinical",
        title: "Your iron level needs attention",
        detail: "Voithos360 noticed your low iron and added the blood specialist visit to your plan.",
      },
      {
        type: "clinical",
        title: "Your liver blood tests need a follow-up",
        detail: "Voithos360 recommends asking whether to book the stomach/liver specialist while you also schedule the blood specialist.",
      },
      {
        type: "financial",
        title: "Lower-cost specialist options found",
        detail: "Voithos360 found three blood specialists who appear to be in network and nearby.",
      },
      {
        type: "clinical",
        title: "Questions are ready for your visit",
        detail: "Voithos360 prepared simple questions about repeat blood work, what is urgent, and what to do first.",
      },
    ],
    sources: [
      ["MyChart oncology", 92],
      ["Primary care portal", 87],
      ["Lab partner", 76],
      ["Insurance portal", 64],
    ],
    providers: [
      {
        name: "Dr. Elena Ramirez",
        role: "Primary care",
        organization: "Northside Primary Care",
        phone: "(404) 555-0188",
        source: "EHR",
      },
      {
        name: "Dr. Priya Shah",
        role: "Oncology",
        organization: "MyChart Oncology",
        phone: "(404) 555-0136",
        source: "EHR",
      },
      {
        name: "Hematology referral pending",
        role: "Blood specialist",
        organization: "In-network referral queue",
        phone: "",
        source: "EHR",
      },
      {
        name: "GI referral pending",
        role: "Stomach/liver specialist",
        organization: "In-network referral queue",
        phone: "",
        source: "EHR",
      },
    ],
    gaps: [
      "Referral urgency not documented for hematology.",
      "Recent scan report is referenced but not attached.",
      "Insurance deductible balance conflicts across two portal pages.",
    ],
    questions: [
      "Should I see the blood specialist and stomach/liver specialist around the same time?",
      "Which blood tests do I need to repeat before those appointments?",
      "What warning signs mean I should call right away or go to urgent care?",
      "Could my low iron or liver tests change what I should do about my diabetes medicine?",
    ],
    transcript: [
      ["Provider", "Your iron is very low and your liver blood tests are higher than expected. I want to understand those first before we change your diabetes medicine."],
      [
        "Voithos360",
        "You may want to ask: should I book both specialist visits now, and which repeat blood tests should I get before I go?",
      ],
    ],
    caregivers: [
      ["MF", "Maya received the oncology and PCP summary.", "12 min ago"],
      ["FF", "Felice reviewed the in-network specialist shortlist.", "1 hr ago"],
      ["VM", "Voithos360 prepared a family update after the PCP visit.", "Yesterday"],
    ],
  },
  robert: {
    initials: "RC",
    name: "Robert Cruz",
    risk: "Preventive care restart",
    riskClass: "chip-live",
    context:
      "52 y/o returning to primary care after three years; needs preventive screening reminders, plain-language visit support, and benefits guidance.",
    metrics: ["5", "2", "5d"],
    actions: [
      {
        level: "soon",
        title: "Bring up routine screenings at your visit",
        detail: "Ask which screenings and basic blood tests are due this year, including colon screening, cholesterol, diabetes, and blood pressure checks.",
      },
      {
        level: "normal",
        title: "Gather your older health records",
        detail: "Voithos360 can pull in older portal information so your doctor has a clearer starting point.",
      },
      {
        level: "normal",
        title: "Check what the visit and labs may cost",
        detail: "Review your copay, deductible, and preferred lab options before the appointment so there are fewer surprises.",
      },
    ],
    timeline: [
      {
        type: "clinical",
        title: "Your primary care visit is scheduled",
        detail: "Voithos360 made a simple plan so you know what to ask at your first visit back.",
      },
      {
        type: "financial",
        title: "Your visit cost details are ready",
        detail: "Voithos360 checked your primary care copay and what preventive care may be covered.",
      },
      {
        type: "clinical",
        title: "Routine screening reminders were added",
        detail: "Voithos360 added age-based screenings to your visit checklist so they do not get missed.",
      },
    ],
    sources: [
      ["Primary care portal", 68],
      ["Insurance portal", 82],
      ["Preferred lab partner", 55],
    ],
    providers: [
      {
        name: "Dr. Marcus Lee",
        role: "Primary care",
        organization: "Cedar Family Medicine",
        phone: "(212) 555-0144",
        source: "EHR",
      },
      {
        name: "Preferred lab partner",
        role: "Lab",
        organization: "Quest Diagnostics",
        phone: "(800) 555-0199",
        source: "EHR",
      },
    ],
    gaps: [
      "No lab history found within the past 24 months.",
      "Medication list needs patient confirmation.",
    ],
    questions: [
      "Which routine screenings am I due for this year?",
      "Can we order basic blood work today so we have a starting point?",
      "What should I keep an eye on before my next visit?",
    ],
    transcript: [
      ["Provider", "Since it has been a few years, let’s restart with basic blood work and make sure your routine screenings are up to date."],
      [
        "Voithos360",
        "You may want to ask: which screenings are due for my age, and can today’s visit include the lab orders I need?",
      ],
    ],
    caregivers: [
      ["RC", "Robert reviewed his pre-visit checklist.", "10 min ago"],
      ["VM", "Voithos360 confirmed preventive care benefits.", "2 hrs ago"],
    ],
  },
  kelso: {
    initials: "RK",
    name: "Robert Kelso",
    risk: "Chronic disease + opioid monitoring",
    riskClass: "chip-coral",
    context:
      "74 y/o male with chronic back pain on PRN oxycodone, Type 2 diabetes, hyperlipidemia on atorvastatin, BMI >33, colon cancer screening gap, and GLP-1 prior authorization needs.",
    metrics: ["9", "5", "7d"],
    actions: [
      {
        level: "urgent",
        title: "Get liver blood tests for cholesterol refill",
        detail: "Your cholesterol medicine refill may need updated liver blood tests first. Voithos360 can help send the reminder and ask your doctor to order them.",
      },
      {
        level: "urgent",
        title: "Ask what is needed for your pain medicine refill",
        detail: "Because this medicine has extra safety rules, ask whether you need an office visit, a urine test, or a new pain review before it can be refilled.",
      },
      {
        level: "soon",
        title: "Start the pain management referral",
        detail: "Voithos360 can help track the referral so you know when it is approved and who to call for scheduling.",
      },
      {
        level: "soon",
        title: "Help insurance approve the new diabetes/weight medicine",
        detail: "Insurance may ask for proof of your diabetes, weight history, recent A1C, and past treatments. Voithos360 can help organize that information.",
      },
      {
        level: "normal",
        title: "Schedule overdue routine care",
        detail: "Before you leave the visit, ask for help scheduling your colonoscopy and checking which vaccines or screenings are due.",
      },
    ],
    timeline: [
      {
        type: "clinical",
        title: "Back pain follow-up is on the plan",
        detail: "Voithos360 noted your ongoing back pain and the need to follow up on pain management.",
      },
      {
        type: "clinical",
        title: "Pain medicine refill may need extra steps",
        detail: "Voithos360 found that your pain medicine refill may require a safety review or urine test first.",
      },
      {
        type: "clinical",
        title: "Diabetes blood work needs follow-up",
        detail: "Voithos360 added A1C testing to your plan so your diabetes treatment can be reviewed.",
      },
      {
        type: "financial",
        title: "Insurance may need more information",
        detail: "Voithos360 can help gather diabetes, weight, A1C, and past treatment details for the new medicine request.",
      },
      {
        type: "clinical",
        title: "Routine care items are still open",
        detail: "Voithos360 added your colonoscopy, prostate screening, flu shot, and pneumonia shot to the follow-up list.",
      },
    ],
    sources: [
      ["7 Hills Department note", 91],
      ["Medication reconciliation", 84],
      ["Lab monitoring panel", 72],
      ["Referral authorization queue", 58],
      ["Insurance PA portal", 46],
    ],
    providers: [
      {
        name: "7 Hills Primary Care",
        role: "Primary care",
        organization: "7 Hills Medical Group",
        phone: "(513) 555-0161",
        source: "EHR",
      },
      {
        name: "Pain management referral pending",
        role: "Pain management",
        organization: "Referral authorization queue",
        phone: "",
        source: "EHR",
      },
      {
        name: "Preferred lab partner",
        role: "Lab",
        organization: "Lab monitoring partner",
        phone: "(800) 555-0120",
        source: "EHR",
      },
    ],
    gaps: [
      "Recent liver function tests are missing for atorvastatin refill safety.",
      "Current urine drug screen is needed before oxycodone refill can proceed.",
      "Pain management referral authorization has not been completed.",
      "Colonoscopy has not been scheduled.",
      "GLP-1 prior authorization needs supporting notes and labs attached.",
    ],
    questions: [
      "Can we order the liver blood tests today so my cholesterol medicine refill can move forward?",
      "What do I need to do before my pain medicine can be refilled safely?",
      "Should we send referrals for pain management, physical therapy, and weight support at the same time?",
      "What information does insurance need before it will approve the new diabetes/weight medicine?",
      "Can the front desk help schedule my colonoscopy before I leave today?",
    ],
    transcript: [
      [
        "Provider",
        "Robert, today we need to talk about your back pain, medication refills, diabetes follow-up, and a few routine screenings you are due for.",
      ],
      [
        "Voithos360",
        "You may want to ask: what steps are needed for my cholesterol refill, what is required for my pain medicine refill, and what does insurance need for the new diabetes/weight medicine?",
      ],
    ],
    caregivers: [
      ["LD", "Provider refill queue notified that atorvastatin is missing recent LFTs.", "Just now"],
      ["RK", "Robert received lab work reminder for medication renewal.", "18 min ago"],
      ["VM", "Voithos360 assembled GLP-1 PA documentation checklist.", "1 hr ago"],
    ],
  },
};

const estimates = {
  hematology: { in: "$90-$160", out: "$420-$680" },
  gi: { in: "$120-$210", out: "$540-$820" },
  labs: { in: "$35-$85", out: "$180-$340" },
};

let currentPatient = "jen";
let currentFilter = "all";
let listening = false;
let suggestedQuestionIndex = 0;
let authMode = "login";
let pendingAuthEmail = "";
let pendingSignupPassword = "";
let pendingConsent = null;
let currentAccountEmail = "";
const completedActionsByPatient = {};
const advocacyRequestsByPatient = {};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const storageKey = "voithos360-demo-users";

function getDemoUsers() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

function saveDemoUsers(users) {
  localStorage.setItem(storageKey, JSON.stringify(users));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function passwordChecks(password) {
  return {
    length: password.length >= 8,
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}

function isValidPassword(password) {
  return Object.values(passwordChecks(password)).every(Boolean);
}

function getAccountProfile(email) {
  if (!email) {
    return null;
  }

  return getDemoUsers()[email] || null;
}

function initialsFromName(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function namePartsFromFullName(name) {
  const parts = name.trim().split(/\s+/);

  return {
    firstName: parts[0] || "",
    lastName: parts.slice(1).join(" "),
  };
}

function setAuthMode(mode) {
  authMode = mode;
  $("[data-auth-mode='login']").classList.toggle("is-active", mode === "login");
  $("[data-auth-mode='signup']").classList.toggle("is-active", mode === "signup");
  $("#auth-title").textContent = mode === "login" ? "Log in" : "Create account";
  $("#auth-copy").textContent =
    mode === "login"
      ? "Enter your email and password to continue."
      : "Create your account with an email and a strong password.";
  $("#auth-submit").textContent = mode === "login" ? "Log in" : "Create account";
  $("#auth-password").autocomplete = mode === "login" ? "current-password" : "new-password";
  $("#auth-error").textContent = "";
}

function updatePasswordRules() {
  const checks = passwordChecks($("#auth-password").value);
  Object.entries(checks).forEach(([rule, valid]) => {
    $(`[data-rule='${rule}']`).classList.toggle("is-valid", valid);
  });
}

function showConsent(email) {
  pendingAuthEmail = email;
  $("#auth-shell").classList.add("is-auth-hidden");
  $("#app-shell").classList.add("is-auth-hidden");
  $("#intake-shell").classList.add("is-auth-hidden");
  $("#consent-shell").classList.remove("is-auth-hidden");
  $("#data-consent").checked = false;
  $("#hipaa-consent").checked = false;
  $("#consent-error").textContent = "";
  updateConsentButton();
}

function showApp(email) {
  currentAccountEmail = email;
  $("#auth-shell").classList.add("is-auth-hidden");
  $("#consent-shell").classList.add("is-auth-hidden");
  $("#intake-shell").classList.add("is-auth-hidden");
  $("#app-shell").classList.remove("is-auth-hidden");
  renderCaregivers(patients[currentPatient]);
}

function getCurrentAccount() {
  return getAccountProfile(currentAccountEmail);
}

function escapeAttribute(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function getDefaultProviders() {
  const account = getCurrentAccount();
  const intakeProvider = account?.intake?.providerName
    ? [
        {
          name: account.intake.providerName,
          role: "Primary provider from intake",
          organization: "",
          phone: "",
          source: "Patient",
        },
      ]
    : [];

  return [...(patients[currentPatient].providers || []), ...intakeProvider];
}

function getSettingsProviders() {
  const account = getCurrentAccount();
  const savedProviders = account?.intake?.providers;

  return savedProviders?.length ? savedProviders : getDefaultProviders();
}

function renderSettingsProviders(providers = getSettingsProviders()) {
  $("#settings-provider-list").innerHTML = providers
    .map(
      (provider, index) => `
        <article class="provider-row" data-provider-index="${index}">
          <label>
            <small>Provider name</small>
            <input class="settings-provider-name" type="text" value="${escapeAttribute(provider.name)}" placeholder="Provider name" />
          </label>
          <label>
            <small>Role or specialty</small>
            <input class="settings-provider-role" type="text" value="${escapeAttribute(provider.role)}" placeholder="Primary care, cardiology, lab" />
          </label>
          <label>
            <small>Organization</small>
            <input class="settings-provider-organization" type="text" value="${escapeAttribute(provider.organization)}" placeholder="Clinic, health system, or lab" />
          </label>
          <label>
            <small>Phone</small>
            <input class="settings-provider-phone" type="tel" value="${escapeAttribute(provider.phone)}" placeholder="Phone if available" />
          </label>
          <label>
            <small>Source</small>
            <input class="settings-provider-source" type="text" value="${escapeAttribute(provider.source || "Patient")}" placeholder="EHR or Patient" />
          </label>
        </article>
      `,
    )
    .join("");
}

function getProviderSettingsFromForm() {
  return $$(".provider-row")
    .map((row) => ({
      name: row.querySelector(".settings-provider-name").value.trim(),
      role: row.querySelector(".settings-provider-role").value.trim(),
      organization: row.querySelector(".settings-provider-organization").value.trim(),
      phone: row.querySelector(".settings-provider-phone").value.trim(),
      source: row.querySelector(".settings-provider-source").value.trim() || "Patient",
    }))
    .filter((provider) => provider.name);
}

function addProviderRow() {
  const providers = getProviderSettingsFromForm();
  providers.push({ name: "", role: "", organization: "", phone: "", source: "Patient" });
  renderSettingsProviders(providers);
  const inputs = $$(".settings-provider-name");
  inputs[inputs.length - 1]?.focus();
}

function openSettings() {
  const account = getCurrentAccount();
  const intake = account?.intake || {};
  const patientName = namePartsFromFullName(patients[currentPatient].name);

  $("#settings-first-name").value = patientName.firstName;
  $("#settings-last-name").value = patientName.lastName;
  $("#settings-dob").value = intake.dob || "";
  $("#settings-zip").value = intake.zipCode || "";
  $("#settings-email").value = intake.email || currentAccountEmail;
  $("#settings-caregiver").value = intake.caregiverName || "";
  renderSettingsProviders();
  $("#settings-insurance-card").value = "";
  $("#settings-insurance-label").textContent = intake.insuranceCard?.fileName
    ? `Current: ${intake.insuranceCard.fileName}`
    : "No new insurance card selected";
  $("#settings-error").textContent = "";
  $("#settings-success").textContent = "";
  $("#settings-panel").classList.remove("is-auth-hidden");
}

function closeSettings() {
  $("#settings-panel").classList.add("is-auth-hidden");
}

function showAuth() {
  pendingAuthEmail = "";
  pendingSignupPassword = "";
  pendingConsent = null;
  currentAccountEmail = "";
  $("#app-shell").classList.add("is-auth-hidden");
  $("#consent-shell").classList.add("is-auth-hidden");
  $("#intake-shell").classList.add("is-auth-hidden");
  $("#auth-shell").classList.remove("is-auth-hidden");
  setAuthMode("login");
  $("#auth-password").value = "";
  updatePasswordRules();
}

function showIntake(email) {
  $("#auth-shell").classList.add("is-auth-hidden");
  $("#consent-shell").classList.add("is-auth-hidden");
  $("#app-shell").classList.add("is-auth-hidden");
  $("#intake-shell").classList.remove("is-auth-hidden");
  $("#intake-form").reset();
  $("#intake-email").value = email;
  $("#intake-error").textContent = "";
  $("#insurance-upload-label").textContent = "Tap to add insurance card photo";
}

function continueAfterConsent() {
  if (!$("#data-consent").checked || !$("#hipaa-consent").checked) {
    $("#consent-error").textContent = "Please agree to both consent items before continuing.";
    return;
  }

  const consentedEmail = pendingAuthEmail || $("#auth-email").value.trim().toLowerCase();
  const consentTimestamp = new Date().toISOString();

  pendingConsent = {
    dataRightsAccepted: true,
    hipaaAuthorizationAccepted: true,
    acceptedAt: consentTimestamp,
    dataRightsVersion: "prototype-data-rights-v1",
    hipaaAuthorizationVersion: "prototype-hipaa-v1",
  };

  showIntake(consentedEmail);
}

function handleIntakeSubmit(event) {
  event.preventDefault();
  const firstName = $("#intake-first-name").value.trim();
  const lastName = $("#intake-last-name").value.trim();
  const dob = $("#intake-dob").value;
  const zipCode = $("#intake-zip").value.trim();
  const email = $("#intake-email").value.trim().toLowerCase();
  const caregiverName = $("#intake-caregiver").value.trim();
  const providerName = $("#intake-provider").value.trim();
  const insuranceCard = $("#intake-insurance-card").files[0];
  const accountEmail = pendingAuthEmail || email;

  if (!firstName || !lastName || !dob || !zipCode || !email) {
    $("#intake-error").textContent = "Please complete all required fields.";
    return;
  }

  if (!/^\d{5}$/.test(zipCode)) {
    $("#intake-error").textContent = "Enter a 5-digit ZIP code.";
    return;
  }

  if (!isValidEmail(email)) {
    $("#intake-error").textContent = "Enter a valid email address.";
    return;
  }

  const users = getDemoUsers();
  users[accountEmail] = {
    password: pendingSignupPassword,
    onboardingCompleted: true,
    consent: pendingConsent,
    intake: {
      firstName,
      lastName,
      dob,
      zipCode,
      email,
      caregiverName: caregiverName || null,
      providerName: providerName || null,
      insuranceCard: insuranceCard
        ? {
            fileName: insuranceCard.name,
            fileType: insuranceCard.type,
            fileSize: insuranceCard.size,
            uploadedAt: new Date().toISOString(),
          }
        : null,
      completedAt: new Date().toISOString(),
    },
  };
  saveDemoUsers(users);
  pendingSignupPassword = "";
  pendingConsent = null;

  showApp(accountEmail);
}

function handleSettingsSubmit(event) {
  event.preventDefault();
  const users = getDemoUsers();
  const account = users[currentAccountEmail];

  if (!account) {
    $("#settings-error").textContent = "No signed-in account was found.";
    return;
  }

  const firstName = $("#settings-first-name").value.trim();
  const lastName = $("#settings-last-name").value.trim();
  const dob = $("#settings-dob").value;
  const zipCode = $("#settings-zip").value.trim();
  const email = $("#settings-email").value.trim().toLowerCase();
  const caregiverName = $("#settings-caregiver").value.trim();
  const providers = getProviderSettingsFromForm();
  const insuranceCard = $("#settings-insurance-card").files[0];

  if (!firstName || !lastName || !dob || !zipCode || !email) {
    $("#settings-error").textContent = "Please complete all required fields.";
    $("#settings-success").textContent = "";
    return;
  }

  if (!/^\d{5}$/.test(zipCode)) {
    $("#settings-error").textContent = "Enter a 5-digit ZIP code.";
    $("#settings-success").textContent = "";
    return;
  }

  if (!isValidEmail(email)) {
    $("#settings-error").textContent = "Enter a valid email address.";
    $("#settings-success").textContent = "";
    return;
  }

  account.intake = {
    ...(account.intake || {}),
    firstName,
    lastName,
    dob,
    zipCode,
    email,
    caregiverName: caregiverName || null,
    providerName: providers[0]?.name || null,
    providers,
    insuranceCard: insuranceCard
      ? {
          fileName: insuranceCard.name,
          fileType: insuranceCard.type,
          fileSize: insuranceCard.size,
          uploadedAt: new Date().toISOString(),
        }
      : account.intake?.insuranceCard || null,
    updatedAt: new Date().toISOString(),
  };

  users[currentAccountEmail] = account;
  saveDemoUsers(users);
  patients[currentPatient].name = `${firstName} ${lastName}`.trim();
  patients[currentPatient].initials = initialsFromName(patients[currentPatient].name);
  renderPatient();
  renderCaregivers(patients[currentPatient]);
  $("#settings-error").textContent = "";
  $("#settings-success").textContent = "Settings saved.";
  $("#settings-insurance-card").value = "";
  $("#settings-insurance-label").textContent = account.intake.insuranceCard?.fileName
    ? `Current: ${account.intake.insuranceCard.fileName}`
    : "No new insurance card selected";
}

function updateConsentButton() {
  const hasAllRequiredConsent = $("#data-consent").checked && $("#hipaa-consent").checked;
  $("#continue-to-app-btn").disabled = !hasAllRequiredConsent;
  if (hasAllRequiredConsent) {
    $("#consent-error").textContent = "";
  }
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const email = $("#auth-email").value.trim().toLowerCase();
  const password = $("#auth-password").value;
  const users = getDemoUsers();

  if (!isValidEmail(email)) {
    $("#auth-error").textContent = "Enter a valid email address.";
    return;
  }

  if (!isValidPassword(password)) {
    $("#auth-error").textContent = "Password must be 8+ characters with 1 number and 1 special character.";
    return;
  }

  if (authMode === "signup") {
    if (users[email]) {
      $("#auth-error").textContent = "An account already exists for this email. Log in instead.";
      return;
    }
    pendingSignupPassword = password;
    showConsent(email);
    return;
  }

  if (!users[email] || users[email].password !== password) {
    $("#auth-error").textContent = "No matching account found. Create an account first or check your password.";
    return;
  }

  showApp(email);
}

function renderPatient() {
  const patient = patients[currentPatient];
  $("#patient-select").value = currentPatient;
  $("#patient-name").textContent = patient.name;
  $("#patient-context").textContent = patient.context;
  $("#risk-chip").textContent = patient.risk;
  $("#risk-chip").className = `chip ${patient.riskClass}`;
  $("#care-gaps").textContent = patient.metrics[1];
  $("#next-visit").textContent = patient.metrics[2];

  renderActions(patient);
  updateOpenActionsMetric();
  renderTimeline(patient);
  renderSources(patient);
  renderGaps(patient);
  renderQuestions(patient);
  renderVisitCopilot(patient);
  renderCaregivers(patient);
  renderAdvocacyRequests();
}

function renderActions(patient) {
  const completedActions = completedActionsByPatient[currentPatient] || new Set();

  $("#action-list").innerHTML = patient.actions
    .map(
      (action, index) => {
        const shouldGenerateDocument =
          index === 2 ||
          index === 3 ||
          action.title.toLowerCase().includes("summary") ||
          action.title.toLowerCase().includes("approve") ||
          action.title.toLowerCase().includes("share");

        return `
        <article class="action-card ${completedActions.has(index) ? "is-done" : ""}" data-action-index="${index}">
          <div class="action-priority ${action.level}">${index + 1}</div>
          <div>
            <h3>${action.title}</h3>
            <p>${action.detail}</p>
          </div>
          <div class="action-card-controls">
            <button
              class="tiny-button"
              ${shouldGenerateDocument
                ? `data-action-document="${index}"`
                : `
                  data-advocacy-context="action"
                  data-advocacy-type="${action.title.toLowerCase().includes("insurance") || action.title.toLowerCase().includes("cost") ? "Insurance or billing" : action.title.toLowerCase().includes("referral") || action.title.toLowerCase().includes("specialist") ? "Scheduling or referral" : "Preparing for an upcoming visit"}"
                  data-advocacy-urgency="${action.level === "urgent" ? "Today or tomorrow" : action.level === "soon" ? "This week" : "Before my next appointment"}"
                  data-advocacy-description="${escapeAttribute(`${action.title}: ${action.detail}`)}"
                  data-advocacy-involved="${escapeAttribute(patients[currentPatient].providers?.[0]?.name || "Provider office")}"
                `}
            >Get help</button>
            <button class="tiny-button" data-complete="${index}">Done</button>
          </div>
          <div class="action-output is-hidden" id="action-output-${index}"></div>
        </article>
      `;
      },
    )
    .join("");
}

function buildActionDocument(action) {
  const title = action.title.toLowerCase();

  if (title.includes("approve") || title.includes("insurance")) {
    return {
      title: "Insurance packet created",
      body: "Voithos360 assembled a payer-ready packet for the diabetes/weight medicine request.",
      items: [
        "Recent A1C and diagnosis history",
        "Weight and BMI history",
        "Medication history and prior treatment notes",
        "Provider note excerpt explaining medical need",
      ],
      next: "Ready to send to the provider office for prior authorization support.",
      button: "Send packet",
      done: "Packet sent to the provider office. Voithos360 will track approval status.",
    };
  }

  if (title.includes("share")) {
    return {
      title: "Caregiver update created",
      body: "Voithos360 drafted a plain-English update for the caregiver.",
      items: [
        "What happened at the visit",
        "What needs to be scheduled",
        "What symptoms to watch for",
        "What Voithos360 is tracking next",
      ],
      next: "Ready to send to the caregiver.",
      button: "Send update",
      done: "Caregiver update sent. Voithos360 will keep this thread updated.",
    };
  }

  return {
    title: "Summary document created",
    body: "Voithos360 created a plain-English care summary document.",
    items: [
      "Key diagnoses and recent concerns",
      "Open questions for the next clinician",
      "Recent labs, referrals, and missing records",
      "Patient goals and care preferences",
    ],
    next: "Ready to export or share with another provider.",
    button: "Share document",
    done: "Document shared. Voithos360 will track follow-up.",
  };
}

function createActionDocument(index) {
  const action = patients[currentPatient].actions[index];
  const document = buildActionDocument(action);
  const target = $(`#action-output-${index}`);

  target.innerHTML = `
    <h4>${document.title}</h4>
    <p>${document.body}</p>
    <ul>
      ${document.items.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <strong>${document.next}</strong>
    <div class="action-output-actions">
      <button class="primary-action" type="button" data-send-action-document="${index}">${document.button}</button>
      <span class="action-output-status" id="action-output-status-${index}" role="status"></span>
    </div>
  `;
  target.classList.remove("is-hidden");
}

function sendActionDocument(index) {
  const action = patients[currentPatient].actions[index];
  const document = buildActionDocument(action);
  const status = $(`#action-output-status-${index}`);
  const sendButton = $(`[data-send-action-document="${index}"]`);

  sendButton.textContent = "Sent";
  sendButton.disabled = true;
  status.textContent = document.done;
}

function updateOpenActionsMetric() {
  const completedActions = completedActionsByPatient[currentPatient] || new Set();
  const totalActions = patients[currentPatient].actions.length;
  $("#open-actions").textContent = Math.max(totalActions - completedActions.size, 0);
}

function markActionComplete(index) {
  if (!completedActionsByPatient[currentPatient]) {
    completedActionsByPatient[currentPatient] = new Set();
  }

  completedActionsByPatient[currentPatient].add(index);
  updateOpenActionsMetric();
}

function renderTimeline(patient) {
  const items = patient.timeline.filter((item) => currentFilter === "all" || item.type === currentFilter);
  $("#timeline").innerHTML = items
    .map(
      (item) => `
        <article class="timeline-item ${item.type}">
          <h3>${item.title}</h3>
          <p>${item.detail}</p>
        </article>
      `,
    )
    .join("");
}

function renderSources(patient) {
  $("#record-sources").innerHTML = patient.sources
    .map(
      ([name, progress]) => `
        <article class="source-item">
          <div>
            <h3>${name}</h3>
            <p>${progress}% of expected fields synchronized</p>
          </div>
          <div class="progress-track" aria-label="${progress}% synchronized">
            <span style="width:${progress}%"></span>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderGaps(patient) {
  $("#gap-list").innerHTML = patient.gaps
    .map(
      (gap, index) => `
        <article class="gap-item" data-gap-index="${index}">
          <h3>Clarification needed</h3>
          <p>${gap}</p>
          <button
            class="tiny-button"
            data-gap-clarify="${index}"
          >Ask Voithos360 to help</button>
          <div class="gap-clarification is-hidden" id="gap-clarification-${index}"></div>
        </article>
      `,
    )
    .join("");
}

function buildGapClarification(gap) {
  const lowerGap = gap.toLowerCase();

  if (lowerGap.includes("referral")) {
    return {
      title: "Referral check started",
      status: "Voithos360 checked the referral trail and found the next missing step.",
      actions: [
        "Referral status: not documented as sent.",
        "Owner: primary care office needs to confirm and send the referral.",
        "Drafted portal message asking whether insurance approval is needed and who the patient should call to schedule.",
      ],
      next: "Ready to send: Please confirm whether my referral has been sent, whether insurance approval is needed, and who I should call to schedule.",
    };
  }

  if (lowerGap.includes("insurance") || lowerGap.includes("deductible") || lowerGap.includes("authorization") || lowerGap.includes("prior authorization")) {
    return {
      title: "Insurance check started",
      status: "Voithos360 compared the coverage details and isolated the question that needs confirmation.",
      actions: [
        "Flagged conflicting deductible information across portals.",
        "Prepared a benefits call script to confirm in-network status and approval requirements.",
        "Marked the lowest-risk next step as confirming coverage before scheduling.",
      ],
      next: "Ready to ask insurance: Is this in network, does it need approval, and what will I likely owe?",
    };
  }

  if (lowerGap.includes("lab") || lowerGap.includes("test") || lowerGap.includes("screen") || lowerGap.includes("scan")) {
    return {
      title: "Record check started",
      status: "Voithos360 looked across connected records and identified the missing result or document.",
      actions: [
        "Flagged the missing report as the blocker.",
        "Identified the likely source portal or provider office.",
        "Prepared a request asking whether the item should be attached, requested, or repeated.",
      ],
      next: "Ready to send: Which test or report is missing, where should it come from, and do I need to do anything before my next visit?",
    };
  }

  if (lowerGap.includes("medication") || lowerGap.includes("refill") || lowerGap.includes("drug") || lowerGap.includes("oxycodone") || lowerGap.includes("atorvastatin")) {
    return {
      title: "Medication step check started",
      status: "Voithos360 checked the medication issue and pulled out the likely blocker.",
      actions: [
        "Flagged safety checks or updated labs that may be needed.",
        "Identified the provider office as the owner of the refill decision.",
        "Prepared a message asking what must be completed before the medication can move forward.",
      ],
      next: "Ready to send: What must be completed before this medication can be refilled or changed?",
    };
  }

  return {
    title: "Next-step check started",
    status: "Voithos360 reviewed the open question and turned it into a clear follow-up.",
    actions: [
      "Summarized the issue in plain English.",
      "Identified the most likely owner.",
      "Prepared the follow-up question for the patient or caregiver to send.",
    ],
    next: "Ready to send: What is the next step, who owns it, and when should I follow up?",
  };
}

function clarifyGap(index) {
  const gap = patients[currentPatient].gaps[index];
  const clarification = buildGapClarification(gap);
  const target = $(`#gap-clarification-${index}`);

  target.innerHTML = `
    <h4>${clarification.title}</h4>
    <p>${clarification.status}</p>
    <ul>
      ${clarification.actions.map((action) => `<li>${action}</li>`).join("")}
    </ul>
    <strong>${clarification.next}</strong>
    <div class="gap-clarification-actions">
      <button class="primary-action" type="button" data-send-gap-message="${index}">Send message</button>
      <span class="gap-send-status" id="gap-send-status-${index}" role="status"></span>
    </div>
  `;
  target.classList.remove("is-hidden");
}

function sendGapMessage(index) {
  const status = $(`#gap-send-status-${index}`);
  const sendButton = $(`[data-send-gap-message="${index}"]`);

  sendButton.textContent = "Sent";
  sendButton.disabled = true;
  status.textContent = "Message sent to the provider office. Voithos360 will watch for a response and update this gap.";
}

function renderQuestions(patient) {
  $("#question-list").innerHTML = patient.questions
    .map(
      (question, index) => `
        <article class="question-item">
          <h3>${question}</h3>
          <div class="question-actions">
            <button class="tiny-button">Add to visit script</button>
            <button class="tiny-button" data-visit-question="${index}">Ask now</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function buildVisitFollowUp(question) {
  const lowerQuestion = question.toLowerCase();

  if (lowerQuestion.includes("routine screening") || lowerQuestion.includes("screenings")) {
    return {
      providerAnswer:
        "You are due to review colon screening, cholesterol, diabetes screening, blood pressure, and vaccines. We can order basic labs today and decide which screening appointments need scheduling.",
      title: "Voithos360 captured the screening plan",
      actions: [
        { label: "Add screening checklist", done: "Screening checklist added to the visit summary." },
        { label: "Set annual care reminder", done: "Annual preventive care reminder added." },
        { label: "Prepare benefits check", done: "Benefits check prepared for preventive screening coverage." },
      ],
    };
  }

  if (lowerQuestion.includes("eye on") || lowerQuestion.includes("warning") || lowerQuestion.includes("urgent")) {
    return {
      providerAnswer:
        "Call us right away for worsening symptoms, chest pain, shortness of breath, fainting, fever, black stools, severe weakness, or anything that feels suddenly worse.",
      title: "Voithos360 captured warning signs",
      actions: [
        { label: "Save warning signs", done: "Warning signs saved to the care plan." },
        { label: "Share with caregiver", done: "Caregiver update drafted with warning signs and escalation instructions." },
      ],
    };
  }

  if (lowerQuestion.includes("pain medicine") || lowerQuestion.includes("refill") || lowerQuestion.includes("diabetes/weight medicine") || lowerQuestion.includes("medicine")) {
    return {
      providerAnswer:
        "Before the medicine can move forward, we need the safety checks and supporting documentation completed. Voithos360 should track what is missing and help organize it for approval or refill.",
      title: "Voithos360 captured the medication follow-up",
      actions: [
        { label: "Add refill checklist", done: "Medication refill checklist added to next best actions." },
        { label: "Draft provider message", done: "Provider message drafted asking what must be completed before the medication can move forward." },
        { label: "Prepare insurance packet", done: "Insurance documentation checklist prepared." },
      ],
    };
  }

  if (lowerQuestion.includes("insurance") || lowerQuestion.includes("approve") || lowerQuestion.includes("approval")) {
    return {
      providerAnswer:
        "Insurance will likely need diagnosis history, recent labs, weight history if relevant, and notes showing why this medication or service is needed.",
      title: "Voithos360 captured the insurance packet",
      actions: [
        { label: "Build approval checklist", done: "Approval checklist created from the provider answer." },
        { label: "Collect supporting records", done: "Supporting records task added for labs, notes, and history." },
        { label: "Draft insurance message", done: "Insurance message drafted for coverage confirmation." },
      ],
    };
  }

  if (lowerQuestion.includes("colonoscopy") || lowerQuestion.includes("front desk") || lowerQuestion.includes("schedule")) {
    return {
      providerAnswer:
        "Yes. The front desk can help start scheduling before you leave. If they cannot complete it today, ask for the direct scheduling number and the order status.",
      title: "Voithos360 captured the scheduling task",
      actions: [
        { label: "Add calendar task", done: "Calendar task added to schedule the appointment." },
        { label: "Prepare front desk script", done: "Front desk script prepared with order status and scheduling number questions." },
      ],
    };
  }

  if (lowerQuestion.includes("referral") || lowerQuestion.includes("specialist") || lowerQuestion.includes("physical therapy") || lowerQuestion.includes("weight support")) {
    return {
      providerAnswer:
        "Schedule the highest-priority referral first, but we can send the other referrals in parallel so you are not waiting. Bring updated labs or notes if those offices ask for them.",
      title: "Voithos360 captured the referral plan",
      actions: [
        { label: "Add referral tasks", done: "Referral scheduling tasks added to next best actions." },
        { label: "Draft scheduling message", done: "Scheduling message drafted for the provider office." },
        { label: "Track authorization", done: "Authorization tracking added for referral follow-up." },
      ],
    };
  }

  if (lowerQuestion.includes("blood") || lowerQuestion.includes("lab") || lowerQuestion.includes("test")) {
    return {
      providerAnswer:
        "Please repeat a CBC, iron panel with ferritin, and a liver function panel this week. Use an in-network lab, and we should review results before the specialist visit.",
      title: "Voithos360 captured the lab plan",
      actions: [
        { label: "Add lab reminder to calendar", done: "Calendar reminder added for repeat blood work this week." },
        { label: "Prepare lab call", done: "Lab call prepared with CBC, iron panel with ferritin, and liver function panel." },
        { label: "Save to visit summary", done: "Visit summary updated with the repeat lab plan." },
      ],
    };
  }

  if (lowerQuestion.includes("appointment") || lowerQuestion.includes("visit")) {
    return {
      providerAnswer:
        "Schedule the blood specialist first, and book the stomach/liver specialist in parallel if there is availability. Bring the repeat lab results to both visits.",
      title: "Voithos360 captured the scheduling plan",
      actions: [
        { label: "Add specialist tasks", done: "Specialist scheduling tasks added to next best actions." },
        { label: "Draft scheduling message", done: "Scheduling message drafted for the provider office." },
      ],
    };
  }

  return {
    providerAnswer:
      "That is a good question. Let’s document this as a follow-up item and make sure the next step is clear before you leave today.",
    title: "Voithos360 captured the follow-up",
    actions: [
      { label: "Save to visit summary", done: "Follow-up item saved to the visit summary." },
      { label: "Add reminder", done: "Reminder added to check this after the visit." },
    ],
  };
}

function askVisitQuestion(index) {
  const question = patients[currentPatient].questions[index];
  const followUp = buildVisitFollowUp(question);
  const actionId = `visit-action-${Date.now()}`;

  $("#transcript-box").insertAdjacentHTML(
    "beforeend",
    `
      <p><strong>You:</strong> ${question}</p>
      <p><strong>Provider:</strong> ${followUp.providerAnswer}</p>
      <article class="visit-action-card" id="${actionId}">
        <h3>${followUp.title}</h3>
        <p>Voithos360 turned the provider’s answer into next steps you can approve now.</p>
        <div class="visit-action-buttons">
          ${followUp.actions
            .map(
              (action, actionIndex) => `
                <button
                  class="tiny-button"
                  data-visit-action="${actionId}-${actionIndex}"
                  data-visit-action-result="${escapeAttribute(action.done)}"
                >${action.label}</button>
              `,
            )
            .join("")}
        </div>
        <div class="visit-action-status" role="status"></div>
      </article>
    `,
  );

  scrollToSection(`#${actionId}`);
}

function completeVisitAction(button) {
  const card = button.closest(".visit-action-card");
  const status = card.querySelector(".visit-action-status");

  button.textContent = "Done";
  button.disabled = true;
  status.textContent = button.dataset.visitActionResult;
}

function renderVisitCopilot(patient) {
  listening = false;
  suggestedQuestionIndex = 0;
  $("#listening-state").textContent = "Paused";
  $("#listening-state").className = "chip chip-muted";
  $("#toggle-listening").textContent = "Begin listening";
  $("#transcript-box").innerHTML = patient.transcript
    .map(([speaker, line]) => `<p><strong>${speaker}:</strong> ${line}</p>`)
    .join("");
}

function renderCaregivers(patient) {
  const account = getAccountProfile(currentAccountEmail);
  const intakeCaregiverName = account?.intake?.caregiverName;
  const intakeCaregiver = intakeCaregiverName
    ? [
        initialsFromName(intakeCaregiverName) || "CG",
        `${intakeCaregiverName} is connected as your caregiver from intake and can receive visit updates, reminders, and care-plan changes.`,
        "Added during intake",
      ]
    : null;
  const caregivers = intakeCaregiver ? [intakeCaregiver, ...patient.caregivers] : patient.caregivers;

  $("#caregiver-access-note").textContent = intakeCaregiverName
    ? `${intakeCaregiverName} can receive the shared updates and permissions selected below.`
    : "No intake caregiver has been added for this account.";

  $("#caregiver-feed").innerHTML = caregivers
    .map(
      ([initials, detail, time]) => `
        <article class="feed-item">
          <div class="feed-avatar">${initials}</div>
          <div>
            <h3>${time}</h3>
            <p>${detail}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function getAdvocacyRequests() {
  return advocacyRequestsByPatient[currentPatient] || [];
}

function buildAdvocacyResponse(request) {
  const type = request.type.toLowerCase();
  const description = request.description.toLowerCase();

  if (type.includes("insurance") || description.includes("insurance") || description.includes("cost") || description.includes("approval")) {
    return {
      title: "Voithos360 response",
      finding: "I checked the request details and found this is most likely a coverage or approval clarification issue.",
      actions: [
        "Identified the insurer or benefits desk as the next owner.",
        "Prepared a plain-English call script to confirm in-network status, approval requirements, and likely patient cost.",
        "Flagged this as time-sensitive because unresolved coverage questions can delay scheduling.",
      ],
      next: "Approve benefits call script",
      done: "Benefits call script approved. Voithos360 is ready to place or guide the call.",
    };
  }

  if (type.includes("scheduling") || type.includes("referral") || description.includes("referral") || description.includes("appointment")) {
    return {
      title: "Voithos360 response",
      finding: "I checked the request details and found the next step is to clarify referral status and scheduling ownership.",
      actions: [
        "Identified the provider office as the likely owner.",
        "Drafted a message asking whether the referral was sent, whether authorization is needed, and who the patient should call.",
        "Added a reminder to follow up if no response is received.",
      ],
      next: "Approve provider message",
      done: "Provider message approved. Voithos360 will watch for the response and update this request.",
    };
  }

  if (type.includes("medication") || description.includes("refill") || description.includes("medication")) {
    return {
      title: "Voithos360 response",
      finding: "I checked the request details and found the medication step may depend on missing safety checks, documentation, or approval.",
      actions: [
        "Prepared a checklist of likely refill or approval blockers.",
        "Drafted a provider message asking exactly what must be completed.",
        "Marked the request for follow-up before the next appointment.",
      ],
      next: "Approve medication message",
      done: "Medication message approved. Voithos360 will track the next response.",
    };
  }

  return {
    title: "Voithos360 response",
    finding: "I reviewed the request and turned it into a clear next step.",
    actions: [
      "Summarized the issue in patient-friendly language.",
      "Identified the most likely owner.",
      "Prepared the next message or call script for patient approval.",
    ],
    next: "Approve next step",
    done: "Next step approved. Voithos360 will track this request.",
  };
}

function renderAdvocacyRequests() {
  const requests = getAdvocacyRequests();

  $("#advocacy-request-list").innerHTML = requests.length
    ? requests
        .map(
          (request, index) => {
            const response = request.response || buildAdvocacyResponse(request);

            return `
            <article class="advocacy-request-card">
              <div>
                <h3>${request.type}</h3>
                <p>${request.description}</p>
              </div>
              <div class="advocacy-request-meta">
                <span>${request.urgency}</span>
                <span>${request.contact}</span>
                <span>${request.createdAt}</span>
              </div>
              <section class="advocacy-response">
                <h4>${response.title}</h4>
                <p>${response.finding}</p>
                <ul>
                  ${response.actions.map((action) => `<li>${action}</li>`).join("")}
                </ul>
                <div class="advocacy-response-actions">
                  <button
                    class="primary-action"
                    type="button"
                    data-approve-advocacy="${index}"
                  >${request.approved ? "Approved" : response.next}</button>
                  <span class="advocacy-response-status" id="advocacy-response-status-${index}" role="status">${request.approved ? response.done : ""}</span>
                </div>
              </section>
            </article>
          `;
          },
        )
        .join("")
    : `
      <article class="advocacy-empty">
        <h3>No open requests yet</h3>
        <p>When you ask Voithos360 for help, your request will appear here with status updates.</p>
      </article>
    `;
}

function clearAdvocacyForm() {
  $("#advocacy-form").reset();
  $("#advocacy-upload-label").textContent = "No file selected";
  $("#advocacy-error").textContent = "";
  $("#advocacy-success").textContent = "";
}

function prefillAdvocacyRequest(details = {}) {
  setView("advocacy");
  $("#advocacy-type").value = details.type || "";
  $("#advocacy-urgency").value = details.urgency || "";
  $("#advocacy-description").value = details.description || "";
  $("#advocacy-involved").value = details.involved || "";
  $("#advocacy-error").textContent = "";
  $("#advocacy-success").textContent = "We started the form with the issue you selected. You can edit anything before submitting.";
  scrollToSection("#view-advocacy");
  $("#advocacy-description").focus();
}

function handleAdvocacySubmit(event) {
  event.preventDefault();
  const type = $("#advocacy-type").value;
  const urgency = $("#advocacy-urgency").value;
  const description = $("#advocacy-description").value.trim();
  const involved = $("#advocacy-involved").value.trim();
  const relatedDate = $("#advocacy-date").value;
  const contact = $("#advocacy-contact").value;
  const file = $("#advocacy-file").files[0];
  const consent = $("#advocacy-consent").checked;

  if (!type || !urgency || !description || !contact || !consent) {
    $("#advocacy-error").textContent = "Please complete the required fields and check the permission box.";
    $("#advocacy-success").textContent = "";
    return;
  }

  if (!advocacyRequestsByPatient[currentPatient]) {
    advocacyRequestsByPatient[currentPatient] = [];
  }

  advocacyRequestsByPatient[currentPatient].unshift({
    type,
    urgency,
    description,
    involved: involved || "Not specified",
    relatedDate,
    contact,
    fileName: file?.name || null,
    createdAt: "Just now",
    response: buildAdvocacyResponse({ type, description }),
    approved: false,
  });

  clearAdvocacyForm();
  $("#advocacy-success").textContent = "Request submitted. Voithos360 will organize the next steps here.";
  renderAdvocacyRequests();
}

function approveAdvocacyResponse(index) {
  const requests = getAdvocacyRequests();
  const request = requests[index];

  if (!request) {
    return;
  }

  request.approved = true;
  renderAdvocacyRequests();
}

function setView(viewName) {
  $$(".nav-item").forEach((button) => button.classList.toggle("is-active", button.dataset.view === viewName));
  $$(".view").forEach((view) => view.classList.toggle("is-visible", view.id === `view-${viewName}`));
}

function scrollToSection(selector) {
  const section = $(selector);

  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function updateEstimate() {
  const service = $("#service-select").value;
  const network = $("#network-select").value;
  $("#estimate-value").textContent = estimates[service][network];
}

document.addEventListener("click", (event) => {
  const authModeButton = event.target.closest("[data-auth-mode]");
  if (authModeButton) {
    setAuthMode(authModeButton.dataset.authMode);
  }

  if (event.target.id === "logout-btn") {
    showAuth();
  }

  if (event.target.id === "settings-btn") {
    openSettings();
  }

  if (event.target.id === "close-settings-btn") {
    closeSettings();
  }

  if (event.target.id === "add-provider-btn") {
    addProviderRow();
  }

  if (event.target.id === "consent-logout-btn") {
    showAuth();
  }

  if (event.target.id === "intake-logout-btn") {
    showAuth();
  }

  if (event.target.id === "continue-to-app-btn") {
    continueAfterConsent();
  }

  const navButton = event.target.closest(".nav-item");
  if (navButton) {
    setView(navButton.dataset.view);
  }

  const gapClarifyButton = event.target.closest("[data-gap-clarify]");
  if (gapClarifyButton) {
    clarifyGap(Number(gapClarifyButton.dataset.gapClarify));
    gapClarifyButton.textContent = "Clarified";
  }

  const sendGapMessageButton = event.target.closest("[data-send-gap-message]");
  if (sendGapMessageButton) {
    sendGapMessage(Number(sendGapMessageButton.dataset.sendGapMessage));
  }

  const visitQuestionButton = event.target.closest("[data-visit-question]");
  if (visitQuestionButton) {
    askVisitQuestion(Number(visitQuestionButton.dataset.visitQuestion));
    visitQuestionButton.textContent = "Asked";
    visitQuestionButton.disabled = true;
  }

  const visitActionButton = event.target.closest("[data-visit-action]");
  if (visitActionButton) {
    completeVisitAction(visitActionButton);
  }

  const actionDocumentButton = event.target.closest("[data-action-document]");
  if (actionDocumentButton) {
    createActionDocument(Number(actionDocumentButton.dataset.actionDocument));
    actionDocumentButton.textContent = "Document created";
  }

  const sendActionDocumentButton = event.target.closest("[data-send-action-document]");
  if (sendActionDocumentButton) {
    sendActionDocument(Number(sendActionDocumentButton.dataset.sendActionDocument));
  }

  const approveAdvocacyButton = event.target.closest("[data-approve-advocacy]");
  if (approveAdvocacyButton) {
    approveAdvocacyResponse(Number(approveAdvocacyButton.dataset.approveAdvocacy));
  }

  const advocacyButton = event.target.closest("[data-advocacy-context]");
  if (advocacyButton) {
    prefillAdvocacyRequest({
      type: advocacyButton.dataset.advocacyType,
      urgency: advocacyButton.dataset.advocacyUrgency,
      description: advocacyButton.dataset.advocacyDescription,
      involved: advocacyButton.dataset.advocacyInvolved,
    });
  }

  const metricLink = event.target.closest("[data-metric-target]");
  if (metricLink) {
    if (metricLink.dataset.metricTarget === "actions") {
      setView("overview");
      scrollToSection(".action-module");
    }

    if (metricLink.dataset.metricTarget === "health-gaps") {
      setView("records");
      scrollToSection("#gap-list");
    }
  }

  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) {
    markActionComplete(Number(completeButton.dataset.complete));
    completeButton.closest(".action-card").classList.add("is-done");
    completeButton.textContent = "Done";
  }

  if (event.target.id === "complete-top-action") {
    const firstOpen = $(".action-card:not(.is-done)");
    if (firstOpen) {
      markActionComplete(Number(firstOpen.dataset.actionIndex));
      firstOpen.classList.add("is-done");
      firstOpen.querySelector("[data-complete]").textContent = "Done";
    }
  }

  if (event.target.id === "clear-advocacy-form") {
    clearAdvocacyForm();
  }

  if (event.target.id === "start-visit-btn") {
    setView("visit");
  }

  if (event.target.id === "toggle-listening") {
    listening = !listening;
    $("#listening-state").textContent = listening ? "Listening" : "Paused";
    $("#listening-state").className = `chip ${listening ? "chip-live" : "chip-muted"}`;
    $("#toggle-listening").textContent = listening ? "Pause listening" : "Begin listening";
    if (listening) {
      $("#transcript-box").insertAdjacentHTML(
        "beforeend",
        "<p><strong>Voithos360:</strong> I’m listening for confusing instructions, missing next steps, and questions you may want to ask before the visit ends.</p>",
      );
    }
  }

  if (event.target.id === "add-question") {
    const patient = patients[currentPatient];
    const question = patient.questions[suggestedQuestionIndex % patient.questions.length];
    suggestedQuestionIndex += 1;
    $("#transcript-box").insertAdjacentHTML(
      "beforeend",
      `<p><strong>Suggested question:</strong> ${question}</p>`,
    );
  }

  if (event.target.id === "send-update") {
    const patient = patients[currentPatient];
    patient.caregivers.unshift(["VM", "Voithos360 sent a concise care-plan update to the shared circle.", "Just now"]);
    renderCaregivers(patient);
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "patient-select") {
    currentPatient = event.target.value;
    renderPatient();
  }

  if (event.target.id === "data-consent" || event.target.id === "hipaa-consent") {
    updateConsentButton();
  }

  if (event.target.id === "intake-insurance-card") {
    const file = event.target.files[0];
    $("#insurance-upload-label").textContent = file ? `Added: ${file.name}` : "Tap to add insurance card photo";
  }

  if (event.target.id === "settings-insurance-card") {
    const file = event.target.files[0];
    $("#settings-insurance-label").textContent = file ? `New card: ${file.name}` : "No new insurance card selected";
  }

  if (event.target.id === "advocacy-file") {
    const file = event.target.files[0];
    $("#advocacy-upload-label").textContent = file ? `Added: ${file.name}` : "No file selected";
  }

  if (event.target.id === "service-select" || event.target.id === "network-select") {
    updateEstimate();
  }
});

$("#auth-form").addEventListener("submit", handleAuthSubmit);
$("#intake-form").addEventListener("submit", handleIntakeSubmit);
$("#settings-form").addEventListener("submit", handleSettingsSubmit);
$("#advocacy-form").addEventListener("submit", handleAdvocacySubmit);
$("#auth-password").addEventListener("input", updatePasswordRules);

$$(".segmented button").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    $$(".segmented button").forEach((item) => item.classList.toggle("is-active", item === button));
    renderTimeline(patients[currentPatient]);
  });
});

setAuthMode("login");
updatePasswordRules();
renderPatient();
updateEstimate();

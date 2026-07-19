const queryInput = document.getElementById("query-input");
const verifyButton = document.getElementById("verify-button");
const startButton = document.getElementById("start-button");
const noticeButton = document.getElementById("notice-button");

const processingSection = document.getElementById("processing-section");
const resultSection = document.getElementById("result-section");
const publicNotice = document.getElementById("public-notice");

const coordinatorStatus = document.getElementById("coordinator-status");
const wellbeingStatus = document.getElementById("wellbeing-status");
const routingStatus = document.getElementById("routing-status");
const governanceStatus = document.getElementById("governance-status");

const resultStatus = document.getElementById("result-status");
const resultDepartment = document.getElementById("result-department");
const resultConfidence = document.getElementById("result-confidence");
const resultReview = document.getElementById("result-review");

const officialResponse = document.getElementById("official-response");
const wellbeingResponse = document.getElementById("wellbeing-response");
const recommendedAction = document.getElementById("recommended-action");

const trendMessage = document.getElementById("trend-message");
const noticeText = document.getElementById("notice-text");
const timelineClaim = document.getElementById("timeline-claim");
const timelineSource = document.getElementById("timeline-source");
const timelineAssessment = document.getElementById("timeline-assessment");
const sourceType = document.getElementById("source-type");
const checkedTime = document.getElementById("checked-time");

let activeScenario = "general";

const scenarios = {
  education: {
    sample:
      "Urgent: All schools in Dubai will remain closed tomorrow due to severe weather. Please share this message with all parents.",

    department: "Education Information Service",
    status: "Not officially confirmed",
    confidence: "High",
    review: "Not required",

    coordinator:
      "Main claim identified: all schools are closed tomorrow. Personal details removed and urgency assessed.",

    wellbeing:
      "School closure messages can create uncertainty for families. Verification is in progress. Please avoid forwarding the message until it is confirmed.",

    routing:
      "Category detected: Education. Query routed to the demonstration education knowledge service.",

    governance:
      "Privacy check completed. Approved-source validation and confidence assessment completed.",

    official:
      "No general school closure announcement was found in the available demonstration information. Families should check their school's approved communication channel for institution-specific updates.",

    support:
      "Pause before sharing the message and confirm it through an official school or education authority channel.",

    trend:
      "Education-related school closure questions increased by 320% during the past two hours. A public clarification may be required.",

    notice:
      "No general school closure has been announced in this demonstration. Parents and students should rely on official school and education authority communication channels for current updates.",

    claim:
      "Claim identified: all schools in Dubai are reported to be closed tomorrow.",

        sourceCheck:
            "Demonstration education announcements and approved communication channels were checked.",

        assessment:
            "No matching general closure notice was found. Confidence rated high.",

        sourceType:
            "Education knowledge service",
    
    counts: {
      education: "2,451",
      health: "810",
      scam: "620",
      total: "4,281"
    }
  },

  health: {
    sample:
      "Warning: Do not drink tap water in Dubai. A dangerous contamination has been detected and hospitals are seeing many patients.",

    department: "Health and Municipality Services",
    status: "Human review required",
    confidence: "Insufficient information",
    review: "Required",

    coordinator:
      "Main claim identified: possible tap-water contamination and increased hospital cases. Public-health urgency detected.",

    wellbeing:
      "Health-related warnings can feel alarming. Verification is underway. Please avoid spreading the message until official guidance is available.",

    routing:
      "Category detected: Public Health. Query routed to health and municipal information services.",

    governance:
      "No conclusive approved-source match was found. The case has been escalated for authorized human review.",

    official:
      "No matching public-health advisory was found in the demonstration knowledge service. Because the claim concerns public safety, the case requires human verification before a final clarification can be issued.",

    support:
      "Follow official health and municipality announcements. Seek medical assistance if you experience genuine symptoms or an urgent health concern.",

    trend:
      "Water-safety questions have risen sharply across multiple locations. Review by health and municipal communication teams is recommended.",

    notice:
      "Authorities are reviewing reports concerning tap-water safety. Residents should rely only on official health, municipality and utility announcements. Do not circulate unverified messages.",

    claim:
      "Claim identified: tap water may be contaminated and hospitals may be receiving affected patients.",

        sourceCheck:
            "Demonstration health, municipality and utility advisories were checked.",

        assessment:
            "No conclusive source match was found. Human review was triggered.",

        sourceType:
            "Health and municipal services",
    
    counts: {
      education: "2,450",
      health: "811",
      scam: "620",
      total: "4,281"
    }
  },

  scam: {
    sample:
      "Dubai Police: You have an unpaid traffic fine. Pay AED 650 within two hours using this link or your bank account will be blocked.",

    department: "Police and Digital Safety",
    status: "Potential impersonation scam",
    confidence: "High-risk indicators detected",
    review: "Campaign monitoring triggered",

    coordinator:
      "Payment demand, impersonation language, urgency and threat indicators were detected in the message.",

    wellbeing:
      "Urgent payment messages can create fear and pressure. Do not click the link or provide financial information while the message is checked.",

    routing:
      "Category detected: Financial Fraud. Query routed to police and digital-safety information services.",

    governance:
      "The payment link did not match the demonstration list of approved government channels. High-risk scam indicators confirmed.",

    official:
      "The message contains indicators commonly associated with government impersonation scams. The payment link could not be matched to an approved government service.",

    support:
      "Do not click, pay or share personal banking information. Verify fines only through an official government application or website.",

    trend:
      "620 similar messages using the same payment pattern were reported within 45 minutes. A coordinated scam campaign may be emerging.",

    notice:
      "A suspicious message claiming to collect urgent traffic-fine payments is circulating. Do not use links in unsolicited messages. Verify fines only through approved government channels.",

        claim:
            "Claim identified: an urgent traffic fine payment is required through a shared link.",

        sourceCheck:
            "The payment pattern and link were compared with approved demonstration government channels.",

        assessment:
            "Multiple impersonation and pressure indicators were detected.",

        sourceType:
            "Police and digital-safety service",

    counts: {
      education: "2,450",
      health: "810",
      scam: "621",
      total: "4,281"
    }
  },

  general: {
    department: "Public Information Coordination",
    status: "Further information needed",
    confidence: "Low",
    review: "May be required",

    coordinator:
      "The main topic and claim are being identified. Personal information has been excluded from processing.",

    wellbeing:
      "Uncertain messages can be concerning. Anchored is reviewing the information. Please avoid forwarding it until it is verified.",

    routing:
      "No single department was identified with sufficient confidence. The query has been routed for general review.",

    governance:
      "Source validation could not be completed from the information provided.",

    official:
      "Anchored could not confidently classify or verify this message in the demonstration system. Please provide more detail or consult the appropriate official authority.",

    support:
      "Check the source, publication date and official authority before acting on or sharing the information.",

    trend:
      "A new information topic has been detected. More submissions are required before an emerging trend can be confirmed.",

    notice:
      "Authorities are reviewing an emerging public-information concern. Residents should rely on official channels while verification is underway.",

    claim:
      "The system could not extract a sufficiently clear claim from the message.",
    
    sourceCheck:
        "A general information review was attempted.",

    assessment:
        "Insufficient information was available for a reliable conclusion.",

    sourceType:
        "General public-information review",

    counts: {
      education: "2,450",
      health: "810",
      scam: "620",
      total: "4,280"
    }
  }
};

function wait(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

function detectScenario(message) {
  const text = message.toLowerCase();

  const educationWords = [
    "school",
    "schools",
    "student",
    "students",
    "class",
    "closure",
    "closed"
  ];

  const healthWords = [
    "water",
    "contamination",
    "contaminated",
    "hospital",
    "disease",
    "health",
    "outbreak"
  ];

  const scamWords = [
    "fine",
    "payment",
    "pay",
    "bank account",
    "blocked",
    "link",
    "traffic fine"
  ];

  if (educationWords.some((word) => text.includes(word))) {
    return "education";
  }

  if (healthWords.some((word) => text.includes(word))) {
    return "health";
  }

  if (scamWords.some((word) => text.includes(word))) {
    return "scam";
  }

  return "general";
}

function resetProcessingCards() {
  const cards = document.querySelectorAll(".agent-card");

  cards.forEach((card) => {
    card.classList.remove("processing", "completed");
  });

  coordinatorStatus.textContent = "Preparing request...";
  wellbeingStatus.textContent = "Preparing immediate support...";
  routingStatus.textContent = "Identifying the relevant department...";
  governanceStatus.textContent = "Waiting for source validation...";
}

function updateDashboard(scenario) {
  document.getElementById("education-count").textContent =
    scenario.counts.education;

  document.getElementById("health-count").textContent =
    scenario.counts.health;

  document.getElementById("scam-count").textContent =
    scenario.counts.scam;

  document.getElementById("total-queries").textContent =
    scenario.counts.total;

  trendMessage.textContent = scenario.trend;
}

function displayResult(scenario) {
updateResultBadges(activeScenario);
  resultStatus.textContent = scenario.status;
  resultDepartment.textContent = scenario.department;
  resultConfidence.textContent = scenario.confidence;
  resultReview.textContent = scenario.review;

  officialResponse.textContent = scenario.official;
  wellbeingResponse.textContent = scenario.wellbeing;
  recommendedAction.textContent = scenario.support;
    timelineClaim.textContent = scenario.claim;
    timelineSource.textContent = scenario.sourceCheck;
    timelineAssessment.textContent = scenario.assessment;
    sourceType.textContent = scenario.sourceType;

checkedTime.textContent = new Date().toLocaleTimeString([], {
  hour: "2-digit",
  minute: "2-digit"
});
  updateDashboard(scenario);

  publicNotice.classList.add("hidden");
}

async function runVerification() {
  const message = queryInput.value.trim();

  if (!message) {
    alert("Please enter a message or select one of the sample scenarios.");
    queryInput.focus();
    return;
  }

  activeScenario = detectScenario(message);
  const scenario = scenarios[activeScenario];

  resetProcessingCards();

  processingSection.classList.remove("hidden");
  resultSection.classList.add("hidden");
  publicNotice.classList.add("hidden");

  processingSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  verifyButton.disabled = true;
  verifyButton.textContent = "Verification in progress...";

  const agentCards = document.querySelectorAll(".agent-card");

agentCards[0].classList.add("processing");
await wait(700);
coordinatorStatus.textContent = scenario.coordinator;
agentCards[0].classList.remove("processing");
agentCards[0].classList.add("completed");

agentCards[1].classList.add("processing");
await wait(700);
wellbeingStatus.textContent = scenario.wellbeing;
agentCards[1].classList.remove("processing");
agentCards[1].classList.add("completed");

agentCards[2].classList.add("processing");
await wait(700);
routingStatus.textContent = scenario.routing;
agentCards[2].classList.remove("processing");
agentCards[2].classList.add("completed");

agentCards[3].classList.add("processing");
await wait(700);
governanceStatus.textContent = scenario.governance;
agentCards[3].classList.remove("processing");
agentCards[3].classList.add("completed");

  await wait(700);
  displayResult(scenario);

  resultSection.classList.remove("hidden");

  resultSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  verifyButton.disabled = false;
  verifyButton.textContent = "Verify Information";
}

document.querySelectorAll(".scenario-button").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedScenario = button.dataset.scenario;

    queryInput.value = scenarios[selectedScenario].sample;
    queryInput.focus();
  });
});

document.querySelectorAll(".nav-button").forEach((button) => {
  button.addEventListener("click", () => {
    const sectionId = button.dataset.section;
    const section = document.getElementById(sectionId);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

startButton.addEventListener("click", () => {
  document.getElementById("verify-section").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

verifyButton.addEventListener("click", runVerification);

queryInput.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key === "Enter") {
    runVerification();
  }
});

noticeButton.addEventListener("click", () => {
  const scenario = scenarios[activeScenario];

  noticeText.textContent = scenario.notice;
  publicNotice.classList.remove("hidden");

  publicNotice.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});
var patientId = localStorage.getItem("patientId") || "WALKIN-OPD";
document.getElementById("lockerPatientId").textContent = patientId;

function getCases() {
  return JSON.parse(localStorage.getItem("opdCases") || "[]");
}

function openPrescription(index) {
  var cases = getCases();
  localStorage.setItem("activeConsultationCase", JSON.stringify(cases[index]));
  window.location.href = "prescription-summary.html";
}

function toggleConsent(index) {
  var cases = getCases();
  cases[index].consentGranted = !cases[index].consentGranted;
  localStorage.setItem("opdCases", JSON.stringify(cases));
  renderRecords();
}

function setAllConsent(state) {
  var cases = getCases();
  for (var i = 0; i < cases.length; i++) {
    cases[i].consentGranted = state;
  }
  localStorage.setItem("opdCases", JSON.stringify(cases));
  renderRecords();
}

function makeEl(tag, className, text) {
  var el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderRecords() {
  var container = document.getElementById("recordsContainer");
  var cases = getCases();
  container.innerHTML = "";

  for (var i = 0; i < cases.length; i++) {
    var c = cases[i];
    var card = makeEl("article", "record-card");

    // Top row
    var top = makeEl("div", "record-top");
    var leftInfo = makeEl("div");
    var titleRow = makeEl("div", "record-title");

    titleRow.appendChild(makeEl("h3", "", c.id + " - " + c.name + " (" + c.age + "y / " + c.gender + ")"));
    titleRow.appendChild(makeEl("span", "badge badge-dept", c.department));

    if (c.redFlag) {
      titleRow.appendChild(makeEl("span", "badge badge-flag", "Red-Flag Triage"));
    }

    var consentBadge = c.consentGranted
      ? makeEl("span", "badge badge-consent-on", "DPDP Consent: Active (Shared with OPD)")
      : makeEl("span", "badge badge-consent-off", "DPDP Consent: Revoked (Doctor Access Locked)");
    titleRow.appendChild(consentBadge);

    leftInfo.appendChild(titleRow);
    leftInfo.appendChild(makeEl("div", "record-meta", "Submitted: " + c.timestamp + " | ABHA / UHID: " + c.abhaId));

    var rxBtn = makeEl("button", "btn btn-primary", "View e-Prescription / Summary");
    rxBtn.type = "button";
    rxBtn.setAttribute("data-idx", i);
    rxBtn.onclick = function () {
      openPrescription(parseInt(this.getAttribute("data-idx"), 10));
    };

    top.appendChild(leftInfo);
    top.appendChild(rxBtn);
    card.appendChild(top);

    // Vitals strip
    var vitals = makeEl("div", "vitals-strip");
    var vList = [
      ["Blood Pressure", c.vitals.bp + " mmHg"],
      ["Pulse Rate", c.vitals.pulse + " bpm"],
      ["Temperature", c.vitals.temp + " F"],
      ["SpO2", c.vitals.spo2 + " %"],
      ["Pain Score", c.vitals.pain + " / 10"]
    ];
    for (var v = 0; v < vList.length; v++) {
      var item = makeEl("div", "vital-item");
      item.appendChild(makeEl("span", "", vList[v][0]));
      item.appendChild(makeEl("strong", "", vList[v][1]));
      vitals.appendChild(item);
    }
    card.appendChild(vitals);

    // Details grid
    var grid = makeEl("div", "detail-grid");

    var box1 = makeEl("div", "detail-box");
    box1.appendChild(makeEl("strong", "", "Chief Complaints & HPI"));
    var symText = c.symptoms && c.symptoms.length ? c.symptoms.join(", ") : "General checkup";
    box1.appendChild(makeEl("p", "", "Symptoms: " + symText));
    box1.appendChild(makeEl("p", "", c.narrative));

    var box2 = makeEl("div", "detail-box");
    box2.appendChild(makeEl("strong", "", "Past History, Allergies & OCR Records"));
    box2.appendChild(makeEl("p", "", "History: " + c.pastHistory + " | Allergies: " + c.allergies));
    box2.appendChild(makeEl("p", "", c.ocrSummary));

    grid.appendChild(box1);
    grid.appendChild(box2);
    card.appendChild(grid);

    // Footer actions
    var actions = makeEl("div", "record-actions");
    actions.appendChild(makeEl("span", "record-meta", "Audit Log: Encrypted FHIR R4 Bundle | Patient Controlled"));

    var toggleBtn = c.consentGranted
      ? makeEl("button", "btn btn-danger", "Revoke Consent")
      : makeEl("button", "btn btn-success", "Re-Grant Consent");
    toggleBtn.type = "button";
    toggleBtn.setAttribute("data-idx", i);
    toggleBtn.onclick = function () {
      toggleConsent(parseInt(this.getAttribute("data-idx"), 10));
    };

    actions.appendChild(toggleBtn);
    card.appendChild(actions);

    container.appendChild(card);
  }
}

renderRecords();

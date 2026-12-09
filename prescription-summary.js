document.getElementById("rxDate").textContent = new Date().toLocaleDateString();

var docName = localStorage.getItem("doctorName");
var docId = localStorage.getItem("doctorId");
if (docName) document.getElementById("rxDocName").textContent = docName;
if (docId) document.getElementById("rxDocId").textContent = docId;

var c = JSON.parse(localStorage.getItem("activeConsultationCase") || "null");
var medications = [
  { name: "Tab. Paracetamol 650mg", freq: "1-0-1 (Twice Daily)", food: "After Food", days: "3 Days" }
];

if (c) {
  document.getElementById("rxPatName").textContent = c.name || "Patient";
  document.getElementById("rxPatAgeSex").textContent = (c.age || "--") + "y / " + (c.gender || "--");
  document.getElementById("rxCaseId").textContent = c.id || "CASE-0000";
  document.getElementById("rxAbhaId").textContent = c.abhaId || "WALKIN-OPD";
  document.getElementById("rxDept").textContent = c.department || "General Medicine";

  if (c.vitals) {
    document.getElementById("rxVitalsRow").textContent =
      "BP: " + c.vitals.bp + " mmHg  |  Pulse: " + c.vitals.pulse + " bpm  |  Temp: " +
      c.vitals.temp + " F  |  SpO2: " + c.vitals.spo2 + "%  |  Pain Score: " + c.vitals.pain + "/10";
  }

  var symText = c.symptoms && c.symptoms.length ? c.symptoms.join(", ") : "General Checkup";
  document.getElementById("rxHistory").textContent =
    "Chief Complaints: " + symText + "\nHPI: " + (c.narrative || "") +
    "\nKnown Allergies: " + (c.allergies || "NKDA");

  if (c.doctorAssessment) {
    document.getElementById("rxDiagnosis").textContent = c.doctorAssessment;
  }
  if (c.orderedTests && c.orderedTests.length > 0) {
    document.getElementById("rxTests").textContent = c.orderedTests.join("  |  ");
  }
  if (c.clinicalAdvice) {
    document.getElementById("rxAdvice").textContent = c.clinicalAdvice;
  }
  if (c.prescribedMeds && c.prescribedMeds.length > 0) {
    medications = c.prescribedMeds;
  }
}

function renderMeds() {
  var tbody = document.getElementById("rxMedTableBody");
  tbody.innerHTML = "";
  for (var i = 0; i < medications.length; i++) {
    var m = medications[i];
    var tr = document.createElement("tr");

    var tdNum = document.createElement("td");
    tdNum.textContent = i + 1;

    var tdName = document.createElement("td");
    var strong = document.createElement("strong");
    strong.textContent = m.name;
    tdName.appendChild(strong);

    var tdFreq = document.createElement("td");
    tdFreq.textContent = m.freq;

    var tdFood = document.createElement("td");
    tdFood.textContent = m.food;

    var tdDays = document.createElement("td");
    tdDays.textContent = m.days;

    var tdAction = document.createElement("td");
    tdAction.className = "no-print";
    var delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-outline";
    delBtn.style.padding = "4px 8px";
    delBtn.textContent = "Remove";
    delBtn.setAttribute("data-index", i);
    delBtn.onclick = function () {
      removeMed(parseInt(this.getAttribute("data-index"), 10));
    };
    tdAction.appendChild(delBtn);

    tr.appendChild(tdNum);
    tr.appendChild(tdName);
    tr.appendChild(tdFreq);
    tr.appendChild(tdFood);
    tr.appendChild(tdDays);
    tr.appendChild(tdAction);
    tbody.appendChild(tr);
  }
}

function addMedication() {
  var name = document.getElementById("medName").value.trim();
  var freq = document.getElementById("medFreq").value;
  var food = document.getElementById("medFood").value;
  var days = document.getElementById("medDays").value.trim() || "5 Days";
  if (!name) return;

  medications.push({ name: name, freq: freq, food: food, days: days });
  document.getElementById("medName").value = "";
  document.getElementById("medDays").value = "";
  renderMeds();
}

function removeMed(index) {
  medications.splice(index, 1);
  renderMeds();
}

function savePrescriptionToLocker() {
  if (!c) return;
  c.prescribedMeds = medications;
  localStorage.setItem("activeConsultationCase", JSON.stringify(c));

  var allCases = JSON.parse(localStorage.getItem("opdCases") || "[]");
  for (var i = 0; i < allCases.length; i++) {
    if (allCases[i].id === c.id) {
      allCases[i] = c;
      break;
    }
  }
  localStorage.setItem("opdCases", JSON.stringify(allCases));
  alert("e-Prescription synced to Patient Health Locker (" + c.id + ")!");
}

renderMeds();

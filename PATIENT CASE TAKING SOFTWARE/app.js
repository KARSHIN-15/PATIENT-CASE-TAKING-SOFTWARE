(function () {
  var defaultCases = [
    {
      id: "CASE-1045",
      abhaId: "14-8920-4412-9011",
      name: "Meena Sundaram",
      age: "58",
      gender: "Female",
      department: "Cardiology",
      symptoms: ["Chest Pain / Tightness", "Shortness of Breath"],
      narrative: "Substernal chest tightness on exertion for 2 hours with mild dyspnea.",
      vitals: { bp: "154/96", pulse: "108", temp: "98.4", spo2: "93", pain: "7" },
      pastHistory: "Hypertension (8 years), Dyslipidemia",
      allergies: "Penicillin",
      ocrSummary: "Prior Rx: Tab. Atorvastatin 20mg HS | Prior Echo: LVEF 55%",
      redFlag: true,
      consentGranted: true,
      timestamp: "Today, 09:28 AM"
    },
    {
      id: "CASE-1042",
      abhaId: "14-3310-7781-2044",
      name: "Arjun Kumar",
      age: "42",
      gender: "Male",
      department: "General Medicine",
      symptoms: ["Fever", "Headache"],
      narrative: "Intermittent fever for 3 days with mild frontal headache and body ache.",
      vitals: { bp: "124/82", pulse: "84", temp: "100.4", spo2: "98", pain: "4" },
      pastHistory: "Type 2 Diabetes Mellitus (3 years)",
      allergies: "NKDA",
      ocrSummary: "Prior Rx: Tab. Metformin 500mg BD | HbA1c: 7.1%",
      redFlag: false,
      consentGranted: true,
      timestamp: "Today, 09:15 AM"
    }
  ];

  if (!localStorage.getItem("opdCases")) {
    localStorage.setItem("opdCases", JSON.stringify(defaultCases));
  }
  if (!localStorage.getItem("activeConsultationCase")) {
    localStorage.setItem("activeConsultationCase", JSON.stringify(defaultCases[0]));
  }
})();

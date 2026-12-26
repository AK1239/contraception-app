// Hospital computers are shared, so one patient's answers must not greet the next
// person. Language and role are kept. Keys come from src/store/persistConfig.ts.
const PATIENT_KEYS = ["persist:questionnaire", "persist:results"];

function clearPatientData() {
  for (const key of PATIENT_KEYS) window.localStorage.removeItem(key);
}

clearPatientData(); // also covers a crash or power cut last time
window.addEventListener("pagehide", clearPatientData);


const params = new URLSearchParams(window.location.search);

const patientId = params.get("id");

const removeButton =
    document.getElementById("remove-patient");

const removeError =
    document.getElementById("remove-error");

let currentPatient = null;


/* ========================================
   Calculate Patient Age
   ======================================== */

function calculateAge(dob) {

    const today = new Date();

    const [year, month, day] = dob.split("-").map(Number);

    let age = today.getFullYear() - year;

    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();

    if (
        currentMonth < month ||
        (currentMonth === month && currentDay < day)
    ) {
        age--;
    }

    return age;
}


/* ========================================
   Display Patient Profile
   ======================================== */

async function showPatientProfile() {

    const errorMessage =
        document.getElementById("error-message");

    if (!patientId || !/^[1-9]\d*$/.test(patientId)) {

        errorMessage.textContent = "Invalid patient ID.";
        errorMessage.hidden = false;

        return;
    }

    try {

        currentPatient = await getPatient(patientId);

        const patient = currentPatient;

        document.getElementById("patient-name").textContent =
            patient.name;

        document.getElementById("patient-id").textContent =
            patient.id;

        document.getElementById("patient-dob").textContent =
            patient.dob;

        document.getElementById("patient-age").textContent =
            calculateAge(patient.dob) + " years";

        document.getElementById("patient-gender").textContent =
            patient.gender ?? "Not recorded";

        document.getElementById("patient-education").textContent =
            patient.education ?? "Not recorded";

        document.getElementById("patient-diagnosis").textContent =
            patient.diagnosis ?? "Not recorded";

        document.getElementById("patient-profile").hidden =
            false;

    } catch (error) {

        errorMessage.textContent =
            error.message || "Unable to load patient.";

        errorMessage.hidden = false;
    }
}


/* ========================================
   Remove Patient
   ======================================== */

removeButton.addEventListener("click", async function () {

    if (!currentPatient) {

        return;
    }

    removeError.hidden = true;


    // Confirm removal

    const confirmed = window.confirm(
        `Remove ${currentPatient.name} ` +
        `(Patient ID: ${patientId})?\n\n` +
        "This patient will be removed from the active " +
        "patient list, but their stored records " +
        "will be preserved."
    );

    if (!confirmed) {

        return;
    }


    // Prevent repeated submissions

    removeButton.disabled = true;
    removeButton.textContent = "Removing...";


    try {

        await removePatient(patientId);

        window.location.replace("patients.html");

    } catch (error) {

        removeError.textContent =
            error.message || "Unable to remove patient.";

        removeError.hidden = false;

        removeButton.disabled = false;

        removeButton.textContent = "Remove Patient";
    }

});


showPatientProfile();

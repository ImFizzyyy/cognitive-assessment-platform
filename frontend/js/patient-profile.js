
const params = new URLSearchParams(window.location.search);

const patientId = params.get("id");


/* Calculate Patient Age */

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


/* Display Patient Profile */

async function showPatientProfile() {

    const errorMessage =
        document.getElementById("error-message");

    if (!patientId || !/^[1-9]\d*$/.test(patientId)) {

        errorMessage.textContent = "Invalid patient ID.";
        errorMessage.hidden = false;

        return;
    }

    try {

        const patient = await getPatient(patientId);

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


showPatientProfile();

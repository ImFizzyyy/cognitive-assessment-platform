
async function apiRequest(endpoint, options = {}) {

    const response = await fetch(endpoint, options);

    const data = await response.json();

    if (!response.ok) {

        const message = typeof data.detail === "string"
            ? data.detail
            : `Request failed (${response.status}).`;

        throw new Error(message);
    }

    return data;
}


/* Retrieve all patients */

async function getPatients() {

    return apiRequest("/patients");
}


/* Retrieve individual patient */

async function getPatient(patientId) {

    return apiRequest(`/patients/${patientId}`);
}


/* Register patient */

async function createPatient(patient) {

    return apiRequest("/patients", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(patient)

    });
}


/* ========================================
   API Request
   ======================================== */

async function apiRequest(endpoint, options = {}) {

    const response = await fetch(endpoint, {
        cache: "no-store",
        ...options
    });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json().catch(() => null);

    if (!response.ok) {

        let message = `Request failed (${response.status}).`;

        if (typeof data?.detail === "string") {

            message = data.detail;

        } else if (Array.isArray(data?.detail)) {

            message = data.detail
                .map(error => error.msg)
                .join("\n");
        }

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


/* Remove patient */

async function removePatient(patientId) {

    return apiRequest(`/patients/${patientId}`, {

        method: "DELETE"

    });
}

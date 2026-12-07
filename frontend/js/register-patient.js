
const form = document.getElementById("patient-form");

const errorMessage = document.getElementById("form-error");

const submitButton = form.querySelector('button[type="submit"]');


/* Prevent Future Dates of Birth */

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

document.getElementById("dob").max =
    `${year}-${month}-${day}`;


/* Register Patient */

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    errorMessage.hidden = true;

    const name = document.getElementById("full-name")
        .value.trim();

    const dob = document.getElementById("dob")
        .value;

    const gender = document.getElementById("gender")
        .value;

    const education = document.getElementById("education")
        .value;

    const diagnosis = document.getElementById("diagnosis")
        .value.trim();


    // Validate required fields

    if (name === "" || dob === "") {

        errorMessage.textContent =
            "Please complete all required fields.";

        errorMessage.hidden = false;

        return;
    }


    // Prepare patient data

    const newPatient = {

        name: name,
        dob: dob,
        gender: gender || null,
        education: education || null,
        diagnosis: diagnosis || null

    };


    // Prevent repeated submissions

    submitButton.disabled = true;
    submitButton.textContent = "Registering...";


    try {

        const savedPatient = await createPatient(newPatient);

        window.location.href =
            `patient-profile.html?id=${savedPatient.id}`;

    } catch (error) {

        errorMessage.textContent =
            error.message || "Unable to register patient.";

        errorMessage.hidden = false;

    } finally {

        submitButton.disabled = false;

        submitButton.textContent = "Register Patient";
    }

});

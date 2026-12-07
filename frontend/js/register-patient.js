
const form = document.getElementById("patient-form");

const errorMessage = document.getElementById("form-error");

const submitButton = form.querySelector('button[type="submit"]');



/* ========================================
   Date of Birth Restrictions
   ======================================== */

const MAX_AGE_DAYS = 44724;

const today = new Date();

const dobInput = document.getElementById("dob");

const currentDate = new Date(Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
));

const earliestDate = new Date(currentDate);

earliestDate.setUTCDate(
    earliestDate.getUTCDate() - MAX_AGE_DAYS
);

dobInput.max = currentDate.toISOString().slice(0, 10);

dobInput.min = earliestDate.toISOString().slice(0, 10);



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


async function showPatients() {

    const patientList = document.getElementById("patient-list");

    patientList.replaceChildren();

    patientList.textContent = "Loading patients...";

    try {

        const patients = await getPatients();

        patientList.replaceChildren();

        if (patients.length === 0) {

            patientList.textContent = "No patients found.";

            return;
        }

        patients.forEach(patient => {

            const patientCard = document.createElement("div");
            patientCard.className = "patient";

            const details = document.createElement("div");

            const name = document.createElement("strong");
            name.textContent = patient.name;

            const dob = document.createElement("p");
            dob.textContent = `Date of Birth: ${patient.dob}`;

            const profileButton = document.createElement("a");

            profileButton.className = "button";
            profileButton.textContent = "View Profile";

            profileButton.href =
                `patient-profile.html?id=${patient.id}`;

            details.append(name, dob);

            patientCard.append(details, profileButton);

            patientList.appendChild(patientCard);

        });

    } catch (error) {

        patientList.textContent =
            "Unable to load patients. Please check the server.";

        console.error(error);
    }
}


showPatients();

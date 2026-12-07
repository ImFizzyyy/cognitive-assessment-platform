const pages = ["dashboard", "patients", "profile"];

function showPage(pageId) {
    pages.forEach(id => {
        document.getElementById(id).hidden = id !== pageId;
    });
}

const patients = [
    {
        id: 1,
        name: "Demo Patient A",
        dob: "1950-01-10"
    },
    {
        id: 2,
        name: "Demo Patient B",
        dob: "1962-05-20"
    },
    {
        id: 3,
        name: "Demo Patient C",
        dob: "1970-03-15"
    }
];

function showPatients() {
    const patientList = document.getElementById("patient-list");

    patientList.innerHTML = "";

    patients.forEach(patient => {
        const patientCard = document.createElement("div");

        patientCard.className = "patient";

        patientCard.innerHTML = `
            <div>
                <strong>${patient.name}</strong>
                <p>Date of Birth: ${patient.dob}</p>
            </div>
            <button disabled>View Profile</button>
        `;

        patientList.appendChild(patientCard);
    });
}

showPatients();

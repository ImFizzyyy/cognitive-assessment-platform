
const STORAGE_KEY = "cognitiveAssessmentDemoPatients";

const demoPatients = [
    {
        id: 1,
        name: "Demo Patient A",
        dob: "1950-01-10",
        gender: "Male",
        education: "Bachelor's Degree",
        diagnosis: null,
        assessments: []
    },
    {
        id: 2,
        name: "Demo Patient B",
        dob: "1962-05-20",
        gender: "Female",
        education: "High School",
        diagnosis: null,
        assessments: []
    },
    {
        id: 3,
        name: "Demo Patient C",
        dob: "1970-03-15",
        gender: "Male",
        education: "Master's Degree",
        diagnosis: null,
        assessments: []
    }
];


function loadPatients() {

    const storedPatients = localStorage.getItem(STORAGE_KEY);

    if (storedPatients === null) {
        return demoPatients;
    }

    return JSON.parse(storedPatients);
}


function savePatients(updatedPatients) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedPatients)
    );

}


const patients = loadPatients();

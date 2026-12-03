
const API_URL = "http://localhost:8888/api/patients";

let patients = [];
let editingId = null;

// GET - Fetch all patients
async function getPatients() {

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch patients");
        }

        patients = await response.json();

        displayPatients(patients);
        updateStatistics();

    } catch (error) {
        console.error(error);

        document.getElementById("patientTableBody").innerHTML =
            `<tr><td colspan="9">Unable to connect to backend. Please check Spring Boot.</td></tr>`;

        alert("Backend connection failed!");
    }
}

// DISPLAY PATIENTS
function displayPatients(data) {

    const table = document.getElementById("patientTableBody");

    table.innerHTML = "";

    if (data.length === 0) {
        table.innerHTML =
            `<tr><td colspan="9">No patients found.</td></tr>`;
    }

    data.forEach(patient => {

        const row = document.createElement("tr");

        const statusClass = String(patient.patientStatus)
            .toUpperCase()
            .replace(/[^A-Z0-9_-]/g, "");

        const values = [
            patient.id,
            patient.patientName,
            `${patient.age} / ${patient.gender}`,
            patient.phoneNumber,
            patient.disease,
            patient.doctorName,
            patient.roomNumber
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const status = document.createElement("span");

        status.className = "status " + statusClass;
        status.textContent = patient.patientStatus;

        statusCell.appendChild(status);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editPatient(patient.id));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deletePatient(patient.id));

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);
    });

    document.getElementById("patientCount").textContent =
        `Showing ${data.length} patients`;
}

// UPDATE DASHBOARD STATISTICS
function updateStatistics() {

    document.getElementById("totalPatients").textContent =
        patients.length;

    document.getElementById("admittedPatients").textContent =
        patients.filter(p => p.patientStatus === "ADMITTED").length;

    document.getElementById("dischargedPatients").textContent =
        patients.filter(p => p.patientStatus === "DISCHARGED").length;

    document.getElementById("otherPatients").textContent =
        patients.filter(p =>
            p.patientStatus !== "ADMITTED" &&
            p.patientStatus !== "DISCHARGED"
        ).length;
}

// ADD AND UPDATE PATIENT
document.getElementById("patientFormElement")
    .addEventListener("submit", async function(event) {

    event.preventDefault();

    const patient = {

        patientName: document.getElementById("patientName").value,
        age: Number(document.getElementById("age").value),
        gender: document.getElementById("gender").value,
        phoneNumber: document.getElementById("phoneNumber").value,
        disease: document.getElementById("disease").value,
        doctorName: document.getElementById("doctorName").value,
        admissionDate: document.getElementById("admissionDate").value,
        roomNumber: document.getElementById("roomNumber").value,
        patientStatus: document.getElementById("patientStatus").value

    };

    try {

        let response;

        if (editingId === null) {

            // POST - ADD PATIENT
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(patient)
            });

        } else {

            // PUT - UPDATE PATIENT
            response = await fetch(`${API_URL}/${editingId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(patient)
            });

        }

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        alert(editingId === null ?
            "Patient added successfully!" :
            "Patient updated successfully!");

        resetForm();

        getPatients();

    } catch (error) {

        console.error(error);
        alert("Something went wrong! Check backend API.");

    }

});

// EDIT PATIENT
function editPatient(id) {

    const patient = patients.find(p => p.id === id);

    if (!patient) {
        alert("Patient not found!");
        return;
    }

    editingId = id;

    document.getElementById("patientName").value = patient.patientName;
    document.getElementById("age").value = patient.age;
    document.getElementById("gender").value = patient.gender;
    document.getElementById("phoneNumber").value = patient.phoneNumber;
    document.getElementById("disease").value = patient.disease;
    document.getElementById("doctorName").value = patient.doctorName;
    document.getElementById("admissionDate").value = patient.admissionDate;
    document.getElementById("roomNumber").value = patient.roomNumber;
    document.getElementById("patientStatus").value = patient.patientStatus;

    document.getElementById("formTitle").textContent =
        "Update Patient Details";

    document.getElementById("submitBtn").textContent =
        "Update Patient";

    document.getElementById("patientForm").scrollIntoView({
        behavior: "smooth"
    });
}

// DELETE PATIENT
async function deletePatient(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this patient?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Patient deleted successfully!");

        if (editingId === id) {
            resetForm();
        }

        getPatients();

    } catch (error) {

        console.error(error);
        alert("Unable to delete patient!");

    }
}

// CLEAR FORM
function resetForm() {

    document.getElementById("patientFormElement").reset();

    editingId = null;

    document.getElementById("formTitle").textContent =
        "Add New Patient";

    document.getElementById("submitBtn").textContent =
        "+ Add Patient";
}

// SEARCH PATIENTS
document.getElementById("searchInput")
    .addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredPatients = patients.filter(patient => {

        return (
            String(patient.patientName).toLowerCase().includes(searchValue) ||
            String(patient.disease).toLowerCase().includes(searchValue) ||
            String(patient.doctorName).toLowerCase().includes(searchValue) ||
            String(patient.phoneNumber).toLowerCase().includes(searchValue)
        );

    });

    displayPatients(filteredPatients);

});

// LOAD PATIENTS WHEN PAGE OPENS
getPatients();

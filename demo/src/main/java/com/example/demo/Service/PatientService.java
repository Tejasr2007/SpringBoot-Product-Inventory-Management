
package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.PatientDAO;
import com.example.demo.model.PatientEntity;

@Service
public class PatientService {

    private final PatientDAO dao;

    public PatientService(PatientDAO dao) {
        this.dao = dao;
    }

    // Register a new patient
    public PatientEntity addPatient(PatientEntity patient) {

        if (patient.getAge() <= 0) {
            throw new IllegalArgumentException("Age must be greater than zero");
        }

        if (patient.getPatientName() == null ||
            patient.getPatientName().trim().isEmpty()) {
            throw new IllegalArgumentException("Patient name is required");
        }

        return dao.savePatient(patient);
    }

    // Get all patients
    public List<PatientEntity> getAllPatients() {
        return dao.getAllPatients();
    }

    // Get patient by ID
    public PatientEntity getPatientById(int id) {
        return dao.getPatientById(id);
    }

    // Delete patient
    public void deletePatient(int id) {
        dao.deletePatient(id);
    }

    // Update patient
    public PatientEntity updatePatient(int id, PatientEntity patient) {

        if (patient.getAge() <= 0) {
            throw new IllegalArgumentException("Age must be greater than zero");
        }

        if (patient.getPatientName() == null ||
            patient.getPatientName().trim().isEmpty()) {
            throw new IllegalArgumentException("Patient name is required");
        }

        return dao.updatePatient(id, patient);
    }

    // Search patients by doctor
    public List<PatientEntity> getByDoctor(String doctorName) {
        return dao.getByDoctor(doctorName);
    }

    // Search patients by disease
    public List<PatientEntity> getByDisease(String disease) {
        return dao.getByDisease(disease);
    }

    // Search patients by status
    public List<PatientEntity> getByStatus(String status) {
        return dao.getByStatus(status);
    }

    // Search patients above specified age
    public List<PatientEntity> getByAge(int age) {
        return dao.getByAge(age);
    }

}

package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Repository.PatientRepository;
import com.example.demo.model.PatientEntity;

@Component
public class PatientDAO {

    private final PatientRepository repository;

    public PatientDAO(PatientRepository repository) {
        this.repository = repository;
    }

    // Insert a new patient
    public PatientEntity savePatient(PatientEntity patient) {
        return repository.save(patient);
    }

    // Get all patients
    public List<PatientEntity> getAllPatients() {
        return repository.findAll();
    }

    // Get patient by ID
    public PatientEntity getPatientById(int id) {
        return repository.findById(id).orElseThrow();
    }

    // Delete patient by ID
    public void deletePatient(int id) {
        repository.deleteById(id);
    }

    // Update patient
    public PatientEntity updatePatient(int id, PatientEntity patient) {

        PatientEntity oldData = repository.findById(id).orElseThrow();

        oldData.setPatientName(patient.getPatientName());
        oldData.setAge(patient.getAge());
        oldData.setGender(patient.getGender());
        oldData.setPhoneNumber(patient.getPhoneNumber());
        oldData.setDisease(patient.getDisease());
        oldData.setDoctorName(patient.getDoctorName());
        oldData.setAdmissionDate(patient.getAdmissionDate());
        oldData.setRoomNumber(patient.getRoomNumber());
        oldData.setPatientStatus(patient.getPatientStatus());

        return repository.save(oldData);
    }

    // Search patients by doctor
    public List<PatientEntity> getByDoctor(String doctorName) {
        return repository.findByDoctorName(doctorName);
    }

    // Search patients by disease
    public List<PatientEntity> getByDisease(String disease) {
        return repository.findByDisease(disease);
    }

    // Search patients by status
    public List<PatientEntity> getByStatus(String status) {
        return repository.findByPatientStatus(status);
    }

    // Search patients above specified age
    public List<PatientEntity> getByAge(int age) {
        return repository.findByAgeGreaterThan(age);
    }

}
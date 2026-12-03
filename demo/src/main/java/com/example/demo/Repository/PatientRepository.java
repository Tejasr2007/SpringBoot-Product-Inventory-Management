package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.PatientEntity;

public interface PatientRepository extends JpaRepository<PatientEntity, Integer> {

    List<PatientEntity> findByDoctorName(String doctorName);

    List<PatientEntity> findByDisease(String disease);

    List<PatientEntity> findByPatientStatus(String patientStatus);

    List<PatientEntity> findByAgeGreaterThan(int age);

}
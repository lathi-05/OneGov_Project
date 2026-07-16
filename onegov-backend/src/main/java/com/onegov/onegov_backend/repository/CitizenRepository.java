package com.onegov.onegov_backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.onegov.onegov_backend.entity.Citizen;

public interface CitizenRepository extends JpaRepository<Citizen, Long> {

    Optional<Citizen> findByEmail(String email);

    Optional<Citizen> findByAadhaar(String aadhaar);

}
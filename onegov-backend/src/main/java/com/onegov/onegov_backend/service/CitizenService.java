package com.onegov.onegov_backend.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.onegov.onegov_backend.entity.Citizen;
import com.onegov.onegov_backend.repository.CitizenRepository;

@Service
public class CitizenService {

    @Autowired
    private CitizenRepository repository;

    public String register(Citizen citizen) {

        Optional<Citizen> email = repository.findByEmail(citizen.getEmail());

        if (email.isPresent()) {
            return "Email Already Registered";
        }

        Optional<Citizen> aadhaar = repository.findByAadhaar(citizen.getAadhaar());

        if (aadhaar.isPresent()) {
            return "Aadhaar Already Registered";
        }

        repository.save(citizen);

        return "Registration Successful";
    }
    public String login(Citizen citizen) {

    Optional<Citizen> user = repository.findByEmail(citizen.getEmail());

    if (user.isEmpty()) {
        return "Account not found";
    }

    if (!user.get().getPassword().equals(citizen.getPassword())) {
        return "Invalid Password";
    }

    return "Login Successful";
}

}
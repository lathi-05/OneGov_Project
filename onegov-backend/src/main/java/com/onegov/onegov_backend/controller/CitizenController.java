package com.onegov.onegov_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.onegov.onegov_backend.entity.Citizen;
import com.onegov.onegov_backend.service.CitizenService;

@RestController
@RequestMapping("/api/citizens")
@CrossOrigin(origins = "*")
public class CitizenController {

    @Autowired
    private CitizenService service;

    @PostMapping("/register")
    public String register(@RequestBody Citizen citizen) {

        return service.register(citizen);

    }
    @PostMapping("/login")
public String login(@RequestBody Citizen citizen) {
    return service.login(citizen);
}

}
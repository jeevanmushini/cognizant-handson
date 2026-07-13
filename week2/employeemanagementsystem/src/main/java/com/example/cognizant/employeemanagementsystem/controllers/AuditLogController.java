package com.example.cognizant.employeemanagementsystem.controllers;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.cognizant.employeemanagementsystem.secondary.entities.AuditLog;
import com.example.cognizant.employeemanagementsystem.secondary.repositories.AuditLogRepository;

@RestController
@RequestMapping("/auditlogs")
public class AuditLogController {

    @Autowired
    private AuditLogRepository auditLogRepository;

    @PostMapping
    public AuditLog createLog(@RequestBody AuditLog log) {
        if (log.getTimestamp() == null) {
            log.setTimestamp(LocalDateTime.now());
        }
        return auditLogRepository.save(log);
    }

    @GetMapping
    public List<AuditLog> getLogs() {
        return auditLogRepository.findAll();
    }
}

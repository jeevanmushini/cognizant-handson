package com.example.cognizant.employeemanagementsystem.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.cognizant.employeemanagementsystem.entities.Employee;
import com.example.cognizant.employeemanagementsystem.services.EmployeeBatchService;

@RestController
@RequestMapping("/employees/batch")
public class BatchEmployeeController {

    @Autowired
    private EmployeeBatchService batchService;

    @PostMapping
    public String saveEmployeesInBatch(@RequestBody List<Employee> employees) {
        batchService.saveAllInBatch(employees);
        return "Batch saved successfully!";
    }
}

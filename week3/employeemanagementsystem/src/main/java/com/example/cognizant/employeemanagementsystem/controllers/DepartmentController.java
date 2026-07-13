package com.example.cognizant.employeemanagementsystem.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.cognizant.employeemanagementsystem.entities.Department;
import com.example.cognizant.employeemanagementsystem.repositories.DepartmentRepository;

@RestController
@RequestMapping("/departments")
public class DepartmentController {

    @Autowired
private DepartmentRepository repository;

@PostMapping
public Department createDepartment(@RequestBody Department department) {
    return repository.save(department);
}

@GetMapping
public List<Department> getDepartments() {
    return repository.findAll();
}

@GetMapping("/{id}")
public Department getDepartment(@PathVariable Long id) {
    return repository.findById(id).orElse(null);
}

@PutMapping("/{id}")
public Department updateDepartment(@PathVariable Long id,
                                   @RequestBody Department department) {

    department.setId(id);

    return repository.save(department);
}

@DeleteMapping("/{id}")
public void deleteDepartment(@PathVariable Long id) {
    repository.deleteById(id);
}
}

package com.cognizant.springlearn.model;

import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class Employee {

    private static final Logger LOGGER = LoggerFactory.getLogger(Employee.class);

    private int id;
    private String name;
    private double salary;
    private boolean permanent;
    private String dateOfBirth;
    private Department department;
    private List<Skill> skills;

    public Employee() {
        LOGGER.debug("Inside Employee Constructor.");
    }

    public int getId() {
        LOGGER.debug("Getting employee id: {}", id);
        return id;
    }

    public void setId(int id) {
        LOGGER.debug("Setting employee id: {}", id);
        this.id = id;
    }

    public String getName() {
        LOGGER.debug("Getting employee name: {}", name);
        return name;
    }

    public void setName(String name) {
        LOGGER.debug("Setting employee name: {}", name);
        this.name = name;
    }

    public double getSalary() {
        LOGGER.debug("Getting employee salary: {}", salary);
        return salary;
    }

    public void setSalary(double salary) {
        LOGGER.debug("Setting employee salary: {}", salary);
        this.salary = salary;
    }

    public boolean isPermanent() {
        LOGGER.debug("Getting employee permanent: {}", permanent);
        return permanent;
    }

    public void setPermanent(boolean permanent) {
        LOGGER.debug("Setting employee permanent: {}", permanent);
        this.permanent = permanent;
    }

    public String getDateOfBirth() {
        LOGGER.debug("Getting employee dateOfBirth: {}", dateOfBirth);
        return dateOfBirth;
    }

    public void setDateOfBirth(String dateOfBirth) {
        LOGGER.debug("Setting employee dateOfBirth: {}", dateOfBirth);
        this.dateOfBirth = dateOfBirth;
    }

    public Department getDepartment() {
        LOGGER.debug("Getting employee department: {}", department);
        return department;
    }

    public void setDepartment(Department department) {
        LOGGER.debug("Setting employee department: {}", department);
        this.department = department;
    }

    public List<Skill> getSkills() {
        LOGGER.debug("Getting employee skills: {}", skills);
        return skills;
    }

    public void setSkills(List<Skill> skills) {
        LOGGER.debug("Setting employee skills: {}", skills);
        this.skills = skills;
    }

    @Override
    public String toString() {
        return "Employee[id=" + id + ", name=" + name + ", salary=" + salary + ", permanent=" + permanent
                + ", dateOfBirth=" + dateOfBirth + ", department=" + department + ", skills=" + skills + "]";
    }
}

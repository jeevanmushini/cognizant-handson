package com.cognizant.springlearn.model;

import java.util.List;
import javax.validation.Valid;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;
import com.fasterxml.jackson.annotation.JsonFormat;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class Employee {

    private static final Logger LOGGER = LoggerFactory.getLogger(Employee.class);

    @NotNull
    private Integer id;

    @NotNull
    @NotBlank
    @Size(min = 1, max = 30)
    private String name;

    @NotNull
    @Min(0)
    private Double salary;

    @NotNull
    private Boolean permanent;

    @NotNull
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd/MM/yyyy")
    private String dateOfBirth;

    @NotNull
    @Valid
    private Department department;

    @NotNull
    @Valid
    private List<Skill> skills;

    public Employee() {
        LOGGER.debug("Inside Employee Constructor.");
    }

    public Integer getId() {
        LOGGER.debug("Getting employee id: {}", id);
        return id;
    }

    public void setId(Integer id) {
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

    public Double getSalary() {
        LOGGER.debug("Getting employee salary: {}", salary);
        return salary;
    }

    public void setSalary(Double salary) {
        LOGGER.debug("Setting employee salary: {}", salary);
        this.salary = salary;
    }

    public Boolean getPermanent() {
        LOGGER.debug("Getting employee permanent: {}", permanent);
        return permanent;
    }

    public void setPermanent(Boolean permanent) {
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

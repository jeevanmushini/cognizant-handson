package com.cognizant.springlearn.dao;

import java.util.ArrayList;
import java.util.List;
import com.cognizant.springlearn.model.Employee;
import com.cognizant.springlearn.service.exception.EmployeeNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.stereotype.Repository;

@Repository
public class EmployeeDao {

    private static final Logger LOGGER = LoggerFactory.getLogger(EmployeeDao.class);
    private static List<Employee> EMPLOYEE_LIST = new ArrayList<>();

    @SuppressWarnings("unchecked")
    public EmployeeDao() {
        LOGGER.info("START");
        ApplicationContext context = new ClassPathXmlApplicationContext("employee.xml");
        EMPLOYEE_LIST = context.getBean("employeeList", List.class);
        LOGGER.debug("EMPLOYEE_LIST initialized: {}", EMPLOYEE_LIST);
        LOGGER.info("END");
    }

    public List<Employee> getAllEmployees() {
        LOGGER.info("START");
        LOGGER.info("END");
        return EMPLOYEE_LIST;
    }

    public void updateEmployee(Employee employee) throws EmployeeNotFoundException {
        LOGGER.info("START");
        Employee existing = EMPLOYEE_LIST.stream()
                .filter(e -> e.getId() == employee.getId())
                .findFirst()
                .orElseThrow(EmployeeNotFoundException::new);
        existing.setName(employee.getName());
        existing.setSalary(employee.getSalary());
        existing.setPermanent(employee.getPermanent());
        existing.setDateOfBirth(employee.getDateOfBirth());
        existing.setDepartment(employee.getDepartment());
        existing.setSkills(employee.getSkills());
        LOGGER.debug("Updated employee: {}", existing);
        LOGGER.info("END");
    }

    public void deleteEmployee(int id) throws EmployeeNotFoundException {
        LOGGER.info("START");
        Employee existing = EMPLOYEE_LIST.stream()
                .filter(e -> e.getId() == id)
                .findFirst()
                .orElseThrow(EmployeeNotFoundException::new);
        EMPLOYEE_LIST.remove(existing);
        LOGGER.debug("Deleted employee with ID: {}", id);
        LOGGER.info("END");
    }
}

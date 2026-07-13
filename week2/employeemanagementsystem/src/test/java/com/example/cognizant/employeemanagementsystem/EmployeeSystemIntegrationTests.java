package com.example.cognizant.employeemanagementsystem;

import static org.junit.jupiter.api.Assertions.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;

import com.example.cognizant.employeemanagementsystem.entities.Department;
import com.example.cognizant.employeemanagementsystem.entities.Employee;
import com.example.cognizant.employeemanagementsystem.repositories.DepartmentRepository;
import com.example.cognizant.employeemanagementsystem.repositories.EmployeeRepository;
import com.example.cognizant.employeemanagementsystem.repositories.EmployeeProjection;
import com.example.cognizant.employeemanagementsystem.dto.EmployeeDto;
import com.example.cognizant.employeemanagementsystem.secondary.entities.AuditLog;
import com.example.cognizant.employeemanagementsystem.secondary.repositories.AuditLogRepository;
import com.example.cognizant.employeemanagementsystem.services.EmployeeBatchService;

@SpringBootTest
public class EmployeeSystemIntegrationTests {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @Autowired
    private EmployeeBatchService batchService;

    @Test
    public void testCompleteSystemFlow() {
        Department dept = new Department();
        dept.setName("Engineering");
        dept = departmentRepository.save(dept);
        assertNotNull(dept.getId());
        assertNotNull(dept.getCreatedDate());
        assertEquals("system", dept.getCreatedBy());

        Employee emp1 = new Employee();
        emp1.setName("Alice");
        emp1.setEmail("alice@example.com");
        emp1.setDepartment(dept);
        emp1 = employeeRepository.save(emp1);
        assertNotNull(emp1.getId());
        assertNotNull(emp1.getCreatedDate());
        assertEquals("system", emp1.getCreatedBy());

        Employee emp2 = new Employee();
        emp2.setName("Bob");
        emp2.setEmail("bob@example.com");
        emp2.setDepartment(dept);
        employeeRepository.save(emp2);

        Department foundDept = departmentRepository.findByName("Engineering");
        assertNotNull(foundDept);
        assertEquals("Engineering", foundDept.getName());

        Employee foundEmp = employeeRepository.findByEmailQuery("alice@example.com");
        assertNotNull(foundEmp);
        assertEquals("Alice", foundEmp.getName());

        List<Employee> deptEmps = employeeRepository.findByDepartmentNameQuery("Engineering");
        assertEquals(2, deptEmps.size());

        Employee namedEmp = employeeRepository.findByEmailNamed("alice@example.com");
        assertNotNull(namedEmp);

        Page<Employee> page = employeeRepository.findByNameContainingIgnoreCase("A", PageRequest.of(0, 5));
        assertTrue(page.getTotalElements() >= 1);

        List<EmployeeProjection> projections = employeeRepository.findProjectionByDepartmentId(dept.getId());
        assertFalse(projections.isEmpty());
        assertNotNull(projections.get(0).getFullNameAndEmail());

        List<EmployeeDto> dtos = employeeRepository.findDtosByDepartmentName("Engineering");
        assertFalse(dtos.isEmpty());
        assertEquals("Alice", dtos.get(0).getName());

        AuditLog log = new AuditLog();
        log.setAction("TEST_ACTION");
        log.setTimestamp(LocalDateTime.now());
        log = auditLogRepository.save(log);
        assertNotNull(log.getId());
        assertEquals("TEST_ACTION", log.getAction());

        List<Employee> batchEmployees = new ArrayList<>();
        for (int i = 0; i < 5; i++) {
            Employee be = new Employee();
            be.setName("BatchEmp" + i);
            be.setEmail("batch" + i + "@example.com");
            be.setDepartment(dept);
            batchEmployees.add(be);
        }
        batchService.saveAllInBatch(batchEmployees);
        Employee batchFound = employeeRepository.findByEmail("batch3@example.com");
        assertNotNull(batchFound);
        assertEquals("BatchEmp3", batchFound.getName());
    }
}

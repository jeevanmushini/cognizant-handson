package com.example.cognizant.employeemanagementsystem.repositories;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.cognizant.employeemanagementsystem.entities.Employee;
import com.example.cognizant.employeemanagementsystem.dto.EmployeeDto;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    List<Employee> findByDepartmentId(Long departmentId);

    List<Employee> findByNameContainingIgnoreCase(String name);

    Employee findByEmail(String email);

    @Query("SELECT e FROM Employee e WHERE e.email = :email")
    Employee findByEmailQuery(@Param("email") String email);

    @Query("SELECT e FROM Employee e WHERE e.department.name = :deptName")
    List<Employee> findByDepartmentNameQuery(@Param("deptName") String deptName);

    Employee findByEmailNamed(@Param("email") String email);

    List<Employee> findByDepartmentIdNamed(@Param("deptId") Long deptId);

    Page<Employee> findByNameContainingIgnoreCase(String name, Pageable pageable);

    List<EmployeeProjection> findProjectionByDepartmentId(Long departmentId);

    @Query("SELECT new com.example.cognizant.employeemanagementsystem.dto.EmployeeDto(e.id, e.name, e.email) FROM Employee e WHERE e.department.name = :deptName")
    List<EmployeeDto> findDtosByDepartmentName(@Param("deptName") String deptName);
}

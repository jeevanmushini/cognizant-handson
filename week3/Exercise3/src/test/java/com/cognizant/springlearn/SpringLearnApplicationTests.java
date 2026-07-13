package com.cognizant.springlearn;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import com.cognizant.springlearn.controller.EmployeeController;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
public class SpringLearnApplicationTests {

    @Autowired
    private EmployeeController employeeController;

    @Test
    public void contextLoads() {
        assertNotNull(employeeController);
    }
}

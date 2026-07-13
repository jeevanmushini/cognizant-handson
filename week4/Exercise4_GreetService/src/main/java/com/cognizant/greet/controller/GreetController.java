package com.cognizant.greet.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Greet Controller - Provides a simple greeting endpoint.
 * Exercise 4: Greet Microservice (Mandatory)
 * Endpoint: GET /greet
 *
 * This microservice is used as the target service for the API Gateway.
 * Access via API Gateway: http://localhost:9090/greet-service/greet
 * Direct access: http://localhost:8082/greet
 */
@RestController
public class GreetController {

    /**
     * Returns a Hello World greeting message.
     *
     * @return greeting string
     */
    @GetMapping("/greet")
    public String greet() {
        return "Hello World";
    }
}

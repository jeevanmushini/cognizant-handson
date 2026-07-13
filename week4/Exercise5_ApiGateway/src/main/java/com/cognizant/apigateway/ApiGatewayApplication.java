package com.cognizant.apigateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

/**
 * API Gateway Application.
 * Exercise 5 - Mandatory
 *
 * Routes requests to microservices registered with Eureka Discovery Server.
 * Includes a global LogFilter that logs all incoming requests.
 *
 * Access greet-service via: http://localhost:9090/greet-service/greet
 */
@SpringBootApplication
@EnableDiscoveryClient
public class ApiGatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }
}

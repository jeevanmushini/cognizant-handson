package com.cognizant.loan.controller;

import com.cognizant.loan.model.Loan;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/**
 * Loan Controller - Provides REST API to get loan account details.
 * Exercise 2: Loan Microservice (Mandatory)
 * Endpoint: GET /loans/{number}
 */
@RestController
public class LoanController {

    /**
     * Get loan details by loan account number.
     * Returns a dummy loan account without any backend connectivity.
     *
     * @param number the loan account number
     * @return Loan object with dummy data
     */
    @GetMapping("/loans/{number}")
    public Loan getLoan(@PathVariable String number) {
        // Dummy response without backend connectivity as per exercise requirements
        return new Loan("H00987987972342", "car", 400000, 3258, 18);
    }
}

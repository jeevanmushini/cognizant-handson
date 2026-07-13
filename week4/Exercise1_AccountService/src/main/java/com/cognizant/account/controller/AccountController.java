package com.cognizant.account.controller;

import com.cognizant.account.model.Account;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/**
 * Account Controller - Provides REST API to get account details.
 * Exercise 1: Account Microservice (Mandatory)
 * Endpoint: GET /accounts/{number}
 */
@RestController
public class AccountController {

    /**
     * Get account details by account number.
     * Returns a dummy account without any backend connectivity.
     *
     * @param number the account number
     * @return Account object with dummy data
     */
    @GetMapping("/accounts/{number}")
    public Account getAccount(@PathVariable String number) {
        // Dummy response without backend connectivity as per exercise requirements
        return new Account("00987987973432", "savings", 234343);
    }
}

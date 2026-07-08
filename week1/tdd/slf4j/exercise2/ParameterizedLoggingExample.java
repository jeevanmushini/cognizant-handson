package tdd.slf4j.exercise2;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class ParameterizedLoggingExample {
    private static final Logger logger = LoggerFactory.getLogger(ParameterizedLoggingExample.class);

    public static void main(String[] args) {
        String username = "John";
        int userId = 42;
        double accountBalance = 1500.75;

        logger.info("User {} logged in with ID {}", username, userId);
        logger.debug("Account balance for user {} is {}", username, accountBalance);
        logger.warn("User {} has low balance: {}", username, accountBalance);
        logger.error("Failed to process transaction for user {} with ID {}", username, userId);
    }
}

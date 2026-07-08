package tdd.junit.exercise4;

import org.junit.Before;
import org.junit.After;
import org.junit.Test;
import static org.junit.Assert.assertEquals;

public class BankAccountTest {

    private BankAccount account;

    @Before
    public void setUp() {
        account = new BankAccount(100.0);
    }

    @After
    public void tearDown() {
        account = null;
    }

    @Test
    public void testDeposit() {
        double depositAmount = 50.0;

        account.deposit(depositAmount);

        assertEquals(150.0, account.getBalance(), 0.0001);
    }

    @Test
    public void testWithdraw() {
        double withdrawalAmount = 30.0;

        account.withdraw(withdrawalAmount);

        assertEquals(70.0, account.getBalance(), 0.0001);
    }
}

SET SERVEROUTPUT ON;

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Loans CASCADE CONSTRAINTS';
    DBMS_OUTPUT.PUT_LINE('Table Loans dropped.');
EXCEPTION
    WHEN OTHERS THEN NULL;
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Transactions CASCADE CONSTRAINTS';
    DBMS_OUTPUT.PUT_LINE('Table Transactions dropped.');
EXCEPTION
    WHEN OTHERS THEN NULL;
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Accounts CASCADE CONSTRAINTS';
    DBMS_OUTPUT.PUT_LINE('Table Accounts dropped.');
EXCEPTION
    WHEN OTHERS THEN NULL;
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Customers CASCADE CONSTRAINTS';
    DBMS_OUTPUT.PUT_LINE('Table Customers dropped.');
EXCEPTION
    WHEN OTHERS THEN NULL;
END;
/

CREATE TABLE Customers (
    CustomerID NUMBER PRIMARY KEY,
    Name VARCHAR2(100),
    DOB DATE,
    Balance NUMBER,
    LastModified DATE
);

CREATE TABLE Accounts (
    AccountID NUMBER PRIMARY KEY,
    CustomerID NUMBER,
    AccountType VARCHAR2(20),
    Balance NUMBER,
    LastModified DATE,
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

CREATE TABLE Transactions (
    TransactionID NUMBER PRIMARY KEY,
    AccountID NUMBER,
    TransactionDate DATE,
    Amount NUMBER,
    TransactionType VARCHAR2(10),
    FOREIGN KEY (AccountID) REFERENCES Accounts(AccountID)
);

CREATE TABLE Loans (
    LoanID NUMBER PRIMARY KEY,
    CustomerID NUMBER,
    LoanAmount NUMBER,
    InterestRate NUMBER,
    StartDate DATE,
    EndDate DATE,
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (1, 'John Doe', TO_DATE('1985-05-15', 'YYYY-MM-DD'), 12000, SYSDATE);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (2, 'Jane Smith', TO_DATE('1990-07-20', 'YYYY-MM-DD'), 5000, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (101, 1, 'Savings', 12000, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (102, 2, 'Checking', 5000, SYSDATE);

INSERT INTO Transactions (TransactionID, AccountID, TransactionDate, Amount, TransactionType)
VALUES (1, 101, SYSDATE, 150, 'Deposit');

INSERT INTO Transactions (TransactionID, AccountID, TransactionDate, Amount, TransactionType)
VALUES (2, 102, SYSDATE - 2, 50, 'Withdrawal');

INSERT INTO Transactions (TransactionID, AccountID, TransactionDate, Amount, TransactionType)
VALUES (3, 101, ADD_MONTHS(SYSDATE, -1), 300, 'Deposit');

INSERT INTO Loans (LoanID, CustomerID, LoanAmount, InterestRate, StartDate, EndDate)
VALUES (301, 1, 15000, 7.5, SYSDATE - 100, SYSDATE + 500);

INSERT INTO Loans (LoanID, CustomerID, LoanAmount, InterestRate, StartDate, EndDate)
VALUES (302, 2, 8000, 6.0, SYSDATE - 50, SYSDATE + 200);

COMMIT;

DECLARE

    CURSOR c_monthly_statements IS
        SELECT c.CustomerID,
               c.Name AS CustomerName,
               a.AccountID,
               t.TransactionID,
               t.TransactionDate,
               t.Amount,
               t.TransactionType
        FROM Transactions t
        JOIN Accounts a ON t.AccountID = a.AccountID
        JOIN Customers c ON a.CustomerID = c.CustomerID
        WHERE t.TransactionDate >= TRUNC(SYSDATE, 'MM')
          AND t.TransactionDate < ADD_MONTHS(TRUNC(SYSDATE, 'MM'), 1);

    r_stmt c_monthly_statements%ROWTYPE;
BEGIN
    DBMS_OUTPUT.PUT_LINE('--- SCENARIO 1: Generating Monthly Statements for Current Month ---');

    OPEN c_monthly_statements;
    LOOP
        FETCH c_monthly_statements INTO r_stmt;
        EXIT WHEN c_monthly_statements%NOTFOUND;

        DBMS_OUTPUT.PUT_LINE('Statement -> Customer: ' || r_stmt.CustomerName || ' (ID: ' || r_stmt.CustomerID ||
                             ') | Account: ' || r_stmt.AccountID || ' | Trans ID: ' || r_stmt.TransactionID ||
                             ' | Date: ' || TO_CHAR(r_stmt.TransactionDate, 'YYYY-MM-DD') ||
                             ' | Type: ' || r_stmt.TransactionType || ' | Amount: $' || r_stmt.Amount);
    END LOOP;
    CLOSE c_monthly_statements;
END;
/

DECLARE

    v_annual_fee CONSTANT NUMBER := 25.00;

    CURSOR c_apply_annual_fee IS
        SELECT AccountID, Balance
        FROM Accounts
        FOR UPDATE OF Balance;

    r_acc c_apply_annual_fee%ROWTYPE;
BEGIN
    DBMS_OUTPUT.PUT_LINE('--- SCENARIO 2: Applying Annual Maintenance Fee ---');

    OPEN c_apply_annual_fee;
    LOOP
        FETCH c_apply_annual_fee INTO r_acc;
        EXIT WHEN c_apply_annual_fee%NOTFOUND;

        UPDATE Accounts
        SET Balance = Balance - v_annual_fee,
            LastModified = SYSDATE
        WHERE CURRENT OF c_apply_annual_fee;

        DBMS_OUTPUT.PUT_LINE('Account ' || r_acc.AccountID || ': Deducted $' || v_annual_fee ||
                             ' | Old Balance: $' || r_acc.Balance ||
                             ' | New Balance: $' || (r_acc.Balance - v_annual_fee));
    END LOOP;
    CLOSE c_apply_annual_fee;
    COMMIT;
END;
/

DECLARE

    CURSOR c_update_loan_rates IS
        SELECT l.LoanID, l.InterestRate, c.Name, c.Balance
        FROM Loans l
        JOIN Customers c ON l.CustomerID = c.CustomerID
        FOR UPDATE OF l.InterestRate;

    r_loan c_update_loan_rates%ROWTYPE;
    v_new_rate NUMBER;
BEGIN
    DBMS_OUTPUT.PUT_LINE('--- SCENARIO 3: Updating Loan Interest Rates (New Policy) ---');

    OPEN c_update_loan_rates;
    LOOP
        FETCH c_update_loan_rates INTO r_loan;
        EXIT WHEN c_update_loan_rates%NOTFOUND;

        IF r_loan.Balance > 10000 THEN
            v_new_rate := r_loan.InterestRate - 0.5;
            DBMS_OUTPUT.PUT_LINE('Loan #' || r_loan.LoanID || ' (' || r_loan.Name || '): Balance > $10K. Rate decreased from ' ||
                                 r_loan.InterestRate || '% to ' || v_new_rate || '%');
        ELSE
            v_new_rate := r_loan.InterestRate + 0.25;
            DBMS_OUTPUT.PUT_LINE('Loan #' || r_loan.LoanID || ' (' || r_loan.Name || '): Balance <= $10K. Rate increased from ' ||
                                 r_loan.InterestRate || '% to ' || v_new_rate || '%');
        END IF;

        UPDATE Loans
        SET InterestRate = v_new_rate
        WHERE CURRENT OF c_update_loan_rates;
    END LOOP;
    CLOSE c_update_loan_rates;
    COMMIT;
END;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('--- FINAL TABLE STATES ---');
END;
/
SELECT AccountID, Balance FROM Accounts;
SELECT LoanID, CustomerID, InterestRate FROM Loans;

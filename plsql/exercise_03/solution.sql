SET SERVEROUTPUT ON;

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

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Employees CASCADE CONSTRAINTS';
    DBMS_OUTPUT.PUT_LINE('Table Employees dropped.');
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

CREATE TABLE Employees (
    EmployeeID NUMBER PRIMARY KEY,
    Name VARCHAR2(100),
    Position VARCHAR2(50),
    Salary NUMBER,
    Department VARCHAR2(50),
    HireDate DATE
);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (1, 'John Doe', TO_DATE('1985-05-15', 'YYYY-MM-DD'), 1000, SYSDATE);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (2, 'Jane Smith', TO_DATE('1990-07-20', 'YYYY-MM-DD'), 1500, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (101, 1, 'Savings', 1000, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (102, 2, 'Checking', 1500, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (103, 2, 'Savings', 2000, SYSDATE);

INSERT INTO Employees (EmployeeID, Name, Position, Salary, Department, HireDate)
VALUES (1, 'Alice Johnson', 'Manager', 70000, 'HR', TO_DATE('2015-06-15', 'YYYY-MM-DD'));

INSERT INTO Employees (EmployeeID, Name, Position, Salary, Department, HireDate)
VALUES (2, 'Bob Brown', 'Developer', 60000, 'IT', TO_DATE('2017-03-20', 'YYYY-MM-DD'));

INSERT INTO Employees (EmployeeID, Name, Position, Salary, Department, HireDate)
VALUES (3, 'Charlie Miller', 'Analyst', 55000, 'IT', TO_DATE('2019-08-10', 'YYYY-MM-DD'));

COMMIT;

CREATE OR REPLACE PROCEDURE ProcessMonthlyInterest IS
    v_updated_count NUMBER := 0;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Running ProcessMonthlyInterest...');

    UPDATE Accounts
    SET Balance = Balance * 1.01,
        LastModified = SYSDATE
    WHERE AccountType = 'Savings';

    v_updated_count := SQL%ROWCOUNT;
    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Monthly interest of 1% successfully applied to ' || v_updated_count || ' Savings accounts.');

EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Error in ProcessMonthlyInterest: ' || SQLERRM);
END ProcessMonthlyInterest;
/

CREATE OR REPLACE PROCEDURE UpdateEmployeeBonus (
    p_department IN VARCHAR2,
    p_bonus_pct  IN NUMBER
) IS
    v_affected NUMBER := 0;
    e_invalid_pct EXCEPTION;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Running UpdateEmployeeBonus for Department: ' || p_department || ' with ' || p_bonus_pct || '% bonus...');

    IF p_bonus_pct IS NULL OR p_bonus_pct < 0 THEN
        RAISE e_invalid_pct;
    END IF;

    UPDATE Employees
    SET Salary = Salary * (1 + (p_bonus_pct / 100))
    WHERE Department = p_department;

    v_affected := SQL%ROWCOUNT;
    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Successfully added ' || p_bonus_pct || '% bonus to ' || v_affected || ' employees in ' || p_department || '.');

EXCEPTION
    WHEN e_invalid_pct THEN
        DBMS_OUTPUT.PUT_LINE('Error: Bonus percentage cannot be negative or null.');
    WHEN OTHERS THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Error in UpdateEmployeeBonus: ' || SQLERRM);
END UpdateEmployeeBonus;
/

CREATE OR REPLACE PROCEDURE TransferFunds (
    p_from_account IN NUMBER,
    p_to_account   IN NUMBER,
    p_amount       IN NUMBER
) IS
    v_from_balance NUMBER;
    v_to_exists    NUMBER;

    e_insufficient_funds EXCEPTION;
    e_invalid_amount     EXCEPTION;
    e_dest_not_found     EXCEPTION;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Running TransferFunds of $' || p_amount || ' from Account ' || p_from_account || ' to Account ' || p_to_account || '...');

    IF p_amount <= 0 THEN
        RAISE e_invalid_amount;
    END IF;

    BEGIN
        SELECT Balance INTO v_from_balance
        FROM Accounts
        WHERE AccountID = p_from_account
        FOR UPDATE;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE_APPLICATION_ERROR(-20002, 'Source account ' || p_from_account || ' does not exist.');
    END;

    SELECT COUNT(*) INTO v_to_exists
    FROM Accounts
    WHERE AccountID = p_to_account;

    IF v_to_exists = 0 THEN
        RAISE e_dest_not_found;
    END IF;

    IF v_from_balance < p_amount THEN
        RAISE e_insufficient_funds;
    END IF;

    UPDATE Accounts
    SET Balance = Balance - p_amount,
        LastModified = SYSDATE
    WHERE AccountID = p_from_account;

    UPDATE Accounts
    SET Balance = Balance + p_amount,
        LastModified = SYSDATE
    WHERE AccountID = p_to_account;

    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Transfer of $' || p_amount || ' from ' || p_from_account || ' to ' || p_to_account || ' completed successfully.');

EXCEPTION
    WHEN e_invalid_amount THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer failed: Amount must be greater than zero.');
    WHEN e_dest_not_found THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer failed: Destination account ' || p_to_account || ' does not exist.');
    WHEN e_insufficient_funds THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer failed: Insufficient balance in Account ' || p_from_account ||
                             ' (Current Balance: $' || v_from_balance || ').');
    WHEN OTHERS THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer failed due to unexpected error: ' || SQLERRM);
END TransferFunds;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 1: ProcessMonthlyInterest ===');
    DBMS_OUTPUT.PUT_LINE('Balances before interest:');
    FOR r IN (SELECT AccountID, AccountType, Balance FROM Accounts WHERE AccountType = 'Savings') LOOP
        DBMS_OUTPUT.PUT_LINE('Acc #' || r.AccountID || ' (' || r.AccountType || '): $' || r.Balance);
    END LOOP;

    ProcessMonthlyInterest;

    DBMS_OUTPUT.PUT_LINE('Balances after interest:');
    FOR r IN (SELECT AccountID, AccountType, Balance FROM Accounts WHERE AccountType = 'Savings') LOOP
        DBMS_OUTPUT.PUT_LINE('Acc #' || r.AccountID || ' (' || r.AccountType || '): $' || r.Balance);
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 2: UpdateEmployeeBonus ===');
    DBMS_OUTPUT.PUT_LINE('Salaries before bonus:');
    FOR r IN (SELECT EmployeeID, Name, Salary, Department FROM Employees WHERE Department = 'IT') LOOP
        DBMS_OUTPUT.PUT_LINE(r.Name || ' (' || r.Department || '): $' || r.Salary);
    END LOOP;

    UpdateEmployeeBonus('IT', 10);

    DBMS_OUTPUT.PUT_LINE('Salaries after bonus:');
    FOR r IN (SELECT EmployeeID, Name, Salary, Department FROM Employees WHERE Department = 'IT') LOOP
        DBMS_OUTPUT.PUT_LINE(r.Name || ' (' || r.Department || '): $' || r.Salary);
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 3: TransferFunds ===');

    TransferFunds(103, 102, 500);

    TransferFunds(101, 102, 5000);
END;
/

SELECT AccountID, CustomerID, AccountType, Balance FROM Accounts;

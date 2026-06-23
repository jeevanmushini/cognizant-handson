SET SERVEROUTPUT ON;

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

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Employees CASCADE CONSTRAINTS';
    DBMS_OUTPUT.PUT_LINE('Table Employees dropped.');
EXCEPTION
    WHEN OTHERS THEN NULL;
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP SEQUENCE seq_transaction_id';
    DBMS_OUTPUT.PUT_LINE('Sequence seq_transaction_id dropped.');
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

CREATE TABLE Employees (
    EmployeeID NUMBER PRIMARY KEY,
    Name VARCHAR2(100),
    Position VARCHAR2(50),
    Salary NUMBER,
    Department VARCHAR2(50),
    HireDate DATE
);

CREATE SEQUENCE seq_transaction_id START WITH 1 INCREMENT BY 1;

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (1, 'John Doe', TO_DATE('1985-05-15', 'YYYY-MM-DD'), 1000, SYSDATE);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (2, 'Jane Smith', TO_DATE('1990-07-20', 'YYYY-MM-DD'), 1500, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (101, 1, 'Savings', 1000, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (102, 2, 'Checking', 1500, SYSDATE);

INSERT INTO Employees (EmployeeID, Name, Position, Salary, Department, HireDate)
VALUES (1, 'Alice Johnson', 'Manager', 70000, 'HR', TO_DATE('2015-06-15', 'YYYY-MM-DD'));

INSERT INTO Employees (EmployeeID, Name, Position, Salary, Department, HireDate)
VALUES (2, 'Bob Brown', 'Developer', 60000, 'IT', TO_DATE('2017-03-20', 'YYYY-MM-DD'));

COMMIT;

CREATE OR REPLACE PROCEDURE SafeTransferFunds (
    p_from_account IN NUMBER,
    p_to_account   IN NUMBER,
    p_amount       IN NUMBER
) IS
    v_from_balance NUMBER;
    v_to_balance   NUMBER;

    e_insufficient_funds EXCEPTION;
    e_same_account       EXCEPTION;
    e_invalid_amount     EXCEPTION;
    e_account_not_found  EXCEPTION;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Attempting transfer of $' || p_amount || ' from Account ' || p_from_account || ' to Account ' || p_to_account || '...');

    IF p_amount <= 0 THEN
        RAISE e_invalid_amount;
    END IF;

    IF p_from_account = p_to_account THEN
        RAISE e_same_account;
    END IF;

    BEGIN
        SELECT Balance INTO v_from_balance FROM Accounts WHERE AccountID = p_from_account FOR UPDATE;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE e_account_not_found;
    END;

    BEGIN
        SELECT Balance INTO v_to_balance FROM Accounts WHERE AccountID = p_to_account FOR UPDATE;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE e_account_not_found;
    END;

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

    INSERT INTO Transactions (TransactionID, AccountID, TransactionDate, Amount, TransactionType)
    VALUES (seq_transaction_id.NEXTVAL, p_from_account, SYSDATE, p_amount, 'Withdrawal');

    INSERT INTO Transactions (TransactionID, AccountID, TransactionDate, Amount, TransactionType)
    VALUES (seq_transaction_id.NEXTVAL, p_to_account, SYSDATE, p_amount, 'Deposit');

    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Transfer successful.');

EXCEPTION
    WHEN e_invalid_amount THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer Failed: Transfer amount must be positive.');
    WHEN e_same_account THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer Failed: Source and destination accounts cannot be the same.');
    WHEN e_account_not_found THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer Failed: One or both accounts do not exist.');
    WHEN e_insufficient_funds THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer Failed: Insufficient funds in Account ' || p_from_account ||
                             ' (Current Balance: $' || v_from_balance || ').');
    WHEN OTHERS THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Transfer Failed: Unexpected error: ' || SQLERRM);
END SafeTransferFunds;
/

CREATE OR REPLACE PROCEDURE UpdateSalary (
    p_emp_id     IN NUMBER,
    p_percentage IN NUMBER
) IS
    v_old_salary NUMBER;
    v_new_salary NUMBER;

    e_invalid_percentage EXCEPTION;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Attempting to update salary for Employee ID ' || p_emp_id || ' by ' || p_percentage || '%...');

    IF p_percentage < -100 THEN
        RAISE e_invalid_percentage;
    END IF;

    SELECT Salary INTO v_old_salary
    FROM Employees
    WHERE EmployeeID = p_emp_id;

    v_new_salary := v_old_salary * (1 + (p_percentage / 100));

    UPDATE Employees
    SET Salary = v_new_salary
    WHERE EmployeeID = p_emp_id;

    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Salary updated successfully. Old: $' || v_old_salary || ' | New: $' || v_new_salary);

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        DBMS_OUTPUT.PUT_LINE('Error: Employee with ID ' || p_emp_id || ' not found. No updates performed.');
    WHEN e_invalid_percentage THEN
        DBMS_OUTPUT.PUT_LINE('Error: Invalid percentage value. Salary cannot be reduced by more than 100%.');
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Error: Unexpected database error: ' || SQLERRM);
END UpdateSalary;
/

CREATE OR REPLACE PROCEDURE AddNewCustomer (
    p_cust_id IN NUMBER,
    p_name    IN VARCHAR2,
    p_dob     IN DATE,
    p_balance IN NUMBER
) IS
BEGIN
    DBMS_OUTPUT.PUT_LINE('Attempting to add new customer: ' || p_name || ' (ID: ' || p_cust_id || ')...');

    INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
    VALUES (p_cust_id, p_name, p_dob, p_balance, SYSDATE);

    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Customer ' || p_name || ' added successfully.');

EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        DBMS_OUTPUT.PUT_LINE('Error: Customer ID ' || p_cust_id || ' already exists. Insertion prevented.');
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Error: Unexpected database error: ' || SQLERRM);
END AddNewCustomer;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 1: SafeTransferFunds ===');

    SafeTransferFunds(101, 102, 200);

    SafeTransferFunds(101, 102, 1000);

    SafeTransferFunds(101, 999, 100);

    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 2: UpdateSalary ===');

    UpdateSalary(2, 10);

    UpdateSalary(99, 5);

    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 3: AddNewCustomer ===');

    AddNewCustomer(3, 'Charlie Green', TO_DATE('1992-11-12', 'YYYY-MM-DD'), 2000);

    AddNewCustomer(1, 'Duplicate John', TO_DATE('1985-05-15', 'YYYY-MM-DD'), 5000);
END;
/

SELECT * FROM Accounts;
SELECT * FROM Employees;
SELECT * FROM Customers;

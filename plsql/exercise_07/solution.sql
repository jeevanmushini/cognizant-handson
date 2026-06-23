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

INSERT INTO Employees (EmployeeID, Name, Position, Salary, Department, HireDate)
VALUES (1, 'Alice Johnson', 'Manager', 70000, 'HR', TO_DATE('2015-06-15', 'YYYY-MM-DD'));

COMMIT;

CREATE OR REPLACE PACKAGE CustomerManagement AS
    PROCEDURE AddNewCustomer(
        p_cust_id IN NUMBER,
        p_name    IN VARCHAR2,
        p_dob     IN DATE,
        p_balance IN NUMBER
    );

    PROCEDURE UpdateCustomerDetails(
        p_cust_id IN NUMBER,
        p_name    IN VARCHAR2,
        p_balance IN NUMBER
    );

    FUNCTION GetCustomerBalance(
        p_cust_id IN NUMBER
    ) RETURN NUMBER;
END CustomerManagement;
/

CREATE OR REPLACE PACKAGE BODY CustomerManagement AS
    PROCEDURE AddNewCustomer(
        p_cust_id IN NUMBER,
        p_name    IN VARCHAR2,
        p_dob     IN DATE,
        p_balance IN NUMBER
    ) IS
    BEGIN
        INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
        VALUES (p_cust_id, p_name, p_dob, p_balance, SYSDATE);
        COMMIT;
        DBMS_OUTPUT.PUT_LINE('Package CustomerManagement: Customer ' || p_name || ' added successfully.');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            DBMS_OUTPUT.PUT_LINE('Package CustomerManagement Error: Customer ID ' || p_cust_id || ' already exists.');
        WHEN OTHERS THEN
            ROLLBACK;
            DBMS_OUTPUT.PUT_LINE('Package CustomerManagement Error: ' || SQLERRM);
    END AddNewCustomer;

    PROCEDURE UpdateCustomerDetails(
        p_cust_id IN NUMBER,
        p_name    IN VARCHAR2,
        p_balance IN NUMBER
    ) IS
    BEGIN
        UPDATE Customers
        SET Name = p_name,
            Balance = p_balance,
            LastModified = SYSDATE
        WHERE CustomerID = p_cust_id;

        IF SQL%ROWCOUNT = 0 THEN
            DBMS_OUTPUT.PUT_LINE('Package CustomerManagement Error: Customer ID ' || p_cust_id || ' not found.');
        ELSE
            DBMS_OUTPUT.PUT_LINE('Package CustomerManagement: Customer ID ' || p_cust_id || ' updated successfully.');
        END IF;
        COMMIT;
    EXCEPTION
        WHEN OTHERS THEN
            ROLLBACK;
            DBMS_OUTPUT.PUT_LINE('Package CustomerManagement Error: ' || SQLERRM);
    END UpdateCustomerDetails;

    FUNCTION GetCustomerBalance(
        p_cust_id IN NUMBER
    ) RETURN NUMBER IS
        v_balance NUMBER;
    BEGIN
        SELECT Balance INTO v_balance FROM Customers WHERE CustomerID = p_cust_id;
        RETURN v_balance;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RETURN -1;
        WHEN OTHERS THEN
            RETURN -2;
    END GetCustomerBalance;
END CustomerManagement;
/

CREATE OR REPLACE PACKAGE EmployeeManagement AS
    PROCEDURE HireEmployee(
        p_emp_id    IN NUMBER,
        p_name      IN VARCHAR2,
        p_position  IN VARCHAR2,
        p_salary    IN NUMBER,
        p_department IN VARCHAR2,
        p_hire_date IN DATE
    );

    PROCEDURE UpdateEmployeeDetails(
        p_emp_id    IN NUMBER,
        p_position  IN VARCHAR2,
        p_salary    IN NUMBER
    );

    FUNCTION CalculateAnnualSalary(
        p_emp_id IN NUMBER
    ) RETURN NUMBER;
END EmployeeManagement;
/

CREATE OR REPLACE PACKAGE BODY EmployeeManagement AS
    PROCEDURE HireEmployee(
        p_emp_id    IN NUMBER,
        p_name      IN VARCHAR2,
        p_position  IN VARCHAR2,
        p_salary    IN NUMBER,
        p_department IN VARCHAR2,
        p_hire_date IN DATE
    ) IS
    BEGIN
        INSERT INTO Employees (EmployeeID, Name, Position, Salary, Department, HireDate)
        VALUES (p_emp_id, p_name, p_position, p_salary, p_department, p_hire_date);
        COMMIT;
        DBMS_OUTPUT.PUT_LINE('Package EmployeeManagement: Employee ' || p_name || ' hired successfully.');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            DBMS_OUTPUT.PUT_LINE('Package EmployeeManagement Error: Employee ID ' || p_emp_id || ' already exists.');
        WHEN OTHERS THEN
            ROLLBACK;
            DBMS_OUTPUT.PUT_LINE('Package EmployeeManagement Error: ' || SQLERRM);
    END HireEmployee;

    PROCEDURE UpdateEmployeeDetails(
        p_emp_id    IN NUMBER,
        p_position  IN VARCHAR2,
        p_salary    IN NUMBER
    ) IS
    BEGIN
        UPDATE Employees
        SET Position = p_position,
            Salary = p_salary
        WHERE EmployeeID = p_emp_id;

        IF SQL%ROWCOUNT = 0 THEN
            DBMS_OUTPUT.PUT_LINE('Package EmployeeManagement Error: Employee ID ' || p_emp_id || ' not found.');
        ELSE
            DBMS_OUTPUT.PUT_LINE('Package EmployeeManagement: Employee ID ' || p_emp_id || ' details updated successfully.');
        END IF;
        COMMIT;
    EXCEPTION
        WHEN OTHERS THEN
            ROLLBACK;
            DBMS_OUTPUT.PUT_LINE('Package EmployeeManagement Error: ' || SQLERRM);
    END UpdateEmployeeDetails;

    FUNCTION CalculateAnnualSalary(
        p_emp_id IN NUMBER
    ) RETURN NUMBER IS
        v_monthly_sal NUMBER;
    BEGIN
        SELECT Salary INTO v_monthly_sal FROM Employees WHERE EmployeeID = p_emp_id;

        RETURN v_monthly_sal * 12;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RETURN -1;
        WHEN OTHERS THEN
            RETURN -2;
    END CalculateAnnualSalary;
END EmployeeManagement;
/

CREATE OR REPLACE PACKAGE AccountOperations AS
    PROCEDURE OpenAccount(
        p_acc_id          IN NUMBER,
        p_cust_id         IN NUMBER,
        p_account_type    IN VARCHAR2,
        p_initial_balance IN NUMBER
    );

    PROCEDURE CloseAccount(
        p_acc_id IN NUMBER
    );

    FUNCTION GetTotalBalance(
        p_cust_id IN NUMBER
    ) RETURN NUMBER;
END AccountOperations;
/

CREATE OR REPLACE PACKAGE BODY AccountOperations AS
    PROCEDURE OpenAccount(
        p_acc_id          IN NUMBER,
        p_cust_id         IN NUMBER,
        p_account_type    IN VARCHAR2,
        p_initial_balance IN NUMBER
    ) IS
        v_cust_exists NUMBER;
    BEGIN

        SELECT COUNT(*) INTO v_cust_exists FROM Customers WHERE CustomerID = p_cust_id;
        IF v_cust_exists = 0 THEN
            DBMS_OUTPUT.PUT_LINE('Package AccountOperations Error: Customer ID ' || p_cust_id || ' does not exist. Cannot open account.');
            RETURN;
        END IF;

        INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
        VALUES (p_acc_id, p_cust_id, p_account_type, p_initial_balance, SYSDATE);

        COMMIT;
        DBMS_OUTPUT.PUT_LINE('Package AccountOperations: Account ' || p_acc_id || ' opened successfully for Customer ' || p_cust_id);
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            DBMS_OUTPUT.PUT_LINE('Package AccountOperations Error: Account ID ' || p_acc_id || ' already exists.');
        WHEN OTHERS THEN
            ROLLBACK;
            DBMS_OUTPUT.PUT_LINE('Package AccountOperations Error: ' || SQLERRM);
    END OpenAccount;

    PROCEDURE CloseAccount(
        p_acc_id IN NUMBER
    ) IS
    BEGIN
        DELETE FROM Accounts WHERE AccountID = p_acc_id;

        IF SQL%ROWCOUNT = 0 THEN
            DBMS_OUTPUT.PUT_LINE('Package AccountOperations Error: Account ID ' || p_acc_id || ' not found.');
        ELSE
            DBMS_OUTPUT.PUT_LINE('Package AccountOperations: Account ID ' || p_acc_id || ' closed successfully.');
        END IF;
        COMMIT;
    EXCEPTION
        WHEN OTHERS THEN
            ROLLBACK;
            DBMS_OUTPUT.PUT_LINE('Package AccountOperations Error: ' || SQLERRM);
    END CloseAccount;

    FUNCTION GetTotalBalance(
        p_cust_id IN NUMBER
    ) RETURN NUMBER IS
        v_sum_balance NUMBER;
    BEGIN
        SELECT SUM(Balance) INTO v_sum_balance FROM Accounts WHERE CustomerID = p_cust_id;
        RETURN COALESCE(v_sum_balance, 0);
    EXCEPTION
        WHEN OTHERS THEN
            RETURN -1;
    END GetTotalBalance;
END AccountOperations;
/

DECLARE
    v_balance NUMBER;
    v_ann_sal NUMBER;
    v_tot_bal NUMBER;
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== TESTING CustomerManagement PACKAGE ===');

    CustomerManagement.AddNewCustomer(2, 'Jane Smith', TO_DATE('1990-07-20', 'YYYY-MM-DD'), 1500);

    CustomerManagement.UpdateCustomerDetails(2, 'Jane Smith-Doe', 2000);

    v_balance := CustomerManagement.GetCustomerBalance(2);
    DBMS_OUTPUT.PUT_LINE('Balance for Customer ID 2: $' || v_balance);

    DBMS_OUTPUT.PUT_LINE('=== TESTING EmployeeManagement PACKAGE ===');

    EmployeeManagement.HireEmployee(2, 'Bob Brown', 'Developer', 5000, 'IT', TO_DATE('2017-03-20', 'YYYY-MM-DD'));

    EmployeeManagement.UpdateEmployeeDetails(2, 'Lead Developer', 6000);

    v_ann_sal := EmployeeManagement.CalculateAnnualSalary(2);
    DBMS_OUTPUT.PUT_LINE('Annual Salary for Employee ID 2: $' || v_ann_sal);

    DBMS_OUTPUT.PUT_LINE('=== TESTING AccountOperations PACKAGE ===');

    AccountOperations.OpenAccount(101, 2, 'Savings', 1500);

    AccountOperations.OpenAccount(102, 2, 'Checking', 500);

    v_tot_bal := AccountOperations.GetTotalBalance(2);
    DBMS_OUTPUT.PUT_LINE('Total balance for Customer ID 2 across all accounts: $' || v_tot_bal);

    AccountOperations.CloseAccount(102);

    v_tot_bal := AccountOperations.GetTotalBalance(2);
    DBMS_OUTPUT.PUT_LINE('Total balance for Customer ID 2 after closing checking account: $' || v_tot_bal);
END;
/

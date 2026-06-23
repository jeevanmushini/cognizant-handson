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

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (1, 'John Doe', TO_DATE('1985-05-15', 'YYYY-MM-DD'), 5000, SYSDATE);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (2, 'Jane Smith', TO_DATE('1960-07-20', 'YYYY-MM-DD'), 1500, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (101, 1, 'Savings', 5000, SYSDATE);

INSERT INTO Accounts (AccountID, CustomerID, AccountType, Balance, LastModified)
VALUES (102, 2, 'Checking', 1500, SYSDATE);

COMMIT;

CREATE OR REPLACE FUNCTION CalculateAge (
    p_dob IN DATE
) RETURN NUMBER IS
    v_age NUMBER;
BEGIN
    IF p_dob IS NULL THEN
        RETURN NULL;
    END IF;

    v_age := FLOOR(MONTHS_BETWEEN(SYSDATE, p_dob) / 12);
    RETURN v_age;
EXCEPTION
    WHEN OTHERS THEN
        RETURN -1;
END CalculateAge;
/

CREATE OR REPLACE FUNCTION CalculateMonthlyInstallment (
    p_amount         IN NUMBER,
    p_interest_rate  IN NUMBER,
    p_duration_years IN NUMBER
) RETURN NUMBER IS
    v_monthly_rate NUMBER;
    v_total_months NUMBER;
    v_emi          NUMBER;
BEGIN

    IF p_amount <= 0 OR p_duration_years <= 0 THEN
        RETURN 0;
    END IF;

    v_total_months := p_duration_years * 12;

    IF p_interest_rate = 0 THEN
        RETURN ROUND(p_amount / v_total_months, 2);
    END IF;

    v_monthly_rate := p_interest_rate / 1200;

    v_emi := p_amount * v_monthly_rate * POWER(1 + v_monthly_rate, v_total_months) /
             (POWER(1 + v_monthly_rate, v_total_months) - 1);

    RETURN ROUND(v_emi, 2);
EXCEPTION
    WHEN OTHERS THEN
        RETURN -1;
END CalculateMonthlyInstallment;
/

CREATE OR REPLACE FUNCTION HasSufficientBalance (
    p_account_id IN NUMBER,
    p_amount     IN NUMBER
) RETURN BOOLEAN IS
    v_balance NUMBER;
BEGIN

    SELECT Balance INTO v_balance
    FROM Accounts
    WHERE AccountID = p_account_id;

    IF v_balance >= p_amount THEN
        RETURN TRUE;
    ELSE
        RETURN FALSE;
    END IF;
EXCEPTION
    WHEN NO_DATA_FOUND THEN

        RETURN FALSE;
    WHEN OTHERS THEN
        RETURN FALSE;
END HasSufficientBalance;
/

DECLARE
    v_age NUMBER;
    v_emi NUMBER;
    v_has_bal BOOLEAN;
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 1: CalculateAge ===');
    FOR r IN (SELECT Name, DOB FROM Customers) LOOP
        v_age := CalculateAge(r.DOB);
        DBMS_OUTPUT.PUT_LINE('Customer: ' || r.Name || ' | DOB: ' || TO_CHAR(r.DOB, 'YYYY-MM-DD') || ' | Calculated Age: ' || v_age);
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 2: CalculateMonthlyInstallment ===');

    v_emi := CalculateMonthlyInstallment(10000, 6, 3);
    DBMS_OUTPUT.PUT_LINE('Loan: $10,000 | Rate: 6% | Duration: 3 years | Monthly Installment: $' || v_emi);

    v_emi := CalculateMonthlyInstallment(5000, 0, 2);
    DBMS_OUTPUT.PUT_LINE('Loan: $5,000  | Rate: 0% | Duration: 2 years | Monthly Installment: $' || v_emi);

    DBMS_OUTPUT.PUT_LINE('=== TESTING SCENARIO 3: HasSufficientBalance ===');

    v_has_bal := HasSufficientBalance(101, 3000);
    IF v_has_bal THEN
        DBMS_OUTPUT.PUT_LINE('Account 101 has sufficient balance for $3,000 (Expected: TRUE)');
    ELSE
        DBMS_OUTPUT.PUT_LINE('Account 101 does NOT have sufficient balance for $3,000 (Unexpected)');
    END IF;

    v_has_bal := HasSufficientBalance(101, 6000);
    IF v_has_bal THEN
        DBMS_OUTPUT.PUT_LINE('Account 101 has sufficient balance for $6,000 (Unexpected)');
    ELSE
        DBMS_OUTPUT.PUT_LINE('Account 101 does NOT have sufficient balance for $6,000 (Expected: FALSE)');
    END IF;

    v_has_bal := HasSufficientBalance(999, 100);
    IF v_has_bal THEN
        DBMS_OUTPUT.PUT_LINE('Account 999 has sufficient balance (Unexpected)');
    ELSE
        DBMS_OUTPUT.PUT_LINE('Account 999 does NOT have sufficient balance (Expected: FALSE)');
    END IF;
END;
/

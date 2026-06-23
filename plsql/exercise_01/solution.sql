SET SERVEROUTPUT ON;

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE Loans CASCADE CONSTRAINTS';
    DBMS_OUTPUT.PUT_LINE('Table Loans dropped.');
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
    LastModified DATE,
    IsVIP VARCHAR2(5) DEFAULT 'FALSE'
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
VALUES (1, 'John Doe', TO_DATE('1955-05-15', 'YYYY-MM-DD'), 12000, SYSDATE);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (2, 'Jane Smith', TO_DATE('1990-07-20', 'YYYY-MM-DD'), 1500, SYSDATE);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (3, 'Bob Jones', TO_DATE('1945-12-01', 'YYYY-MM-DD'), 8000, SYSDATE);

INSERT INTO Customers (CustomerID, Name, DOB, Balance, LastModified)
VALUES (4, 'Alice Johnson', TO_DATE('1980-01-01', 'YYYY-MM-DD'), 15000, SYSDATE);

INSERT INTO Loans (LoanID, CustomerID, LoanAmount, InterestRate, StartDate, EndDate)
VALUES (101, 1, 5000, 7.5, SYSDATE - 100, SYSDATE + 20);

INSERT INTO Loans (LoanID, CustomerID, LoanAmount, InterestRate, StartDate, EndDate)
VALUES (102, 2, 10000, 8.0, SYSDATE - 50, SYSDATE + 45);

INSERT INTO Loans (LoanID, CustomerID, LoanAmount, InterestRate, StartDate, EndDate)
VALUES (103, 3, 3000, 6.5, SYSDATE - 80, SYSDATE + 15);

COMMIT;

DECLARE
    v_age NUMBER;
BEGIN
    DBMS_OUTPUT.PUT_LINE('--- SCENARIO 1: Processing Senior Discount ---');

    FOR r_cust IN (SELECT CustomerID, Name, DOB FROM Customers) LOOP

        v_age := FLOOR(MONTHS_BETWEEN(SYSDATE, r_cust.DOB) / 12);

        IF v_age > 60 THEN

            UPDATE Loans
            SET InterestRate = InterestRate - 1
            WHERE CustomerID = r_cust.CustomerID;

            DBMS_OUTPUT.PUT_LINE('Applied 1% discount to Customer: ' || r_cust.Name || ' (Age: ' || v_age || ')');
        END IF;
    END LOOP;
    COMMIT;
END;
/

DECLARE

    CURSOR c_customers IS
        SELECT CustomerID, Name, Balance, IsVIP FROM Customers;
    r_cust c_customers%ROWTYPE;
BEGIN
    DBMS_OUTPUT.PUT_LINE('--- SCENARIO 2: VIP Status Check ---');

    OPEN c_customers;
    LOOP
        FETCH c_customers INTO r_cust;
        EXIT WHEN c_customers%NOTFOUND;

        IF r_cust.Balance > 10000 THEN

            UPDATE Customers
            SET IsVIP = 'TRUE',
                LastModified = SYSDATE
            WHERE CustomerID = r_cust.CustomerID;

            DBMS_OUTPUT.PUT_LINE('Promoted to VIP: ' || r_cust.Name || ' (Balance: $' || r_cust.Balance || ')');
        END IF;
    END LOOP;
    CLOSE c_customers;
    COMMIT;
END;
/

DECLARE

    CURSOR c_due_loans IS
        SELECT l.LoanID, c.Name, l.EndDate, l.LoanAmount
        FROM Loans l
        JOIN Customers c ON l.CustomerID = c.CustomerID
        WHERE l.EndDate BETWEEN SYSDATE AND SYSDATE + 30;

    r_loan c_due_loans%ROWTYPE;
BEGIN
    DBMS_OUTPUT.PUT_LINE('--- SCENARIO 3: Loan Due Reminders (Next 30 Days) ---');

    OPEN c_due_loans;
    LOOP
        FETCH c_due_loans INTO r_loan;
        EXIT WHEN c_due_loans%NOTFOUND;

        DBMS_OUTPUT.PUT_LINE('REMINDER: Hello ' || r_loan.Name || ', your loan #' || r_loan.LoanID ||
                             ' of amount $' || r_loan.LoanAmount || ' is due on ' ||
                             TO_CHAR(r_loan.EndDate, 'YYYY-MM-DD') || '. Please ensure payment.');
    END LOOP;
    CLOSE c_due_loans;
END;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('--- VERIFICATION DATA ---');
END;
/

SELECT l.LoanID, c.Name, FLOOR(MONTHS_BETWEEN(SYSDATE, c.DOB)/12) AS Age, l.InterestRate
FROM Loans l
JOIN Customers c ON l.CustomerID = c.CustomerID;

SELECT CustomerID, Name, Balance, IsVIP FROM Customers;

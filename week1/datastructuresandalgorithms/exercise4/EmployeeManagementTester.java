package datastructuresandalgorithms.exercise4;

public class EmployeeManagementTester {
public static void main(String[] args) {

    EmployeeManagement ems =
            new EmployeeManagement(10);

    ems.addEmployee(
            new Employee(
                    1L,
                    "Jeevan",
                    "Developer",
                    50000));

    ems.addEmployee(
            new Employee(
                    2L,
                    "Mahesh",
                    "Tester",
                    45000));

    ems.displayEmployees();

    System.out.println(
            ems.searchEmployee(1L));

    ems.deleteEmployee(2L);

    ems.displayEmployees();
}
}

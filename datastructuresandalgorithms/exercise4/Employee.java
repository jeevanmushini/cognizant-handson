package datastructuresandalgorithms.exercise4;

public class Employee {

    private Long employeeId;
    private String name;
    private String position;
    private double salary;

    public Employee(Long employeeId,
                    String name,
                    String position,
                    double salary) {

        this.employeeId = employeeId;
        this.name = name;
        this.position = position;
        this.salary = salary;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public String getName() {
        return name;
    }

    public String getPosition() {
        return position;
    }

    public double getSalary() {
        return salary;
    }

    @Override
    public String toString() {
        return employeeId + " "
                + name + " "
                + position + " "
                + salary;
    }
}
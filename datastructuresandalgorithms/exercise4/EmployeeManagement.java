package datastructuresandalgorithms.exercise4;

public class EmployeeManagement {
    private Employee[] employees;
    private int size;

    public EmployeeManagement(int capacity){
        employees=new Employee[capacity];
        size=0;
    }

    public void addEmployee(Employee employee){
        if(size<employees.length){
            employees[size]=employee;
            size++;
        }
    }

    public Employee searchEmployee(Long EmployeeId){
        for(int i=0;i<size;i++){
            if(employees[i].getEmployeeId().equals(EmployeeId)){
                return employees[i];
            }
        }
        return null;
    }

    public void displayEmployees(){
        for(int i=0;i<size;i++){
            System.out.println(employees[i]);
        }
    }

    public boolean deleteEmployee(Long EmployeeId){
        for(int i=0;i<employees.length;i++){
            if(employees[i].getEmployeeId().equals(EmployeeId)){
                for(int j=i;j<size-1;j++){
                    employees[j]=employees[j+1];
                }
                employees[size-1]=null;
                size--;
                return true;
            }
        }
        return false;
    }
}

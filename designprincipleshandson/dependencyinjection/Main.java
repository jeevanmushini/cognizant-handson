package designprincipleshandson.dependencyinjection;

public class Main {

    public static void main(String[] args) {
        CustomerRepository repository = new CustomerRepositoryImpl();

        CustomerService service = new CustomerService(repository);

        System.out.println("Customer ID 1: " + service.getCustomerName("1"));
        System.out.println("Customer ID 2: " + service.getCustomerName("2"));
        System.out.println("Customer ID 3: " + service.getCustomerName("3"));
    }
}

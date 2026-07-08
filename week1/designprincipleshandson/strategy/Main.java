package designprincipleshandson.strategy;

public class Main {

    public static void main(String[] args) {
        PaymentContext context = new PaymentContext();

        System.out.println("--- Paying via Credit Card ---");
        context.setPaymentStrategy(new CreditCardPayment("1234567890123456", "John Doe"));
        context.executePayment(500.0);

        System.out.println("\n--- Paying via PayPal ---");
        context.setPaymentStrategy(new PayPalPayment("johndoe@example.com"));
        context.executePayment(120.5);
    }
}

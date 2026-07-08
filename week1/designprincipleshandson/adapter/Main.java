package designprincipleshandson.adapter;

public class Main {

    public static void main(String[] args) {
        PayPalGateway payPalGateway = new PayPalGateway();
        PaymentProcessor payPalProcessor = new PayPalAdapter(payPalGateway, "user@example.com");

        StripeGateway stripeGateway = new StripeGateway();
        PaymentProcessor stripeProcessor = new StripeAdapter(stripeGateway, "tok_12345");

        payPalProcessor.processPayment(100.0);
        stripeProcessor.processPayment(250.0);
    }
}

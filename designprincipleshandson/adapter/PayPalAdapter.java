package designprincipleshandson.adapter;

public class PayPalAdapter implements PaymentProcessor {

    private final PayPalGateway payPalGateway;
    private final String email;

    public PayPalAdapter(PayPalGateway payPalGateway, String email) {
        this.payPalGateway = payPalGateway;
        this.email = email;
    }

    @Override
    public void processPayment(double amount) {
        payPalGateway.makePayment(email, amount);
    }
}

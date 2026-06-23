package designprincipleshandson.adapter;

public class StripeAdapter implements PaymentProcessor {

    private final StripeGateway stripeGateway;
    private final String stripeToken;

    public StripeAdapter(StripeGateway stripeGateway, String stripeToken) {
        this.stripeGateway = stripeGateway;
        this.stripeToken = stripeToken;
    }

    @Override
    public void processPayment(double amount) {
        stripeGateway.charge(stripeToken, amount);
    }
}

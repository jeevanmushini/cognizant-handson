package designprincipleshandson.adapter;

public class StripeGateway {

    public void charge(String stripeToken, double amount) {
        System.out.println("Charging $" + amount + " using Stripe with token: " + stripeToken);
    }
}

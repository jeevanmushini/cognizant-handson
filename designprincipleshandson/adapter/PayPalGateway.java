package designprincipleshandson.adapter;

public class PayPalGateway {

    public void makePayment(String email, double amount) {
        System.out.println("Processing payment of $" + amount + " through PayPal for: " + email);
    }
}

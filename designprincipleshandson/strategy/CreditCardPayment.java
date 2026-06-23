package designprincipleshandson.strategy;

public class CreditCardPayment implements PaymentStrategy {

    private final String cardNumber;
    private final String cardHolderName;

    public CreditCardPayment(String cardNumber, String cardHolderName) {
        this.cardNumber = cardNumber;
        this.cardHolderName = cardHolderName;
    }

    @Override
    public void pay(double amount) {
        System.out.println("Paid $" + amount + " using Credit Card ending with " 
                + cardNumber.substring(cardNumber.length() - 4) + " (Holder: " + cardHolderName + ")");
    }
}

package strategypattern;

public class CardPayment implements PaymentStrategy {

    @Override
    public void pay(int amount) {
        System.out.println(amount+" paid using the card");
    }

}

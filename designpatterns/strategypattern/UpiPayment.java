package strategypattern;

public class UpiPayment implements PaymentStrategy{

    @Override
    public void pay(int amount) {
        System.out.println(amount+" Paid using Upi");
    }
    
}

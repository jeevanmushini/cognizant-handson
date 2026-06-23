package strategypattern;

public class PaymentService {

    PaymentStrategy strategy;

    public PaymentService(PaymentStrategy strategy){
        this.strategy=strategy;
    }

    public void makePayment(int amount){
        strategy.pay(amount);
    }
}

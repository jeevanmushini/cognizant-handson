import strategypattern.PaymentService;
import strategypattern.PaymentStrategy;
import strategypattern.PaypalPayment;
import strategypattern.UpiPayment;

public class client {
    public static void main(String[] args) {
        PaymentStrategy strategy=new UpiPayment();

        PaymentService service=new PaymentService(strategy);

        service.makePayment(1000);

        PaymentStrategy strategy2=new PaypalPayment();

        PaymentService service2=new PaymentService(strategy2);
        service2.makePayment(10000);
    }
}

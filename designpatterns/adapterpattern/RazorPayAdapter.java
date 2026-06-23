package adapterpattern;

public class RazorPayAdapter implements PaymentProcessor{

    private Razorpay razorpay;
    RazorPayAdapter(Razorpay razorpay){
        this.razorpay=razorpay;
    }

    public void pay(int amount){
        razorpay.makePayment(amount);
    }
}

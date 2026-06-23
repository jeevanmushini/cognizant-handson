package adapterpattern;

public class client {
public static void main(String[] args) {
    RazorPayAdapter payway=new RazorPayAdapter(new Razorpay());

    payway.pay(1000);
}
}

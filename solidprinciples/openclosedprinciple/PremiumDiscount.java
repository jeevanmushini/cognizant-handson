package solidprinciples.openclosedprinciple;

//Good code since the class implements the interface to add a new modification
public class PremiumDiscount implements Discount {

    @Override
    public double calculate(double amount) {
        return amount * 0.2;
    }

}

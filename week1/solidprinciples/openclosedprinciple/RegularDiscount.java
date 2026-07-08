package solidprinciples.openclosedprinciple;

//Good code since the class implements the interface to add a new modification
public class RegularDiscount implements Discount{

    @Override
    public double calculate(double amount) {
        return amount*0.1;
    }

}

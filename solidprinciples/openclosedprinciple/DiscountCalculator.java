package solidprinciples.openclosedprinciple;

//Bad code since we have to modify the existing code to implement a change.That means it is not closed for modification
public class DiscountCalculator {
    public double calculate(String customerType,double amount){
        if(customerType.equals("REGULAR")){
            return amount*0.1;
        }
        if(customerType.equals("PREMIUM")){
            return amount*0.2;
        }
        return 0.0;
    }
}

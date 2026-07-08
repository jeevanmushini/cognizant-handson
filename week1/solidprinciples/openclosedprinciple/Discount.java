package solidprinciples.openclosedprinciple;

//Good code since the interface allows for extension and doesnot allows for modification
public interface Discount {
    public double calculate(double amount);
}

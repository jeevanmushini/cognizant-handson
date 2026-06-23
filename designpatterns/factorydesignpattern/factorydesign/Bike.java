package factorydesignpattern.factorydesign;

public class Bike implements Vehicle {

    @Override
    public void drive() {
        System.out.println("Bike is created and ready to drive");
    }

}

package factorydesignpattern.factorydesign;

public class Car implements Vehicle {

    @Override
    public void drive() {
        System.out.println("Car is created and ready to drive");
    }

}

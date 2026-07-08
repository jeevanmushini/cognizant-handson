package factorydesignpattern.factorydesign;

public class Client {
    public static void main(String[] args) {
        Vehicle vehicle=VehicleFactory.gettVehicle("car");
        vehicle.drive();
    }
}

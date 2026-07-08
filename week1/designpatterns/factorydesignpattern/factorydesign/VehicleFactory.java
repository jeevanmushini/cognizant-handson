package factorydesignpattern.factorydesign;

public class VehicleFactory {
public static Vehicle gettVehicle(String type){

        if(type.equalsIgnoreCase("Car")){
            return new Car();
        }

        if(type.equalsIgnoreCase("Truck")){
            return new Truck();
        }
        if(type.equalsIgnoreCase("Bike")){
            return new Bike();
        }
        return null;
}
}

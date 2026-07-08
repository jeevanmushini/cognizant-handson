package solidprinciples.liskovsubstitutionprinciple;

//This is good code since the parent class can be replced with the every child class without breaking the code
public class VehicleGood {
    public void move(){
        System.out.println("The vehicle is moving");
    }
}

interface Engine{
    void startEngine();
}

class car extends VehicleGood implements Engine{
    @Override
    public void move(){
        System.out.println("The car is moving");
    }

    @Override
    public void startEngine(){
        System.out.println("car is starting the engine");
    }
}

class bicycle extends VehicleGood{
    @Override 
    public void move(){
        System.out.println("The bicycle is moving");
    }
}

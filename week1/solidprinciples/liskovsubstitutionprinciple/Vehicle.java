package solidprinciples.liskovsubstitutionprinciple;

//Bad code since Vehicle class builds a contract to every class which implements it should be able to start the engine and the bicycle violates it.
public class Vehicle {
    public void startEngine(){
        System.out.println("Engine had started");
    }
}

class car extends Vehicle{

    @Override
    public void startEngine(){
        System.out.println("car engine had started");
    }

}

class bicycle extends Vehicle{
    
    @Override
    public void startEngine(){
        throw new  RuntimeException("Bicycles dont have engines");
    }
}

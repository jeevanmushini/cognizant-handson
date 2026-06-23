package solidprinciples.interfacesegregationprinciple;

//Bad code since the interface providing the useless methods in the contract to the classes
public interface UserOperations {

    public void code();
    public void test();
    public void deploy();
}

class Developer implements UserOperations{

    @Override
    public void code() {
        System.out.println("The developer is coding");
    }

    @Override
    public void test() {
        throw new RuntimeException("Developer cannot test")
    }

    @Override
    public void deploy() {
        throw new RuntimeException("Developer cannot deploy");
    }
    
}

class Tester implements UserOperations{

    @Override
    public void code() {
        throw new RuntimeException("Tester cannot code");
    }

    @Override
    public void test() {
       System.out.println("The tester is testing");
    }

    @Override
    public void deploy() {
       throw new RuntimeException("Tester cannot deploy");
    }
    
}

class DevopsEngineer implements UserOperations{

    @Override
    public void code() {
        throw new RuntimeException("The devopsenginner cannot code");
    }

    @Override
    public void test() {
        throw new RuntimeException("The devopsenginner cannot test");
    }

    @Override
    public void deploy() {
       throw new RuntimeException("The devops engineer is deploying");
    }
    
}

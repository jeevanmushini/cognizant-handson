package solidprinciples.interfacesegregationprinciple;


//Good code since we divided the large interface into small interfaces and those interfaces are proving only useful methods to the implementing classes
public interface Coder {
        public void code();
}
 interface Tester{
    public void Test();
}

interface Deployer{
    public void Deploy();
}

class Developer implements Coder{

    @Override
    public void code() {
        System.out.println("The devoloper is coding");
    }
    
}

class IntegrationTester implements Tester{

    @Override
    public void Test() {
        System.out.println("The tester is performing integration tests");
    }
    
}

class DevopsEngineer implements Deployer{

    @Override
    public void Deploy() {
        System.out.println("The devops engineer is deploying the code");
    }
    
}



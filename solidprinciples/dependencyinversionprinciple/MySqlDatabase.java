package solidprinciples.dependencyinversionprinciple;
//Badcode since the service class is a higher module which is depending on the lower level module
public class MySqlDatabase {
    public void save(){
        System.out.println("Data is saved into the sql db");
    }
}

class service{
     MySqlDatabase db=new MySqlDatabase();
    public void store(){
        db.save();
    }
}

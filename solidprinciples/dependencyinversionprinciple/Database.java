package solidprinciples.dependencyinversionprinciple;
//Good code since higher modules are depending on abstraction instead of lower modules so we can make changes easily because the objects are loosely coupled
public interface Database {
    public void save();
}

class Mysqldb implements Database{

    @Override
    public void save() {
        System.out.println("The data is storing in the mysql database");
    }
    
}

class Mongodb implements Database{

    @Override
    public void save() {
        System.out.println("The data is storing in the mongodb database");
    }
    
}

class UserOperations{
   private Database database;

    public UserOperations(Database database){
        this.database=database;
    }

    public void store(){
        database.save();
    }
}

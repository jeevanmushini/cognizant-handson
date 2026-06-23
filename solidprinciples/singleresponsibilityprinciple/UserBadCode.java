//Bad code since the class is handling user management,db operations and email service operations and it violates single responsibility principle

public class UserBadCode {

    String name;
    String email;

    public UserBadCode(String name,String email){
        this.name=name;
        this.email=email;
    }

    public void saveUser(){
        System.out.println("User have been sucessfully saved to the db");
    }

    public void sendEmail(){
        System.out.println("Email had been successfully sent to the user");
    }
}

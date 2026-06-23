package observerpattern;

public class User implements Subscriber{

     String name;

     public User(String name){
        this.name=name;
     }

    @Override
    public void update(String videoTitle) {
        System.out.println("User: "+name+" updated with the video: "+videoTitle);
    }

}

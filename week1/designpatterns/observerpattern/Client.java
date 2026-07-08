package observerpattern;

public class Client {
    public static void main(String[] args) {
        Channel channel =new Channel();
        channel.subscribe(new  User("jeevan"));
        channel.subscribe(new User("mahesh"));
        channel.subscribe(new User("Gana"));

        channel.uploadVideo("sandra sturm big boobs");
    }
}

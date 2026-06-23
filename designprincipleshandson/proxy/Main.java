package designprincipleshandson.proxy;

public class Main {

    public static void main(String[] args) {
        Image image = new ProxyImage("high_resolution_photo.jpg");

        System.out.println("--- Image proxy created. Displaying for the first time: ---");
        image.display();

        System.out.println("\n--- Displaying for the second time (should be loaded from cache): ---");
        image.display();
    }
}

package designprincipleshandson.builder;

public class Main {

    public static void main(String[] args) {
        Computer basicComputer = new Computer.Builder("Intel i3", "8GB", "256GB SSD")
                .build();

        Computer gamingComputer = new Computer.Builder("AMD Ryzen 9", "32GB", "1TB NVMe SSD")
                .setGraphicsCardEnabled(true)
                .setBluetoothEnabled(true)
                .build();

        System.out.println(basicComputer);
        System.out.println(gamingComputer);
    }
}

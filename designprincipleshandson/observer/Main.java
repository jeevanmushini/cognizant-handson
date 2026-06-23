package designprincipleshandson.observer;

public class Main {

    public static void main(String[] args) {
        StockMarket appleStock = new StockMarket("AAPL", 150.0);

        Observer mobileApp = new MobileApp("MyTradeApp");
        Observer webApp = new WebApp("https://dashboard.example.com");

        appleStock.registerObserver(mobileApp);
        appleStock.registerObserver(webApp);

        System.out.println("--- Price update 1 ---");
        appleStock.setPrice(152.5);

        System.out.println("\n--- Price update 2 ---");
        appleStock.setPrice(155.0);

        System.out.println("\n--- Removing Mobile App Observer ---");
        appleStock.removeObserver(mobileApp);

        System.out.println("\n--- Price update 3 ---");
        appleStock.setPrice(158.2);
    }
}

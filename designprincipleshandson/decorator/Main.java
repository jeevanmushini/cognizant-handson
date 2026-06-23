package designprincipleshandson.decorator;

public class Main {

    public static void main(String[] args) {
        Notifier emailNotifier = new EmailNotifier();
        System.out.println("--- Single Channel (Email) ---");
        emailNotifier.send("System Update 1");

        Notifier emailAndSms = new SmsNotifierDecorator(new EmailNotifier());
        System.out.println("\n--- Multi-Channel (Email + SMS) ---");
        emailAndSms.send("System Update 2");

        Notifier allChannels = new SlackNotifierDecorator(new SmsNotifierDecorator(new EmailNotifier()));
        System.out.println("\n--- All Channels (Email + SMS + Slack) ---");
        allChannels.send("System Update 3");
    }
}

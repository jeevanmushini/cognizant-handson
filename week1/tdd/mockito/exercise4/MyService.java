package tdd.mockito.exercise4;

public class MyService {
    private final ExternalApi api;

    public MyService(ExternalApi api) {
        this.api = api;
    }

    public void log(String message) {
        api.logMessage(message);
    }
}

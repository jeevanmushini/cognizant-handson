package tdd.mockito.exercise6;

public class MyService {
    private final ExternalApi api;

    public MyService(ExternalApi api) {
        this.api = api;
    }

    public void run() {
        api.initialize();
        api.execute();
    }
}

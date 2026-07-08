package tdd.mockito.exercise5;

public class MyService {
    private final ExternalApi api;

    public MyService(ExternalApi api) {
        this.api = api;
    }

    public String checkStatusTwice() {
        return api.getStatus() + " & " + api.getStatus();
    }
}

package tdd.mockito.exercise3;

public class MyService {
    private final ExternalApi api;

    public MyService(ExternalApi api) {
        this.api = api;
    }

    public String process(String input) {
        return api.formatData(input);
    }
}

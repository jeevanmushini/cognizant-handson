package tdd.mockito.exercise7;

public class MyService {
    private final ExternalApi api;

    public MyService(ExternalApi api) {
        this.api = api;
    }

    public boolean executeAction() {
        try {
            api.performAction();
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}

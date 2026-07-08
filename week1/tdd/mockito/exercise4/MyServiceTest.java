package tdd.mockito.exercise4;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.verify;

public class MyServiceTest {

    @Test
    public void testVoidMethod() {
        ExternalApi mockApi = Mockito.mock(ExternalApi.class);
        doNothing().when(mockApi).logMessage("Hello");
        MyService service = new MyService(mockApi);
        service.log("Hello");
        verify(mockApi).logMessage("Hello");
    }
}

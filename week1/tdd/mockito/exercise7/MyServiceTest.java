package tdd.mockito.exercise7;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import static org.mockito.Mockito.doThrow;
import static org.junit.jupiter.api.Assertions.assertFalse;

public class MyServiceTest {

    @Test
    public void testVoidMethodWithException() throws Exception {
        ExternalApi mockApi = Mockito.mock(ExternalApi.class);
        doThrow(new RuntimeException("Failure")).when(mockApi).performAction();
        MyService service = new MyService(mockApi);
        boolean result = service.executeAction();
        assertFalse(result);
    }
}

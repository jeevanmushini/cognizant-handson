package tdd.mockito.exercise3;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class MyServiceTest {

    @Test
    public void testArgumentMatching() {
        ExternalApi mockApi = Mockito.mock(ExternalApi.class);
        when(mockApi.formatData(anyString())).thenReturn("Processed Data");
        MyService service = new MyService(mockApi);
        String result = service.process("Input Data");
        assertEquals("Processed Data", result);
        verify(mockApi).formatData("Input Data");
    }
}

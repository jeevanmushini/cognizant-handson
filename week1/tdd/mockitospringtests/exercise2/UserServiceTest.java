package tdd.mockitospringtests.exercise2;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
public class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Test
    public void testGetUserByIdReturnsUser() {
        User user = new User(1L, "Bob");
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        User result = userService.getUserById(1L);

        assertEquals(1L, result.getId());
        assertEquals("Bob", result.getName());
        verify(userRepository).findById(1L);
    }

    @Test
    public void testGetUserByIdReturnsNullWhenNotFound() {
        when(userRepository.findById(5L)).thenReturn(Optional.empty());

        User result = userService.getUserById(5L);

        assertNull(result);
        verify(userRepository).findById(5L);
    }
}

package com.cognizant.springlearn;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.cognizant.springlearn.controller.CountryController;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
public class SpringLearnApplicationTests {

    @Autowired
    private CountryController countryController;

    @Autowired
    private MockMvc mvc;

    @Test
    public void contextLoads() {
        assertNotNull(countryController);
    }

    @Test
    public void testGetCountry() throws Exception {
        mvc.perform(get("/countries/in")).andExpect(status().isOk());
    }

    @Test
    public void testGetCountryException() throws Exception {
        mvc.perform(get("/countries/az")).andExpect(status().isNotFound());
    }

    @Test
    public void testAddCountryValidationException() throws Exception {
        mvc.perform(post("/countries")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"code\":\"I\",\"name\":\"India\"}"))
                .andExpect(status().isBadRequest());
    }
}

package com.library;

import com.library.service.BookService;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class LibraryManagementApplication {
    public static void main(String[] args) {
        ApplicationContext context = new ClassPathXmlApplicationContext("applicationContext.xml");
        BookService constructorService = (BookService) context.getBean("bookServiceConstructor");
        constructorService.processBook();
        BookService setterService = (BookService) context.getBean("bookServiceSetter");
        setterService.processBook();
    }
}

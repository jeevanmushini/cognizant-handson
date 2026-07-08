package datastructuresandalgorithms.exercise6;

import java.util.Arrays;
import java.util.Comparator;

public class Book {
    private Long bookId;
    private String name;
    private String author;

    public Book(Long bookId,String name,String author){
        this.bookId=bookId;
        this.name=name;
        this.author=author;
    }


    /**
     * @return Long return the bookId
     */
    public Long getBookId() {
        return bookId;
    }

    /**
     * @param bookId the bookId to set
     */
    public void setBookId(Long bookId) {
        this.bookId = bookId;
    }

    /**
     * @return String return the name
     */
    public String getName() {
        return name;
    }

    /**
     * @param name the name to set
     */
    public void setName(String name) {
        this.name = name;
    }

    /**
     * @return String return the author
     */
    public String getAuthor() {
        return author;
    }

    /**
     * @param author the author to set
     */
    public void setAuthor(String author) {
        this.author = author;
    }

    @Override
    public String toString(){
        return bookId+" "+name+" "+author;
    }

    public static Book LinearSearch(Book[] books,String title){
        for(int i=0;i<books.length;i++){
            if(books[i].getName().equalsIgnoreCase(title)){
                return books[i];
            }
        }
        return null;
    }

    public static Book binarySearch(Book[] books,String title){
        Arrays.sort(books,Comparator.comparing(Book::getName));
        int low=0;
        int high=books.length-1;

        while(low<high){
            int  mid=low+high;

            int comparision=books[mid].getName().compareToIgnoreCase(title);

            if(comparision==0){
                return books[mid];
            }
            else if(comparision<0){
                low=mid+1;
            }
            else{
                high=mid-1;
            }
        }
        return null;
    }
public static void main(String[] args) {

    Book[] books = {

            new Book(
                    1L,
                    "Spring",
                    "Rod Johnson"),

            new Book(
                    2L,
                    "Java",
                    "James Gosling"),

            new Book(
                    3L,
                    "Python",
                    "Guido")
    };

    Book result =
            binarySearch(
                    books,
                    "Python");

    System.out.println(result);
}
}

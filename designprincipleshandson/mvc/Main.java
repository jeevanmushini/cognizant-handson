package designprincipleshandson.mvc;

public class Main {

    public static void main(String[] args) {
        Student model = new Student("S101", "Alice Johnson", "A");
        StudentView view = new StudentView();

        StudentController controller = new StudentController(model, view);

        System.out.println("--- Initial View State ---");
        controller.updateView();

        System.out.println("\n--- Updating Student Details ---");
        controller.setStudentName("Alice Smith");
        controller.setStudentGrade("A+");

        System.out.println("\n--- Updated View State ---");
        controller.updateView();
    }
}

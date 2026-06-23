package mvcpattern.client;

import mvcpattern.controller.StudentController;
import mvcpattern.model.Student;
import mvcpattern.view.StudentView;

public class StudentClient {
    public static void main(String[] args) {
        Student student=new Student("jeevan");
        StudentView view=new StudentView();
        StudentController controller=new StudentController(student, view);
        controller.updateView();
    }
}

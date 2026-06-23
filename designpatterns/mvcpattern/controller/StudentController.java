package mvcpattern.controller;

import mvcpattern.model.Student;
import mvcpattern.view.StudentView;

public class StudentController {

    private Student student;
    private StudentView view;

   public StudentController(Student student,StudentView view){
        this.student=student;
        this.view =view;
    }

    public void updateView(){
        view.displayStudent(student.getName());
    }

}

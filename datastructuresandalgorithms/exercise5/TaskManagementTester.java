package datastructuresandalgorithms.exercise5;

public class TaskManagementTester {
public static void main(String[] args) {

    TaskManagementSystem tasks =
            new TaskManagementSystem();

    tasks.addTask(
            new Task(
                    1L,
                    "Learn Java",
                    "Pending"));

    tasks.addTask(
            new Task(
                    2L,
                    "Learn DSA",
                    "Pending"));

    tasks.displayTasks();

    System.out.println(
            tasks.searchTask(1L));

    tasks.deleteTask(2L);

    tasks.displayTasks();
}
}

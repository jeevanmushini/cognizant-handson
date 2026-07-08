package datastructuresandalgorithms.exercise5;

public class TaskManagementSystem {
    private Node head;

    public void addTask(Task task){
        Node newnode=new Node(task);

        if(head==null){
            head=newnode;
            return;
        }

        Node current=head;
        while(current.next!=null){
            current=current.next;
        }
        current.next=newnode;
    }

    public Task searchTask(Long taskId){
        Node current=head;

        while(current!=null){
            if(current.task.getTaskId().equals(taskId)){
                return current.task;
            }
            current=current.next;
        }
        return null;
    }

    public void displayTasks(){
        Node current=head;

        while(current!=null){
            System.out.println(current.task);
            current=current.next;
        }
    }

    public boolean deleteTask(Long taskId){
        if(head==null){
            return false;
        }

        if(head.task.getTaskId().equals(taskId)){
            head=head.next;
            return true;
        }

        Node current=head;

        while(current.next!=null){
            if(current.task.getTaskId().equals(taskId)){
                current.next=current.next.next;
                return true;
            }
            current=current.next;
        }

        return false;
    }
}

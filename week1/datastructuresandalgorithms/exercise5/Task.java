package datastructuresandalgorithms.exercise5;

public class Task {
    private Long taskId;
    private String taskname;
    private String status;

    public Task(Long taskId,String taskname,String status){
        this.taskId=taskId;
        this.taskname=taskname;
        this.status=status;
    }

    

    /**
     * @return Long return the taskId
     */
    public Long getTaskId() {
        return taskId;
    }

    /**
     * @param taskId the taskId to set
     */
    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    /**
     * @return String return the taskname
     */
    public String getTaskname() {
        return taskname;
    }

    /**
     * @param taskname the taskname to set
     */
    public void setTaskname(String taskname) {
        this.taskname = taskname;
    }

    /**
     * @return String return the status
     */
    public String getStatus() {
        return status;
    }

    /**
     * @param status the status to set
     */
    public void setStatus(String status) {
        this.status = status;
    }

    @Override
    public String toString(){
        return taskId+" "+taskname+" "+status;
    }

}

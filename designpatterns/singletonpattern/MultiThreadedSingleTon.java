public class MultiThreadedSingleTon {

    private static MultiThreadedSingleTon instance=null;

    private MultiThreadedSingleTon(){}

    public static MultiThreadedSingleTon getInstance(){
        if(instance==null){
            synchronized(MultiThreadedSingleTon.class){
                if(instance==null){
                    instance=new MultiThreadedSingleTon();
                }
            }
        }
        return instance;
    }
}

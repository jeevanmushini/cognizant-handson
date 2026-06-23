public class LazySingleTon {
    private static LazySingleTon instance=null;
    
    private LazySingleTon(){
        if(instance!=null){
            throw new RuntimeException("singleton is already created");
        }
    }


    public static LazySingleTon getInstance(){
        if(instance==null){
            instance=new LazySingleTon();
        }

        return instance;
    }

}

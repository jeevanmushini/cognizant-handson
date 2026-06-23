public class EagerSingleTon {
    private final static EagerSingleTon instance=new EagerSingleTon();

    public static EagerSingleTon getInstance(){
        return instance;
    }
}

import java.io.Serializable;

public class SeriealizableSingleton implements Serializable{

    private static final SeriealizableSingleton instance=new SeriealizableSingleton();
        private SeriealizableSingleton(){};
    public  static SeriealizableSingleton getInstance(){
        return instance;
    }

    public Object readResolve(){
        return instance;
    }
}

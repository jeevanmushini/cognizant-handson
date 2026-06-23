import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;

public class SerializationAttack {
    public static void main(String[] args) throws Exception{
        EnumSingleton s1=EnumSingleton.Instance;
        ObjectOutputStream out=new ObjectOutputStream(new FileOutputStream("data.ser"));
        out.writeObject(s1);
        out.close();

        ObjectInputStream in=new ObjectInputStream(new FileInputStream("data.ser"));

        EnumSingleton s2=(EnumSingleton) in.readObject();

        if(s1==s2){
            System.out.println("True");
        }
        else{
            System.out.println("False");
        }
    }
}

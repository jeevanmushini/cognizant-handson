import java.lang.reflect.Constructor;

public class ReflectionBreak {

    public static void main(String[] args) throws Exception {
        Constructor<EnumSingleton> constructor=EnumSingleton.class.getDeclaredConstructor();

        constructor.setAccessible(true);

       EnumSingleton s1= constructor.newInstance();

       if(s1!=null){
        System.out.println("Reflection is able to break singleton pattern");
       }
       else{
        System.out.println("Reflection is not able to break singleton pattern");
       }

    }

}

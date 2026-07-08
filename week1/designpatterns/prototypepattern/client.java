package prototypepattern;

public class client {
    public static void main(String[] args) throws CloneNotSupportedException{
        CharacterRegistry registry=new CharacterRegistry();
        Character soldier=registry.getCharacter("soldier");
        soldier.setPowers("Kyokushin karate,mixed martial arts");

        Character monster=registry.getCharacter("monster");
        monster.setPowers("earthquake");
    }
    
}

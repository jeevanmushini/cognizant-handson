package prototypepattern;

import java.util.HashMap;

public class CharacterRegistry {
    private static HashMap<String,Character> mapCharacter=new HashMap<>();
    static{
        mapCharacter.put("soldier",new Soldier("soldier", 200, "martialarts", "sword", "lowu"));

        mapCharacter.put("monster",new Monster("monster", 2000, "fire vommit", true, true));
    }

    public Character getCharacter(String key) throws CloneNotSupportedException{
        return mapCharacter.get(key).clone();
    }
}

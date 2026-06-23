package prototypepattern;

public class Soldier extends Character{

    String weapon;
    String durability;

    Soldier(String Charactertype,long Health,String Powers,String weapon,String durability){
        super(Charactertype, Health, Powers);
        this.weapon=weapon;
        this.durability=durability;
    }

    public Soldier clone() throws CloneNotSupportedException{
        return (Soldier) super.clone();
    }

}

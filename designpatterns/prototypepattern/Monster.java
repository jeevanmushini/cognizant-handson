package prototypepattern;

public class Monster extends Character{
        boolean horns;
        boolean magic;
        
        Monster(String Charactertype,long Health,String powers,boolean horns,boolean magic){
            super(Charactertype, Health, powers);
            this.horns=horns;
            this.magic=magic;
        }

        public Monster clone() throws  CloneNotSupportedException{
            return (Monster) super.clone();
        }
}

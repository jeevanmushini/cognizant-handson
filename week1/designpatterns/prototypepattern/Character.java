package prototypepattern;

public abstract class Character implements Cloneable{
    private String Charactertype;
    private long Health;
    private String Powers;

    Character(String Charactertype,long Health,String Powers){
        this.Charactertype=Charactertype;
        this.Health=Health;
        this.Powers=Powers;
    }
    

    /**
     * @return String return the Charactertype
     */
    public String getCharactertype() {
        return Charactertype;
    }

    /**
     * @param Charactertype the Charactertype to set
     */
    public void setCharactertype(String Charactertype) {
        this.Charactertype = Charactertype;
    }

    /**
     * @return long return the Health
     */
    public long getHealth() {
        return Health;
    }

    /**
     * @param Health the Health to set
     */
    public void setHealth(long Health) {
        this.Health = Health;
    }

    /**
     * @return String return the Powers
     */
    public String getPowers() {
        return Powers;
    }

    /**
     * @param Powers the Powers to set
     */
    public void setPowers(String Powers) {
        this.Powers = Powers;
    }

    public Character clone() throws CloneNotSupportedException{
        return (Character) super.clone();
    } 

}

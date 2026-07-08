package builderpattern;

public class Burger {
    private Size size;
    private Boolean bread;
    private Paddy paddy;
    private boolean meyonese;

    private Burger(BurgerBuilder burgerbuilder){
        this.size=burgerbuilder.size;
        this.bread=burgerbuilder.bread;
        this.paddy=burgerbuilder.paddy;
        this.meyonese=burgerbuilder.meyonese;
    }

    public static class BurgerBuilder{
        private Size size;
        private Boolean bread;
        private Paddy paddy;
        private boolean meyonese;

        public BurgerBuilder setSize(Size size){
            this.size=size;
            return this;
        }

        public BurgerBuilder setBread(boolean bread){
            this.bread=bread;
            return this;
        }
        public BurgerBuilder setPaddy(Paddy paddy){
            this.paddy=paddy;
            return this;
        }

        public BurgerBuilder setMeyonese(boolean meyonese){
            this.meyonese=meyonese;
            return this;
        }

        public Burger build(){
            return new Burger(this);
        }
    }
}

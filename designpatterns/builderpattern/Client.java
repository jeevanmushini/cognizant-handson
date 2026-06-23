package builderpattern;

public class Client {
    Burger burger=new Burger.BurgerBuilder().setSize(Size.Large).setPaddy(Paddy.chicken).setBread(true).setMeyonese(true).build();
}

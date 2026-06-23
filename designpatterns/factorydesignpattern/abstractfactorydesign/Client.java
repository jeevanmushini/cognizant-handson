package factorydesignpattern.abstractfactorydesign;

import factorydesignpattern.abstractfactorydesign.factories.UiFactory;
import factorydesignpattern.abstractfactorydesign.factories.WindowsFactory;
import factorydesignpattern.abstractfactorydesign.products.Button;
import factorydesignpattern.abstractfactorydesign.products.CheckBox;

public class Client {
    public static void main(String[] args) {
        UiFactory factory=new WindowsFactory();
        Button button = factory.CreateButton();
        CheckBox checkBox=factory.CreateCheckBox();

        button.paint();;
        checkBox.paint();
        
    }
}

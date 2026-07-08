package factorydesignpattern.abstractfactorydesign.factories;

import factorydesignpattern.abstractfactorydesign.mac.MacButton;
import factorydesignpattern.abstractfactorydesign.mac.MacCheckBox;
import factorydesignpattern.abstractfactorydesign.products.Button;
import factorydesignpattern.abstractfactorydesign.products.CheckBox;

public class MacFactory implements UiFactory{

    @Override
    public Button CreateButton() {
        return new MacButton();
    }

    @Override
    public CheckBox CreateCheckBox() {
        return new MacCheckBox();
    }

}

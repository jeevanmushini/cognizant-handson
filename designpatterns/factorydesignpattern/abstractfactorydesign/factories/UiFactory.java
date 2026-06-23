package factorydesignpattern.abstractfactorydesign.factories;

import factorydesignpattern.abstractfactorydesign.products.Button;
import factorydesignpattern.abstractfactorydesign.products.CheckBox;

public interface UiFactory {
    public Button CreateButton();
    public CheckBox CreateCheckBox();

}

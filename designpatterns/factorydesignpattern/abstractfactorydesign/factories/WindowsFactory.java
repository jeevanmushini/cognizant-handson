package factorydesignpattern.abstractfactorydesign.factories;

import factorydesignpattern.abstractfactorydesign.products.Button;
import factorydesignpattern.abstractfactorydesign.products.CheckBox;
import factorydesignpattern.abstractfactorydesign.windows.WindowsButton;
import factorydesignpattern.abstractfactorydesign.windows.WindowsCheckBox;

public class WindowsFactory implements UiFactory {

    @Override
    public Button CreateButton() {
        return new WindowsButton();
    }

    @Override
    public CheckBox CreateCheckBox() {
        return new WindowsCheckBox();
    }
    
}

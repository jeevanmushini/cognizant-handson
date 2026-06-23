package factorydesignpattern.abstractfactorydesign.windows;

import factorydesignpattern.abstractfactorydesign.products.CheckBox;

public class WindowsCheckBox implements CheckBox {

    @Override
    public void paint() {
        System.out.println("This is a windows checkbox");
    }

}

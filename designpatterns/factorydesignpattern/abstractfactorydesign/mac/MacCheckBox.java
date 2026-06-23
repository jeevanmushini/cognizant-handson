package factorydesignpattern.abstractfactorydesign.mac;

import factorydesignpattern.abstractfactorydesign.products.CheckBox;

public class MacCheckBox implements CheckBox{

    @Override
    public void paint() {
        System.out.println("This is a mac checkBox");
    }

}

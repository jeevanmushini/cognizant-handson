package factorydesignpattern.abstractfactorydesign.mac;

import factorydesignpattern.abstractfactorydesign.products.Button;

public class MacButton implements Button {

    @Override
    public void paint() {
        System.out.println("This is a mac button");
    }

}

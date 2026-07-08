package factorydesignpattern.abstractfactorydesign.windows;

import factorydesignpattern.abstractfactorydesign.products.Button;

public class WindowsButton implements Button{

    @Override
    public void paint() {
        System.out.println("This is a windows button");
    }

}

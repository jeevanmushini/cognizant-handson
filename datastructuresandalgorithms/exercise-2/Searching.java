import java.util.Arrays;
import java.util.Comparator;

public class Searching {
    public static Product linearSearch(Product[] products,long productId){
        for(Product product:products){
            if(product.getProductId()==productId){
                return product;
            }
        }
        return null;
    }

    public static Product BinarySearch(Product[] products,long productId){
        Arrays.sort(products,Comparator.comparingLong(Product::getProductId));

        int low=0;
        int high=products.length-1;
        Product result=null;

        while(low<high){
            int mid=(low+high)/2;

            if(productId == products[mid].getProductId()){
                return products[mid];
            }

            if(productId < products[mid].getProductId()){
                high=mid-1;
            }
            else{
                mid=low+1;
            }
        }
        return null;
    }
}

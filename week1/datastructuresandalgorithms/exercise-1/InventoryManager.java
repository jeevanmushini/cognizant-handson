import java.util.HashMap;
import java.util.Optional;

public class InventoryManager {
    private HashMap<Long,Product> productList=new HashMap<>();

    public void addProduct(Product product){
        productList.put(product.getProductId(),product);
    }

   public void updateQuantity(Long productId,Long quantity){
    Optional<Product> product=Optional.ofNullable(productList.get(productId));
    if(product.isPresent()){
        product.get().setQuantity(quantity);
    }
}

 public boolean deleteProduct(Long productId){
        if(productList.containsKey(productId)){
            productList.remove(productId);
            return true;
        }
        else{
            return false;
        }
    }
}
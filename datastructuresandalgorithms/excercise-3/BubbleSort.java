public class BubbleSort {
    public static void BubbleSort(Order[] orders){
       int n=orders.length;
       for(int i=0;i<n-1;i++){
         for(int j=i+1;j<n-i-1;j++){
            if(orders[j].getTotalPrice()>orders[j+1].getTotalPrice()){
                Order temp=orders[j];
                orders[j]=orders[j+1];
                orders[j+1]=temp;
            }
        }
       }
    }
}

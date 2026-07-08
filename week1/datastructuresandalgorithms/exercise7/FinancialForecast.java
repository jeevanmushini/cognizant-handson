package datastructuresandalgorithms.exercise7;

public class FinancialForecast {

    public static double forecast(
            double currentValue,
            double growthRate,
            int years){

        if(years == 0){
            return currentValue;
        }

        return forecast(
                currentValue,
                growthRate,
                years-1)
                * (1 + growthRate);
    }

    public static void main(String[] args) {

        double result =
                forecast(
                        1000,
                        0.10,
                        3);

        System.out.println(result);
    }
}


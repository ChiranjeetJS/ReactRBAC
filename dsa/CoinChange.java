package dsa;

import java.util.Arrays;
import java.util.List;
import java.util.Timer;

public class CoinChange {
    public static void main(String[] args) {
        int amount = 15;
        List<Integer> coinsList = List.of(1,2,5);
        int[] dp = new int[amount+1];
        Arrays.fill(dp,0);
        long start = System.currentTimeMillis();
        int minCoinsDpIter = getMinCoinsDpIter(amount,coinsList,dp);
        long end = System.currentTimeMillis();
       System.out.println("Time for Iterative Approach "+(end-start)+" val = "+minCoinsDpIter);
        int minCoinsDp = getMinCoinsDp(amount,coinsList,dp);
        long recDp = System.currentTimeMillis();
        System.out.println("Time for Recusrsive DP Approach "+(recDp-start)+" val = "+recDp);
       int recCoins = getMinCoinsRec(amount,coinsList);
       long rec= System.currentTimeMillis();
       System.out.println("Time for Recusrsive  Approach "+(-rec-start));





    }

    private static int getMinCoinsDp(int amount, List<Integer> coinsList,int[] dp) {
        if(amount <= 0){
            return dp[amount] = 0;
        }
        if(dp[amount] != 0){
            return dp[amount];
        }

        int min = Integer.MAX_VALUE;
        for(int coins:coinsList){
            min = Math.min(min,getMinCoinsRec(amount-coins,coinsList)+1);
            dp[amount] = min;

        }
        return dp[amount];
    }

    private static int getMinCoinsDpIter(int amount, List<Integer> coinsList,int[] dp) {
        dp[0] = 0;
        dp[1] = 1;
        dp[2] = 1;
        dp[5] = 1;
        int min = Integer.MAX_VALUE;
        for(int i=1;i<=amount;i++){
            for(int coins:coinsList){
                if(coins <= i){
                    dp[i] = Math.min(min,dp[i-coins]+1);
                }
            }
        }
        return dp[amount];
    }



    private static int getMinCoinsRec(int amount, List<Integer> coinsList) {
        if(amount <= 0){
            return 0;
        }
        int minCoins = Integer.MAX_VALUE;

        for(int coin:coinsList){
            minCoins = Math.min(minCoins,getMinCoinsRec(amount-coin,coinsList)+1);
        }

        return minCoins;
    }
}
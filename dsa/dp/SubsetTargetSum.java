package dsa.dp;

import java.util.Arrays;
import java.util.Comparator;

public class SubsetTargetSum {
    public static void main(String[] args) {
        int[] arr = {1,3,2,4};
        Comparator<Integer> comparator = (a,b) -> a-b;
        Arrays.stream(arr).sorted().limit(2).forEach(System.out::println);

        int target = 11;
        boolean[] dp = new boolean[target+1];
        boolean val = isTargetSumPossible(arr,target,0,dp);
        System.out.println(val);
    }

    private static boolean isTargetSumPossible(int[] arr, int target,int idx,boolean[] dp) {
        if(target < 0){
            return false;
        }
        if(target == 0){
            return true;
        }
        if(idx >= arr.length && target != 0){
            return false;
        }
        if(dp[target] != false){
            return dp[target];
        }
        dp[target] =  isTargetSumPossible(arr,target-arr[idx],idx+1,dp) || isTargetSumPossible(arr,target,idx+1,dp);

       return dp[dp.length-1];
    }
}
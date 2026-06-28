package dsa;

public class LCS {
    public static void main(String[] args) {
        String str1 = "bananaapples";
        String str2 = "iceapples";

        int val = getLongestSubsequence(str1,str2,0,0);
        int[][] dpArray = new int[str1.length()+1][str2.length()+1];
        int valDP = getLongestSubsequenceDP(str1,str2,0,0,dpArray);
        int valDP2 = getLongestSubsequenceDPIter(str1,str2,dpArray);
        System.out.println(val);
        System.out.println(valDP2);

      /*  for(int i=0;i<dpArray.length;i++){
            for (int j=0;j<dpArray[i].length;j++){
                System.out.print(dpArray[i][j]+" ");
            }
            System.out.println();
        }*/
    //    System.out.println(valDP);

    }

    private static int getLongestSubsequenceDPIter(String str1, String str2, int[][] dpArray) {
        for(int i=0;i<str1.length();i++){
            for(int j=0;j<str2.length();j++){
                if(str1.charAt(i)==str2.charAt(j)){
                    dpArray[i+1][j+1] = dpArray[i][j]+1;
                }
                else{
                    dpArray[i+1][j+1] = Math.max(dpArray[i+1][j],dpArray[i][j+1]);
                }
            }
        }
        return dpArray[str1.length()][str2.length()];
    }


    private static int getLongestSubsequenceDP(String str1, String str2, int i, int j, int[][] dpArray) {
       if( i >= str1.length() || j >= str2.length()){
           return dpArray[i][j];
       }

       if(dpArray[i][j] != 0){
           return dpArray[i][j];
       }
        if(str1.charAt(i) == str2.charAt(j)){
            dpArray[i+1][j+1] = dpArray[i][j]+1;
        }

        else{
            dpArray[i+1][j+1] = Math.max(dpArray[i][j+1],dpArray[i+1][j]);
        }

        return dpArray[str1.length()][str2.length()];

    }

    private static int getLongestSubsequence(String str1, String str2, int i, int j) {
        if(i >= str1.length() || j >= str2.length()){
            return 0;
        }
        if(str1.charAt(i) == str2.charAt(j)){
            return 1+getLongestSubsequence(str1,str2,i+1,j+1);
        }
        else{
            return  Math.max(getLongestSubsequence(str1,str2,i+1,j),getLongestSubsequence(str1,str2,i,j+1));
        }
    }



}
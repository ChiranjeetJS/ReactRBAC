package dsa;
public class LongestPalindrome {
    public static void main(String[] args) {
        String str = "malayalam";
        String ans = "";
        getLongestWord(str,0,"");
    }

    private static void getLongestWord(String str, int i, String s) {
        if(i >= str.length()){
            return;
        }
    }
}
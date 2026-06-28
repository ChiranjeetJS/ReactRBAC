package dsa;

import java.util.ArrayList;
import java.util.List;

public class AllPalndromes {
    public static void main(String[] args) {
        String str = "hello";
        List<List<String>> ansList = new ArrayList<>();
        getAllPalindromes(str,new ArrayList<String>(),ansList,0);
        System.out.println(ansList);
    }

    private static void getAllPalindromes(String str, ArrayList<String> strings, List<List<String>> ansList, int i) {
     if(i >= str.length()){
         ansList.add(new ArrayList<>(strings));
         System.out.println(strings);
         return;
     }

     for(int index=i;index< str.length();index++){
         String s = str.substring(i,index+1);
         if(isPalindrome(str,i,index)){
             strings.add(str.substring(i,index+1));
             getAllPalindromes(str,strings,ansList,index+1);
             strings.remove(strings.getLast());
         }
     }

    }


    private static boolean isPalindrome(String str, int st, int end) {
     System.out.println(str.substring(st,end+1));
        while (end >= st){
            if(str.charAt(end) != str.charAt(st)){
                return false;
            }
            end--;
            st++;
        }
        return true;
    }
}
package myJavaProgram;

public class ThreadExample implements Runnable {

    public void run() {
        String name = Thread.currentThread().getName();
        for (int i = 0; i < 101; i++) {
            if(name.equals("Even") && i%2==0) {
                System.out.println(i + "printed by thread " + name);
            }
            else if(name.equals("Odd") && i%2==1){
                System.out.println(i + "printed by thread " + name);
            }

        }
    }

}
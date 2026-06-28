package myJavaProgram;

public class ThreadMain {
    public static void main(String[] args) {
        ThreadExample threadExample = new ThreadExample();
        Thread t1 =  new Thread(threadExample,"Odd");
        Thread t2 = new Thread(threadExample,"Even");
        t1.start();
        t2.start();
    }
}

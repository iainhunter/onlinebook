import Lynx.Lynx;
import Web.BodyThread;
import Web.ClockThread;

import java.net.*;
import java.lang.*;

// Main class and function for the scoreboard Java server
public class Main {
    public static void main(String[] args) throws UnknownHostException {
        // Ports from Lynx
        int lynx_body_port = 4242;
        int lynx_clock_port = 4243;

        // Ports for the web sockets to connect to
        int bodyPort = 8887;
        int clockPort = 8886;

        System.out.println("Starting servers...");

        // Start the body thread
        BodyThread bodyThread = new BodyThread(lynx_body_port, bodyPort);
        bodyThread.setDaemon(true); // Means the thread will end with main()
        bodyThread.start();

        // Start the clock thread
        ClockThread clockThread = new ClockThread(lynx_clock_port, clockPort);
        clockThread.setDaemon(true); // Means the thread will end with main()
        clockThread.start();

        // Threads have been started, now run forever
        //noinspection InfiniteLoopStatement
        while (true) {}
    }
}

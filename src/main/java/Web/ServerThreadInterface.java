package Web;

import Lynx.Lynx;

import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.SocketException;

// Super class for the Threads
public class ServerThreadInterface extends Thread {
    static final Lynx lynx = new Lynx();
    int lynx_port;
    int server_port;
    private String type;
    private int socket_timeout;
    DatagramSocket datagramSocket;
    byte[] buffer = new byte[536];
    DatagramPacket receive = null;
    String recStr = null;

    public ServerThreadInterface(int lynx_port, int server_port, int socket_timeout, String type) {
        this.lynx_port = lynx_port;
        this.server_port = server_port;
        this.socket_timeout = socket_timeout;
        this.type = type;
        datagramSocket = null;
    }

    @Override
    public void run() {
        super.run();

        try {
            datagramSocket = new DatagramSocket(lynx_port);
            datagramSocket.setSoTimeout(socket_timeout);
            System.out.println("Listening on port " + lynx_port + " for " + type);
        } catch (SocketException e) {
            System.out.println("Failed starting " + type + " socket on port " + lynx_port);
            e.printStackTrace();
        }
    }
}

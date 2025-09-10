package Web;

import Model.ClockModel;

import java.io.IOException;
import java.net.*;

// Thread that runs the body server, receiving from lynx and then broadcasting the result
public class ClockThread extends ServerThreadInterface {
    public static final int SOCKET_TIMEOUT = 5000;

    public ClockThread(int lynx_port, int server_port) {
        super(lynx_port, server_port, SOCKET_TIMEOUT, "clock");
    }

    @Override
    public void run() {
        super.run();

        ClockServer clockServer = null;
        try {
            clockServer = new ClockServer(server_port);
        } catch (UnknownHostException e) {
            e.printStackTrace();
        }
        assert clockServer != null;
        clockServer.start();
        System.out.println( "Clock server started on port: " + clockServer.getPort() );

        ClockModel clockModel = null;
        //noinspection InfiniteLoopStatement
        while (true) {
            receive = new DatagramPacket(buffer, buffer.length);

            try {
                datagramSocket.receive(receive);
                recStr = new String(receive.getData(), 0, receive.getLength());
                clockModel = lynx.clockFromLynx(recStr);

                if (clockModel != null) {
                    clockServer.broadcast(clockModel.toString());
                }
            } catch (SocketTimeoutException ex) {
                // do nothing, this will happen if Lynx isn't broadcasting
            } catch (IOException e) {
                e.printStackTrace();
            }

            //System.out.println(clockModel.toString());
        }
    }
}

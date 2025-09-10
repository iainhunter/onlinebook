package Web;

import Lynx.Lynx;
import Model.BodyModel;

import java.io.IOException;
import java.net.*;

// Thread that runs the body server, receiving from lynx and then broadcasting the result
public class BodyThread extends ServerThreadInterface {
    public static final int SOCKET_TIMEOUT = 5000;
    public static final int LYNX_UDP_LENGTH = 536;
    BodyModel bodyModel;

    public BodyThread(int lynx_port, int server_port) {
        super(lynx_port, server_port, SOCKET_TIMEOUT, "body");
    }

    @Override
    public void run() {
        super.run();

        BodyServer bodyServer = null;
        try {
            bodyServer = new BodyServer(server_port);
        } catch (UnknownHostException e) {
            e.printStackTrace();
        }

        assert bodyServer != null;
        bodyServer.start();
        System.out.println( "BodyServer started on port: " + bodyServer.getPort() );

        StringBuilder tmpStr = new StringBuilder();
        //noinspection InfiniteLoopStatement
        while (true) {
            receive = new DatagramPacket(buffer, buffer.length);

            try {
                datagramSocket.receive(receive);
                // if we get a full packet, append it and wait till we get an incomplete one
                if (receive.getLength() == LYNX_UDP_LENGTH) {
                    tmpStr.append(new String(receive.getData(), 0, receive.getLength()));
                }
                // we have an incomplete packet, assume this means the end of a full result set
                //  and process it.
                else {
                    recStr = tmpStr + new String(receive.getData(), 0, receive.getLength());
                    tmpStr = new StringBuilder();

                    System.out.println("str:" + recStr);
                    bodyModel = lynx.bodyFromLynx(recStr); // parse recStr
                    bodyServer.broadcast(bodyModel.toString()); // broadcast the parsed string
                    // System.out.println(bodyModel);
                    recStr = "";
                }
            } catch (SocketTimeoutException ex) {
                // Do nothing - server will time out if Lynx isn't sending anything.
            } catch (IOException e) {
                e.printStackTrace();
            }
        }
    }

    public BodyModel getModel() {
        return bodyModel;
    }
}

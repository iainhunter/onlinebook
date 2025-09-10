package Web;

import org.java_websocket.WebSocket;
import org.java_websocket.handshake.ClientHandshake;
import org.java_websocket.server.WebSocketServer;

import java.net.InetSocketAddress;
import java.net.UnknownHostException;

public class ClockServer extends WebSocketServer {

    public ClockServer(int port) throws UnknownHostException {
        super( new InetSocketAddress(port) );
    }

    @Override
    public void onOpen(WebSocket conn, ClientHandshake clientHandshake) {
        //conn.send("Welcome to the clock server!"); //This method sends a message to the new client
    }

    @Override
    public void onClose(WebSocket conn, int i, String s, boolean b) {

    }

    @Override
    public void onMessage(WebSocket conn, String s) {

    }

    @Override
    public void onError(WebSocket conn, Exception ex) {
        ex.printStackTrace();
        if( conn != null ) {
            // some errors like port binding failed may not be assignable to a specific websocket
        }
    }

    @Override
    public void onStart() {
        System.out.println("Server started!");
        setConnectionLostTimeout(0);
        setConnectionLostTimeout(100);
    }
}

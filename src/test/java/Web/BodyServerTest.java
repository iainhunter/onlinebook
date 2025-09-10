package Web;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

import static org.junit.jupiter.api.Assertions.*;

class BodyServerTest {

    @org.junit.jupiter.api.Test
    void serverTest() throws InterruptedException , IOException {
        int bodyPort = 8887;
        int clockPort = 8886;

        BodyServer s = new BodyServer( bodyPort );
        s.start();
        System.out.println( "BodyServer started on port: " + s.getPort() );

        s.broadcast("HELLO_WORLD");
        BufferedReader sysin = new BufferedReader( new InputStreamReader( System.in ) );
        while ( true ) {
            s.broadcast("HELLO_WORLD");
            /*
            String in = sysin.readLine();
            s.broadcast( in );
            if( in.equals( "exit" ) ) {
                s.stop(1000);
                break;
            }

             */
        }
    }
}
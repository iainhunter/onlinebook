package Web;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class ClockThreadTest {

    @Test
    void run() {
        ClockThread clockThread = new ClockThread(4243, 8886);
        clockThread.setDaemon(true);
        clockThread.start();
        while(true) {
        }
    }
}
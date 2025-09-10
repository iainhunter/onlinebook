package Model;

import com.google.gson.Gson;

// Represents a Clock object
public class ClockModel {
  private String clock;

  public ClockModel() {
  }

  public ClockModel(String clock) {
    this.clock = clock;
  }

  public void setClock(String clock) {
    this.clock = clock;
  }

  public String getClock() {
    return this.clock;
  }

  @Override
  public String toString() {
    Gson gson = new Gson();
    return gson.toJson(this);
  }
}

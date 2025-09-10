package Model;

import java.util.Objects;

public class ResultTrailerModel {
    private String heat;
    private String wind;
    private String dist;

    public String getHeat() {
        return heat;
    }

    public String getWind() {
        return wind;
    }

    public String getDist() {
        return dist;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ResultTrailerModel that = (ResultTrailerModel) o;
        return Objects.equals(heat, that.heat) &&
                Objects.equals(wind, that.wind) &&
                Objects.equals(dist, that.dist);
    }

    @Override
    public String toString() {
        return "ResultTrailerModel{" +
                "heat='" + heat + '\'' +
                ", wind='" + wind + '\'' +
                ", dist='" + dist + '\'' +
                '}';
    }
}

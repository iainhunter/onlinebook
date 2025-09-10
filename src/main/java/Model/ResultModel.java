package Model;

import java.util.Objects;

// Represents a full result (runner)
public class ResultModel implements Comparable<ResultModel> {
    private Integer place;
    private Integer lane;
    private String bib; // left bibs as strings in case they're not always numbers. idk if necessary.
    private String name;
    private String team;
    private String mark; // time

    // getters and setters
    public void setPlace(Integer place) {
        this.place = place;
    }

    public void setLane(Integer lane) {
        this.lane = lane;
    }

    public void setBib(String bib) {
        this.bib = bib;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setTeam(String team) {
        this.team = team;
    }

    public void setMark(String mark) {
        this.mark = mark;
    }

    public Integer getPlace() {
        return place;
    }

    public Integer getLane() {
        return lane;
    }

    public String getBib() {
        return bib;
    }

    public String getName() {
        return name;
    }

    public String getTeam() {
        return team;
    }

    public String getMark() {
        return mark;
    }

    // returns true if the object is null
    public boolean isNull() {
        return name.equals("");
    }


    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ResultModel that = (ResultModel) o;
        return Objects.equals(place, that.place) &&
                Objects.equals(lane, that.lane) &&
                Objects.equals(bib, that.bib) &&
                Objects.equals(name, that.name) &&
                Objects.equals(team, that.team) &&
                Objects.equals(mark, that.mark);
    }

    @Override
    public int hashCode() {
        return Objects.hash(place, lane, bib, name, team, mark);
    }

    @Override
    public String toString() {
        return "ResultModel{" +
                "place=" + place +
                ", lane=" + lane +
                ", bib='" + bib + '\'' +
                ", name='" + name + '\'' +
                ", team='" + team + '\'' +
                ", mark='" + mark + '\'' +
                '}';
    }

    @Override
    public int compareTo(ResultModel o) {
        if (this.place == null && o.place != null) {
            return 1;
        }
        if (this.place != null && o.place == null) {
            return -1;
        }
        if (this.place == null && o.place == null) {
            if (this.lane != null && o.lane != null) {
                return this.lane - o.lane;
            }
            else {
                return 1;
            }
        }
        return this.place - o.place;
    }
}

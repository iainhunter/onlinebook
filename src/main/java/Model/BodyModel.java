package Model;

import com.google.gson.Gson;
import java.util.*;

// Represents a results body
public class BodyModel {
    private ResultHeaderModel header;
    private SortedSet<ResultModel> results = new TreeSet<>();
    private ResultTrailerModel trailer;

    public BodyModel() {
    }

    // getters and setters
    public ResultHeaderModel getHeader() {
        return header;
    }

    public void setHeader(ResultHeaderModel header) {
        this.header = header;
    }

    public SortedSet<ResultModel> getResults() {
        return results;
    }

    public void setResults(SortedSet<ResultModel> results) {
        this.results = results;
    }

    public ResultTrailerModel getTrailer() {
        return trailer;
    }

    public void setTrailer(ResultTrailerModel trailer) {
        this.trailer = trailer;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        BodyModel bodyModel = (BodyModel) o;
        return Objects.equals(header, bodyModel.header) &&
                Objects.equals(results, bodyModel.results) &&
                Objects.equals(trailer, bodyModel.trailer);
    }

    @Override
    public String toString() {
        Gson gson = new Gson();
        return gson.toJson(this);
    }
}

package Lynx;

import Model.*;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import com.google.gson.TypeAdapter;
import com.google.gson.stream.JsonReader;
import com.google.gson.stream.JsonToken;
import com.google.gson.stream.JsonWriter;

import java.io.IOException;
import java.util.SortedSet;
import java.util.TreeSet;

/*
Serializer that translates Lynx output from body_json.lss and clock_json.lss to Java objects
*/
public class Lynx {
    private final Gson gson = new GsonBuilder()
            .registerTypeAdapter(Integer.class, IntegerTypeAdapter)
            .create();

    public Lynx() {
    }

    // Returns a ClockModel object from a clock_json.lss string
    public ClockModel clockFromLynx(String str) {
        ClockModel clockModel = gson.fromJson(str, ClockModel.class);
        if (clockModel != null) {
            clockModel.setClock(clockModel.getClock().trim());
        }
        return clockModel;
    }

    // Returns a BodyModel object from a body_json.lss string
    public BodyModel bodyFromLynx(String str) {
        int index = str.indexOf("},],") + 1;
        StringBuilder sb = new StringBuilder(str);
        sb.deleteCharAt(index);
        BodyModel bodyModel = (gson.fromJson(sb.toString(), BodyModel.class));

        cleanNulls(bodyModel);
        cleanMarks(bodyModel);

        return bodyModel;
    }

    private void cleanMarks(BodyModel data) {
        String cleanStr = null;
        for (ResultModel resultModel : data.getResults()) {
            cleanStr = resultModel.getMark().trim();
            resultModel.setMark(cleanStr);
        }
    }

    private void cleanNulls(BodyModel data) {
        SortedSet<ResultModel> results = new TreeSet<>();
        for (ResultModel resultModel : data.getResults()) {
            if (!resultModel.isNull()) {
                results.add(resultModel);
            }
        }

        data.setResults(results);
    }

    // Gson stuff
    private static TypeAdapter<Number> IntegerTypeAdapter = new TypeAdapter<Number>() {
        @Override
        public void write(JsonWriter out, Number value)
                throws IOException {
            out.value(value);
        }

        @Override
        public Number read(JsonReader in) throws IOException {
            if (in.peek() == JsonToken.NULL) {
                in.nextNull();
                return null;
            }
            try {
                String result = in.nextString();
                if ("".equals(result)) {
                    return null;
                }
                return Integer.parseInt(result);
            } catch (NumberFormatException e) {
                throw new JsonSyntaxException(e);
            }
        }
    };
}

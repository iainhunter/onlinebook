package Lynx;

import Model.BodyModel;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class LynxTest {

    public static Lynx lynx = new Lynx();

    @Test
    void bodyFromLynx() throws MalformedLynxDataException {
        String str = "{\"header\":{\"title\": \"Boys 3000 Meter\"},\"results\": [{ \"place\": \"\",\n" +
                "  \"lane\": \"1\",\n" +
                "  \"bib\": \"1507\",\n" +
                "  \"name\": \"Torres\",\n" +
                "  \"team\": \"Silver Crk\",\n" +
                "  \"mark\": \"8:47.6  \"\n" +
                "},{ \"place\": \"\",\n" +
                "  \"lane\": \"16\",\n" +
                "  \"bib\": \"1335\",\n" +
                "  \"name\": \"Rodriguez\",\n" +
                "  \"team\": \"Mission\",\n" +
                "  \"mark\": \"8:52.1  \"\n" +
                "},{ \"place\": \"\",\n" +
                "  \"lane\": \"12\",\n" +
                "  \"bib\": \"1458\",\n" +
                "  \"name\": \"Hansen\",\n" +
                "  \"team\": \"SaintIgnat\",\n" +
                "  \"mark\": \"8:52.8  \"\n" +
                "},{ \"place\": \"\",\n" +
                "  \"lane\": \"9\",\n" +
                "  \"bib\": \"984\",\n" +
                "  \"name\": \"Henstorf\",\n" +
                "  \"team\": \"Ama Valley\",\n" +
                "  \"mark\": \"8:54.4  \"\n" +
                "},{ \n" +
                "\"place\": \"\",\n" +
                "  \"lane\": \"7\",\n" +
                "  \"bib\": \"1459\",\n" +
                "  \"name\": \"Wellman\",\n" +
                "  \"team\": \"SaintIgnat\",\n" +
                "  \"mark\": \"8:55.0  \"\n" +
                "},{ \"place\": \"\",\n" +
                "  \"lane\": \"2\",\n" +
                "  \"bib\": \"1163\",\n" +
                "  \"name\": \"Trueba\",\n" +
                "  \"team\": \"Huntington\",\n" +
                "  \"mark\": \"8:56.3  \"\n" +
                "},{ \"place\": \"\",\n" +
                "  \"lane\": \"5\",\n" +
                "  \"bib\": \"1222\",\n" +
                "  \"name\": \"Embaye\",\n" +
                "  \"team\": \"Logan\",\n" +
                "  \"mark\": \"8:57.5  \"\n" +
                "},{ \"place\": \"\",\n" +
                "  \"lane\": \"19\",\n" +
                "  \"bib\": \"1116\",\n" +
                "  \"name\": \"Miramonte\",\n" +
                "  \"team\": \"Golden Val\",\n" +
                "  \"mark\": \"8:57.7  \"\n" +
                "},{ \"place\": \"\",\n" +
                "  \"lane\": \"14\",\n" +
                "  \"bib\": \"1520\",\n" +
                "  \"name\n" +
                "\": \"Gohlke\",\n" +
                "  \"team\": \"Skyline\",\n" +
                "  \"mark\": \"8:58.1  \"\n" +
                "},{ \"place\": \"\",\n" +
                "  \"lane\": \"3\",\n" +
                "  \"bib\": \"1350\",\n" +
                "  \"name\": \"Nelson\",\n" +
                "  \"team\": \"Napa\",\n" +
                "  \"mark\": \"8:59.1  \"\n" +
                "},],\"trailer\":{\n" +
                "  \"heat\": \"Boys 3000 Meter\",\n" +
                "  \"wind\": \"nwi\",\n" +
                "  \"dist\": \"0\"\n" +
                "}}";
        int index = str.indexOf("},],") + 1;
        StringBuilder sb = new StringBuilder(str);
        sb.deleteCharAt(index);
        str = sb.toString();
        BodyModel model = lynx.bodyFromLynx(str);
        System.out.println(model);
    }
}
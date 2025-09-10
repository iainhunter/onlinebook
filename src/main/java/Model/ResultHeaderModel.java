package Model;

public class ResultHeaderModel {
    private String title;

    public String getTitle() {
        return title;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ResultHeaderModel other = (ResultHeaderModel) o;
        return this.title.equals(other.title);
    }

    @Override
    public String toString() {
        return "ResultHeaderModel{" +
                "title='" + title + '\'' +
                '}';
    }
}

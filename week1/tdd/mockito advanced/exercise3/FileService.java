package tdd.mockitoadvanced.exercise3;

public class FileService {
    private final FileReader fileReader;
    private final FileWriter fileFileWriter;

    public FileService(FileReader fileReader, FileWriter fileFileWriter) {
        this.fileReader = fileReader;
        this.fileFileWriter = fileFileWriter;
    }

    public String processFile() {
        String data = fileReader.read();
        String processed = "Processed " + data;
        fileFileWriter.write(processed);
        return processed;
    }
}

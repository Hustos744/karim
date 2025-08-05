module com.example.webbrouser {
    requires javafx.controls;
    requires javafx.fxml;
    requires javafx.web;


    opens com.example.webbrouser to javafx.fxml;
    exports com.example.webbrouser;
}
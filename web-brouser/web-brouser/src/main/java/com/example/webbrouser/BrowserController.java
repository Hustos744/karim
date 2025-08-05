package com.example.webbrouser;

import javafx.fxml.FXML;
import javafx.scene.control.TextField;
import javafx.scene.web.WebEngine;
import javafx.scene.web.WebView;

public class BrowserController {

    @FXML private TextField urlField;
    @FXML private WebView webView;

    private WebEngine webEngine;

    @FXML
    public void initialize() {
        webEngine = webView.getEngine();
        urlField.setText("https://www.google.com");
        webEngine.load(urlField.getText());
    }

    @FXML
    public void handleGo() {
        String url = urlField.getText();
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            url = "http://" + url;
        }
        webEngine.load(url);
    }
}

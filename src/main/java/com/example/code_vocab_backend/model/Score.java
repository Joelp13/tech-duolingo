package com.example.code_vocab_backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "scores")
public class Score {

    @Id
    private String id;

    private String username;
    private int totalAttempts;
    private int correctAnswers;
}

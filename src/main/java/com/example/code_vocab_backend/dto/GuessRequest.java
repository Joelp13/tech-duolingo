package com.example.code_vocab_backend.dto;

import lombok.Data;

@Data
public class GuessRequest {
    private String termId;
    private String userGuess;
    private String username;
}

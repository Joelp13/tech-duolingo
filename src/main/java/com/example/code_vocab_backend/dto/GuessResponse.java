package com.example.code_vocab_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class GuessResponse {
    private boolean correct;
    private String message;
}

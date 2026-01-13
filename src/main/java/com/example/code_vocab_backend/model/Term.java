package com.example.code_vocab_backend.model;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "terms")
public class Term {

    @Id
    private String id;

    @NotBlank
    private String term;

    @NotBlank
    private String definition;

    @NotBlank
    private String example;
}

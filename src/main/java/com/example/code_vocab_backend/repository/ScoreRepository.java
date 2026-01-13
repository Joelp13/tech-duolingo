package com.example.code_vocab_backend.repository;

import com.example.code_vocab_backend.model.Score;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface ScoreRepository extends MongoRepository<Score, String> {
    Optional<Score> findByUsername(String username);
}

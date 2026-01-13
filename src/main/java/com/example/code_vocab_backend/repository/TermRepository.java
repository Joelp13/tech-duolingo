package com.example.code_vocab_backend.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.example.code_vocab_backend.model.Term;

public interface TermRepository extends MongoRepository<Term, String> {
}

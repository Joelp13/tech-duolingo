package com.example.code_vocab_backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.example.code_vocab_backend.model.Term;
import com.example.code_vocab_backend.repository.TermRepository;

import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class TermService {

    private final TermRepository repository;
    private final Random random = new Random();

    public Term save(Term term) {
        return repository.save(term);
    }

    public List<Term> getAll() {
        return repository.findAll();
    }

    public void deleteAll() {
        repository.deleteAll();
    }

    // Game logic
    public Term getRandomTerm() {
        List<Term> terms = repository.findAll();
        if (terms.isEmpty()) {
            throw new RuntimeException("No terms available");
        }
        return terms.get(random.nextInt(terms.size()));
    }

    public boolean checkAnswer(String termId, String userGuess) {
        Term term = repository.findById(termId)
                .orElseThrow(() -> new RuntimeException("Term not found"));

        return term.getTerm().equalsIgnoreCase(userGuess.trim());
    }
}

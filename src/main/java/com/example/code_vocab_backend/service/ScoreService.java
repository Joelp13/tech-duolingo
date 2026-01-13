package com.example.code_vocab_backend.service;

import com.example.code_vocab_backend.model.Score;
import com.example.code_vocab_backend.repository.ScoreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ScoreService {

    private final ScoreRepository scoreRepository;

    public Score updateScore(String username, boolean correct) {

        Score score = scoreRepository.findByUsername(username)
                .orElseGet(() -> {
                    Score s = new Score();
                    s.setUsername(username);
                    s.setTotalAttempts(0);
                    s.setCorrectAnswers(0);
                    return s;
                });

        score.setTotalAttempts(score.getTotalAttempts() + 1);

        if (correct) {
            score.setCorrectAnswers(score.getCorrectAnswers() + 1);
        }

        return scoreRepository.save(score);
    }

    public Score getUserScore(String username) {
        return scoreRepository.findByUsername(username)
                .orElseGet(() -> {
                    Score score = new Score();
                    score.setUsername(username);
                    score.setTotalAttempts(0);
                    score.setCorrectAnswers(0);
                    return scoreRepository.save(score);
                });
    }

}

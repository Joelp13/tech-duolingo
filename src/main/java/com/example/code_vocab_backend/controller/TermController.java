package com.example.code_vocab_backend.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.example.code_vocab_backend.model.Term;
import com.example.code_vocab_backend.model.Score;
import com.example.code_vocab_backend.service.TermService;
import com.example.code_vocab_backend.service.ScoreService;
import com.example.code_vocab_backend.dto.GuessRequest;
import com.example.code_vocab_backend.dto.GuessResponse;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/terms")
@CrossOrigin
@RequiredArgsConstructor
public class TermController {

    private final TermService termService;
    private final ScoreService scoreService;

    // CREATE
    @PostMapping
    public Term addTerm(@Valid @RequestBody Term term) {
        return termService.save(term);
    }

    // READ
    @GetMapping("/all")
    public List<Term> getAllTerms() {
        return termService.getAll();
    }

    // DELETE ALL TERMS (NEW)
    @DeleteMapping("/all")
    public String deleteAllTerms() {
        termService.deleteAll();
        return "All terms deleted successfully";
    }

    // GAME QUESTION
    @GetMapping("/game/question")
    public Map<String, String> getQuestion() {
        Term term = termService.getRandomTerm();
        return Map.of(
                "termId", term.getId(),
                "definition", term.getDefinition()
        );
    }

    // GAME GUESS
    @PostMapping("/game/guess")
    public GuessResponse submitGuess(@RequestBody GuessRequest request) {

        boolean correct = termService.checkAnswer(
                request.getTermId(),
                request.getUserGuess()
        );

        scoreService.updateScore(request.getUsername(), correct);

        return new GuessResponse(
                correct,
                correct ? "Correct answer!" : "Wrong answer"
        );
    }


    // SCORE
    @GetMapping("/game/score/{username}")
    public Score getScore(@PathVariable String username) {
        return scoreService.getUserScore(username);
    }

}

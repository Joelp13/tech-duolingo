package com.example.code_vocab_backend.controller;

import com.example.code_vocab_backend.model.Score;
import com.example.code_vocab_backend.service.ScoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/score")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class ScoreController {

    private final ScoreService scoreService;

    @GetMapping("/user/{username}")
    public Score getUserScore(@PathVariable String username) {
        return scoreService.getUserScore(username);
    }
}

package com.example.code_vocab_backend.controller;

import com.example.code_vocab_backend.model.Score;
import com.example.code_vocab_backend.model.User;
import com.example.code_vocab_backend.repository.ScoreRepository;
import com.example.code_vocab_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final ScoreRepository scoreRepository;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/scores")
    public List<Score> getAllScores() {
        return scoreRepository.findAll();
    }
}

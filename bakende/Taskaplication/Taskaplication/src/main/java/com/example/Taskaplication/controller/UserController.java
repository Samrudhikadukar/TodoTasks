package com.example.Taskaplication.controller;

import com.example.Taskaplication.entity.User;
import com.example.Taskaplication.dto.UserDTO;
import com.example.Taskaplication.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class UserController {
    @GetMapping("/test")
    public String testApi() {
        return "Backend working fine";
    }

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        userService.registerUser(user);
        return "User Registered Successfully";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        User u = userService.loginUser(user.getEmail(), user.getPassword());

        if (u != null) {
            return "Login Successful";
        }
        return "Invalid user";
    }
}

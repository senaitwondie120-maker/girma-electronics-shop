package com.girma.shop.business.controller;

import com.girma.shop.business.dto.AuthResponseDto;
import com.girma.shop.business.dto.LoginRequestDto;
import com.girma.shop.business.dto.RegisterRequestDto;
import com.girma.shop.business.dto.UserResponseDto;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.service.interfaces.AuthService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponseDto register(@Valid @RequestBody RegisterRequestDto dto) {
        return authService.registerCustomer(dto);
    }

    @PostMapping("/login")
    public AuthResponseDto login(@Valid @RequestBody LoginRequestDto dto) {
        return authService.login(dto);
    }

    @GetMapping("/me")
    public UserResponseDto me(Authentication auth) {
        User user = (User) auth.getPrincipal();
        return authService.getCurrentUserDto(user);
    }

    @PostMapping("/logout")
    public Map<String, String> logout(Authentication auth) {
        if (auth != null && auth.getCredentials() instanceof String token) {
            authService.logout(token);
        }
        return Map.of("message", "Signed out.");
    }
}

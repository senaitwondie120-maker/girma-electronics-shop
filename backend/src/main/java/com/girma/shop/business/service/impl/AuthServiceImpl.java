package com.girma.shop.business.service.impl;

import com.girma.shop.business.dto.AuthResponseDto;
import com.girma.shop.business.dto.LoginRequestDto;
import com.girma.shop.business.dto.RegisterRequestDto;
import com.girma.shop.business.dto.UserResponseDto;
import com.girma.shop.business.entity.AuthToken;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.UserRole;
import com.girma.shop.business.exception.BadRequestException;
import com.girma.shop.business.exception.UnauthorizedException;
import com.girma.shop.business.mapper.UserMapper;
import com.girma.shop.business.repository.AuthTokenRepository;
import com.girma.shop.business.repository.UserRepository;
import com.girma.shop.business.service.interfaces.AuthService;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.Optional;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthServiceImpl implements AuthService {

    private static final int TOKEN_DAYS = 7;
    private final SecureRandom random = new SecureRandom();

    private final UserRepository userRepository;
    private final AuthTokenRepository authTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;

    public AuthServiceImpl(
            UserRepository userRepository,
            AuthTokenRepository authTokenRepository,
            PasswordEncoder passwordEncoder,
            UserMapper userMapper) {
        this.userRepository = userRepository;
        this.authTokenRepository = authTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.userMapper = userMapper;
    }

    @Override
    @Transactional
    public AuthResponseDto registerCustomer(RegisterRequestDto dto) {
        String email = dto.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new BadRequestException("An account with this email already exists.");
        }

        User user = new User();
        user.setFullName(dto.getFullName().trim());
        user.setEmail(email);
        user.setPhone(dto.getPhone().trim());
        user.setPasswordHash(passwordEncoder.encode(dto.getPassword()));
        user.setRole(UserRole.CUSTOMER);
        user.setActive(true);

        User saved = userRepository.save(user);
        String token = issueToken(saved);
        return new AuthResponseDto(token, userMapper.toDto(saved));
    }

    @Override
    @Transactional
    public AuthResponseDto login(LoginRequestDto dto) {
        String email = dto.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password."));

        if (!user.isActive()) {
            throw new UnauthorizedException("This account has been deactivated.");
        }
        if (!passwordEncoder.matches(dto.getPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email or password.");
        }

        String token = issueToken(user);
        return new AuthResponseDto(token, userMapper.toDto(user));
    }

    @Override
    @Transactional
    public void logout(String token) {
        if (token != null && !token.isBlank()) {
            authTokenRepository.deleteById(token);
        }
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findUserByToken(String token) {
        if (token == null || token.isBlank()) {
            return Optional.empty();
        }
        return authTokenRepository.findByToken(token)
                .filter(t -> t.getExpiresAt().isAfter(LocalDateTime.now()))
                .map(AuthToken::getUser)
                .filter(User::isActive);
    }

    @Override
    public UserResponseDto getCurrentUserDto(User user) {
        return userMapper.toDto(user);
    }

    private String issueToken(User user) {
        byte[] bytes = new byte[36];
        random.nextBytes(bytes);
        String raw = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        AuthToken token = new AuthToken();
        token.setToken(raw);
        token.setUser(user);
        token.setExpiresAt(LocalDateTime.now().plusDays(TOKEN_DAYS));
        authTokenRepository.save(token);
        return raw;
    }
}

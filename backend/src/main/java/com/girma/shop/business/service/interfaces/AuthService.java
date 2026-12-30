package com.girma.shop.business.service.interfaces;

import com.girma.shop.business.dto.AuthResponseDto;
import com.girma.shop.business.dto.LoginRequestDto;
import com.girma.shop.business.dto.RegisterRequestDto;
import com.girma.shop.business.dto.UserResponseDto;
import com.girma.shop.business.entity.User;
import java.util.Optional;

public interface AuthService {
    AuthResponseDto registerCustomer(RegisterRequestDto dto);

    AuthResponseDto login(LoginRequestDto dto);

    void logout(String token);

    Optional<User> findUserByToken(String token);

    UserResponseDto getCurrentUserDto(User user);
}

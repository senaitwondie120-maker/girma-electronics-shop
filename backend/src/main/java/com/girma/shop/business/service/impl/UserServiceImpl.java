package com.girma.shop.business.service.impl;

import com.girma.shop.business.dto.CreateEmployeeRequestDto;
import com.girma.shop.business.dto.UserResponseDto;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.UserRole;
import com.girma.shop.business.exception.BadRequestException;
import com.girma.shop.business.exception.ResourceNotFoundException;
import com.girma.shop.business.mapper.UserMapper;
import com.girma.shop.business.repository.AuthTokenRepository;
import com.girma.shop.business.repository.UserRepository;
import com.girma.shop.business.service.interfaces.UserService;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final AuthTokenRepository authTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;

    public UserServiceImpl(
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
    @Transactional(readOnly = true)
    public List<UserResponseDto> listAllUsers() {
        return userRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(userMapper::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponseDto> listUsersByRole(UserRole role) {
        return userRepository.findByRoleOrderByCreatedAtDesc(role).stream()
                .map(userMapper::toDto)
                .toList();
    }

    @Override
    @Transactional
    public UserResponseDto createEmployee(CreateEmployeeRequestDto dto) {
        String email = dto.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new BadRequestException("An account with this email already exists.");
        }
        User emp = new User();
        emp.setFullName(dto.getFullName().trim());
        emp.setEmail(email);
        emp.setPhone(dto.getPhone().trim());
        emp.setPasswordHash(passwordEncoder.encode(dto.getPassword()));
        emp.setRole(UserRole.EMPLOYEE);
        emp.setActive(true);
        return userMapper.toDto(userRepository.save(emp));
    }

    @Override
    @Transactional
    public UserResponseDto toggleActive(Long id, boolean active) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
        if (user.getRole() == UserRole.ADMIN && !active) {
            throw new BadRequestException("Admin account cannot be deactivated.");
        }
        user.setActive(active);
        if (!active) {
            authTokenRepository.deleteByUser(user);
        }
        return userMapper.toDto(userRepository.save(user));
    }
}

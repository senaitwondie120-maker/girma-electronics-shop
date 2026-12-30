package com.girma.shop.business.controller;

import com.girma.shop.business.dto.CreateEmployeeRequestDto;
import com.girma.shop.business.dto.UserResponseDto;
import com.girma.shop.business.enums.UserRole;
import com.girma.shop.business.service.interfaces.UserService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<UserResponseDto> list(
            @RequestParam(value = "role", required = false) UserRole role) {
        return role != null
                ? userService.listUsersByRole(role)
                : userService.listAllUsers();
    }

    @PostMapping("/employees")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponseDto createEmployee(@Valid @RequestBody CreateEmployeeRequestDto dto) {
        return userService.createEmployee(dto);
    }

    @PatchMapping("/{id}/active")
    public UserResponseDto toggleActive(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> body) {
        boolean active = Boolean.TRUE.equals(body.get("active"));
        return userService.toggleActive(id, active);
    }
}

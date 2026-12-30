package com.girma.shop.business.service.interfaces;

import com.girma.shop.business.dto.CreateEmployeeRequestDto;
import com.girma.shop.business.dto.UserResponseDto;
import com.girma.shop.business.enums.UserRole;
import java.util.List;

public interface UserService {
    List<UserResponseDto> listAllUsers();

    List<UserResponseDto> listUsersByRole(UserRole role);

    UserResponseDto createEmployee(CreateEmployeeRequestDto dto);

    UserResponseDto toggleActive(Long id, boolean active);
}

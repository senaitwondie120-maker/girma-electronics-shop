package com.girma.shop.business.service.interfaces;

import com.girma.shop.business.dto.CreateRepairRequestDto;
import com.girma.shop.business.dto.RepairRequestResponseDto;
import com.girma.shop.business.dto.RepairStatsDto;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.RepairStatus;
import java.util.List;

public interface RepairService {
    RepairRequestResponseDto createRequest(CreateRepairRequestDto dto, User user);

    List<RepairRequestResponseDto> getMyRequests(Long userId);

    List<RepairRequestResponseDto> getAllRequests();

    List<RepairRequestResponseDto> getRequestsByStatus(RepairStatus status);

    RepairRequestResponseDto getRequestById(Long id);

    RepairRequestResponseDto updateStatus(Long id, RepairStatus status);

    void deleteRequest(Long id);

    RepairStatsDto getStats();
}

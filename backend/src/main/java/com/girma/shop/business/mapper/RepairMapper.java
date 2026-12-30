package com.girma.shop.business.mapper;

import com.girma.shop.business.dto.RepairRequestResponseDto;
import com.girma.shop.business.entity.RepairRequest;
import com.girma.shop.business.enums.DeviceType;
import com.girma.shop.business.enums.RepairStatus;
import org.springframework.stereotype.Component;

@Component
public class RepairMapper {

    public RepairRequestResponseDto toDto(RepairRequest entity) {
        DeviceType type = entity.getDeviceType() != null
                ? entity.getDeviceType()
                : DeviceType.fromValue(entity.getDevice());
        RepairStatus status = entity.getStatus() != null
                ? entity.getStatus()
                : RepairStatus.PENDING;

        return new RepairRequestResponseDto(
                entity.getId(),
                entity.getName(),
                entity.getPhone(),
                entity.getDevice(),
                type,
                entity.getProblem(),
                status,
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}

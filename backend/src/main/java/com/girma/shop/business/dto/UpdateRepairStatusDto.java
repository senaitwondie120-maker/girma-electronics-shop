package com.girma.shop.business.dto;

import com.girma.shop.business.enums.RepairStatus;
import jakarta.validation.constraints.NotNull;

public class UpdateRepairStatusDto {

    @NotNull(message = "Status is required")
    private RepairStatus status;

    public RepairStatus getStatus() {
        return status;
    }

    public void setStatus(RepairStatus status) {
        this.status = status;
    }
}

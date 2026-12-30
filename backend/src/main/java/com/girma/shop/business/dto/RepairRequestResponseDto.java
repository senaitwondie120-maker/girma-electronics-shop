package com.girma.shop.business.dto;

import com.girma.shop.business.enums.DeviceType;
import com.girma.shop.business.enums.RepairStatus;
import java.time.LocalDateTime;

public class RepairRequestResponseDto {

    private Long id;
    private String name;
    private String phone;
    private String device;
    private DeviceType deviceType;
    private String problem;
    private RepairStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public RepairRequestResponseDto() {
    }

    public RepairRequestResponseDto(
            Long id,
            String name,
            String phone,
            String device,
            DeviceType deviceType,
            String problem,
            RepairStatus status,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.device = device;
        this.deviceType = deviceType;
        this.problem = problem;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getDevice() {
        return device;
    }

    public void setDevice(String device) {
        this.device = device;
    }

    public DeviceType getDeviceType() {
        return deviceType;
    }

    public void setDeviceType(DeviceType deviceType) {
        this.deviceType = deviceType;
    }

    public String getProblem() {
        return problem;
    }

    public void setProblem(String problem) {
        this.problem = problem;
    }

    public RepairStatus getStatus() {
        return status;
    }

    public void setStatus(RepairStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}

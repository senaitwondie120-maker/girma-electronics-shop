package com.girma.shop.business.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class CreateRepairRequestDto {

    @NotBlank(message = "Name is required")
    @Size(max = 80, message = "Name must be at most 80 characters")
    private String name;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^(\\+251|0)[79]\\d{8}$", message = "Enter a valid Ethiopian phone number")
    private String phone;

    @NotBlank(message = "Device is required")
    @Size(max = 50, message = "Device must be at most 50 characters")
    private String device;

    @NotBlank(message = "Problem description is required")
    @Size(max = 500, message = "Problem description must be at most 500 characters")
    private String problem;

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

    public String getProblem() {
        return problem;
    }

    public void setProblem(String problem) {
        this.problem = problem;
    }
}

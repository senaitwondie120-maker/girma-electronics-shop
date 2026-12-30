package com.girma.shop.business.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class RegisterRequestDto {
    @NotBlank(message = "Full name is required")
    @Size(max = 80)
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Enter a valid email address")
    @Size(max = 120)
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^(\\+251|0)[79]\\d{8}$", message = "Enter a valid Ethiopian phone number")
    private String phone;

    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 72, message = "Password must be at least 6 characters")
    private String password;

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}

package com.girma.shop.business.controller;

import com.girma.shop.business.dto.CreateRepairRequestDto;
import com.girma.shop.business.dto.RepairRequestResponseDto;
import com.girma.shop.business.dto.RepairStatsDto;
import com.girma.shop.business.dto.UpdateRepairStatusDto;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.RepairStatus;
import com.girma.shop.business.service.interfaces.RepairService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/requests")
public class RepairController {

    private final RepairService repairService;

    public RepairController(RepairService repairService) {
        this.repairService = repairService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> create(
            @Valid @RequestBody CreateRepairRequestDto dto,
            Authentication auth) {
        User user = (auth != null && auth.getPrincipal() instanceof User u) ? u : null;
        RepairRequestResponseDto created = repairService.createRequest(dto, user);
        return Map.of("id", created.getId(), "status", created.getStatus());
    }

    @GetMapping("/my")
    public List<RepairRequestResponseDto> myRequests(Authentication auth) {
        User user = (User) auth.getPrincipal();
        return repairService.getMyRequests(user.getId());
    }

    @GetMapping
    public List<RepairRequestResponseDto> all(
            @RequestParam(value = "status", required = false) RepairStatus status) {
        return status != null
                ? repairService.getRequestsByStatus(status)
                : repairService.getAllRequests();
    }

    @GetMapping("/stats")
    public RepairStatsDto stats() {
        return repairService.getStats();
    }

    @GetMapping("/{id}")
    public RepairRequestResponseDto byId(@PathVariable Long id) {
        return repairService.getRequestById(id);
    }

    @PatchMapping("/{id}/status")
    public RepairRequestResponseDto updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRepairStatusDto body) {
        return repairService.updateStatus(id, body.getStatus());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        repairService.deleteRequest(id);
    }
}

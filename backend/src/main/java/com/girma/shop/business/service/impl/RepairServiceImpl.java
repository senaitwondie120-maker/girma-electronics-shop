package com.girma.shop.business.service.impl;

import com.girma.shop.business.dto.CreateRepairRequestDto;
import com.girma.shop.business.dto.RepairRequestResponseDto;
import com.girma.shop.business.dto.RepairStatsDto;
import com.girma.shop.business.entity.RepairRequest;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.DeviceType;
import com.girma.shop.business.enums.RepairStatus;
import com.girma.shop.business.exception.ResourceNotFoundException;
import com.girma.shop.business.mapper.RepairMapper;
import com.girma.shop.business.repository.RepairRepository;
import com.girma.shop.business.service.interfaces.RepairService;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RepairServiceImpl implements RepairService {

    private final RepairRepository repairRepository;
    private final RepairMapper repairMapper;

    public RepairServiceImpl(RepairRepository repairRepository, RepairMapper repairMapper) {
        this.repairRepository = repairRepository;
        this.repairMapper = repairMapper;
    }

    @Override
    @Transactional
    public RepairRequestResponseDto createRequest(CreateRepairRequestDto dto, User user) {
        RepairRequest entity = new RepairRequest();
        entity.setUser(user);
        entity.setName(dto.getName().trim());
        entity.setPhone(dto.getPhone().trim());
        entity.setDevice(dto.getDevice().trim());
        entity.setDeviceType(DeviceType.fromValue(dto.getDevice()));
        entity.setProblem(dto.getProblem().trim());
        entity.setStatus(RepairStatus.PENDING);

        return repairMapper.toDto(repairRepository.save(entity));
    }

    @Override
    @Transactional(readOnly = true)
    public List<RepairRequestResponseDto> getMyRequests(Long userId) {
        return repairRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(repairMapper::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<RepairRequestResponseDto> getAllRequests() {
        return repairRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(repairMapper::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<RepairRequestResponseDto> getRequestsByStatus(RepairStatus status) {
        return repairRepository.findByStatusOrderByCreatedAtDesc(status).stream()
                .map(repairMapper::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public RepairRequestResponseDto getRequestById(Long id) {
        return repairMapper.toDto(findOrThrow(id));
    }

    @Override
    @Transactional
    public RepairRequestResponseDto updateStatus(Long id, RepairStatus status) {
        RepairRequest entity = findOrThrow(id);
        entity.setStatus(status);
        return repairMapper.toDto(repairRepository.save(entity));
    }

    @Override
    @Transactional
    public void deleteRequest(Long id) {
        RepairRequest entity = findOrThrow(id);
        repairRepository.delete(entity);
    }

    @Override
    @Transactional(readOnly = true)
    public RepairStatsDto getStats() {
        long pending = repairRepository.countByStatus(RepairStatus.PENDING);
        long diagnosing = repairRepository.countByStatus(RepairStatus.DIAGNOSING);
        long inProgress = repairRepository.countByStatus(RepairStatus.IN_PROGRESS);
        long ready = repairRepository.countByStatus(RepairStatus.READY);
        long completed = repairRepository.countByStatus(RepairStatus.COMPLETED);
        long cancelled = repairRepository.countByStatus(RepairStatus.CANCELLED);
        long total = repairRepository.count();

        return new RepairStatsDto(total, pending, diagnosing, inProgress, ready, completed, cancelled);
    }

    private RepairRequest findOrThrow(Long id) {
        return repairRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Repair request not found: " + id));
    }
}

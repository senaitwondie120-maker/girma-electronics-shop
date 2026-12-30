package com.girma.shop.business.repository;

import com.girma.shop.business.entity.RepairRequest;
import com.girma.shop.business.enums.RepairStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepairRepository extends JpaRepository<RepairRequest, Long> {
    List<RepairRequest> findAllByOrderByCreatedAtDesc();

    List<RepairRequest> findByStatusOrderByCreatedAtDesc(RepairStatus status);

    List<RepairRequest> findByUserIdOrderByCreatedAtDesc(Long userId);

    long countByStatus(RepairStatus status);
}

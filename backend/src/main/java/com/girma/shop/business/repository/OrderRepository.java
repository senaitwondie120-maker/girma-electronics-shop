package com.girma.shop.business.repository;

import com.girma.shop.business.entity.CustomerOrder;
import com.girma.shop.business.enums.OrderStatus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<CustomerOrder, Long> {
    @EntityGraph(attributePaths = "items")
    List<CustomerOrder> findAllByOrderByCreatedAtDesc();

    @EntityGraph(attributePaths = "items")
    List<CustomerOrder> findByStatusOrderByCreatedAtDesc(OrderStatus status);

    @EntityGraph(attributePaths = "items")
    Optional<CustomerOrder> findByOrderCode(String orderCode);

    @EntityGraph(attributePaths = "items")
    Optional<CustomerOrder> findWithItemsById(Long id);

    @EntityGraph(attributePaths = "items")
    List<CustomerOrder> findByUserIdOrderByCreatedAtDesc(Long userId);
}

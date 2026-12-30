package com.girma.shop.business.service.interfaces;

import com.girma.shop.business.dto.CreateOrderDto;
import com.girma.shop.business.dto.OrderResponseDto;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.OrderStatus;
import java.util.List;

public interface OrderService {
    OrderResponseDto createOrder(CreateOrderDto dto, User customer);

    OrderResponseDto trackByOrderCode(String orderCode);

    List<OrderResponseDto> getMyOrders(Long userId);

    List<OrderResponseDto> getAllOrders();

    List<OrderResponseDto> getOrdersByStatus(OrderStatus status);

    OrderResponseDto getOrderById(Long id);

    OrderResponseDto updateOrderStatus(Long id, OrderStatus status);
}

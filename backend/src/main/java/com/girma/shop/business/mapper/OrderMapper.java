package com.girma.shop.business.mapper;

import com.girma.shop.business.dto.OrderItemResponseDto;
import com.girma.shop.business.dto.OrderResponseDto;
import com.girma.shop.business.entity.CustomerOrder;
import com.girma.shop.business.entity.OrderItem;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class OrderMapper {

    public OrderResponseDto toDto(CustomerOrder order) {
        List<OrderItemResponseDto> itemDtos = order.getItems().stream()
                .map(this::toItemDto)
                .toList();

        return new OrderResponseDto(
                order.getId(),
                order.getOrderCode(),
                order.getCustomerName(),
                order.getCustomerPhone(),
                order.getNotes(),
                order.getStatus(),
                order.getTotalAmount(),
                itemDtos,
                order.getCreatedAt(),
                order.getUpdatedAt()
        );
    }

    private OrderItemResponseDto toItemDto(OrderItem item) {
        return new OrderItemResponseDto(
                item.getProduct() != null ? item.getProduct().getId() : null,
                item.getProductName(),
                item.getUnitPrice(),
                item.getQuantity(),
                item.getLineTotal()
        );
    }
}

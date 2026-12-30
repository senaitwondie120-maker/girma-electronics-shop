package com.girma.shop.business.controller;

import com.girma.shop.business.dto.CreateOrderDto;
import com.girma.shop.business.dto.OrderResponseDto;
import com.girma.shop.business.dto.UpdateOrderStatusDto;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.OrderStatus;
import com.girma.shop.business.service.interfaces.OrderService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponseDto create(
            @Valid @RequestBody CreateOrderDto dto,
            Authentication auth) {
        User customer = (User) auth.getPrincipal();
        return orderService.createOrder(dto, customer);
    }

    @GetMapping("/my")
    public List<OrderResponseDto> myOrders(Authentication auth) {
        User user = (User) auth.getPrincipal();
        return orderService.getMyOrders(user.getId());
    }

    @GetMapping("/track/{orderCode}")
    public OrderResponseDto track(@PathVariable String orderCode) {
        return orderService.trackByOrderCode(orderCode);
    }

    @GetMapping
    public List<OrderResponseDto> list(
            @RequestParam(value = "status", required = false) OrderStatus status) {
        return status != null
                ? orderService.getOrdersByStatus(status)
                : orderService.getAllOrders();
    }

    @GetMapping("/{id}")
    public OrderResponseDto byId(@PathVariable Long id) {
        return orderService.getOrderById(id);
    }

    @PatchMapping("/{id}/status")
    public OrderResponseDto updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateOrderStatusDto body) {
        return orderService.updateOrderStatus(id, body.getStatus());
    }
}

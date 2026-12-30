package com.girma.shop.business.service.impl;

import com.girma.shop.business.dto.CreateOrderDto;
import com.girma.shop.business.dto.OrderItemRequestDto;
import com.girma.shop.business.dto.OrderResponseDto;
import com.girma.shop.business.entity.CustomerOrder;
import com.girma.shop.business.entity.OrderItem;
import com.girma.shop.business.entity.Product;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.OrderStatus;
import com.girma.shop.business.exception.InsufficientStockException;
import com.girma.shop.business.exception.ResourceNotFoundException;
import com.girma.shop.business.mapper.OrderMapper;
import com.girma.shop.business.repository.OrderRepository;
import com.girma.shop.business.repository.ProductRepository;
import com.girma.shop.business.service.interfaces.OrderService;
import java.math.BigDecimal;
import java.security.SecureRandom;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderServiceImpl implements OrderService {

    private static final String CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private final SecureRandom random = new SecureRandom();

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final OrderMapper orderMapper;

    public OrderServiceImpl(
            OrderRepository orderRepository,
            ProductRepository productRepository,
            OrderMapper orderMapper) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.orderMapper = orderMapper;
    }

    @Override
    @Transactional
    public OrderResponseDto createOrder(CreateOrderDto dto, User customer) {
        CustomerOrder order = new CustomerOrder();
        order.setOrderCode(generateUniqueOrderCode());
        order.setUser(customer);
        order.setCustomerName(customer != null ? customer.getFullName() : dto.getCustomerName().trim());
        order.setCustomerPhone(dto.getCustomerPhone() != null && !dto.getCustomerPhone().isBlank()
                ? dto.getCustomerPhone().trim()
                : (customer != null ? customer.getPhone() : ""));
        order.setNotes(dto.getNotes() != null ? dto.getNotes().trim() : null);
        order.setStatus(OrderStatus.PENDING);

        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequestDto itemDto : dto.getItems()) {
            Product product = productRepository.findById(itemDto.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + itemDto.getProductId()));
            if (!product.isActive()) {
                throw new IllegalArgumentException("Product is no longer available: " + product.getName());
            }
            int available = product.getStockQuantity() != null ? product.getStockQuantity() : 0;
            if (available < itemDto.getQuantity()) {
                throw new InsufficientStockException(
                        "Insufficient stock for " + product.getName() + " (available: " + available + ")");
            }

            product.setStockQuantity(available - itemDto.getQuantity());
            productRepository.save(product);

            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(itemDto.getQuantity()));
            OrderItem item = new OrderItem();
            item.setProduct(product);
            item.setProductName(product.getName());
            item.setUnitPrice(product.getPrice());
            item.setQuantity(itemDto.getQuantity());
            item.setLineTotal(lineTotal);

            order.addItem(item);
            total = total.add(lineTotal);
        }

        order.setTotalAmount(total);
        return orderMapper.toDto(orderRepository.save(order));
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponseDto trackByOrderCode(String orderCode) {
        CustomerOrder order = orderRepository.findByOrderCode(orderCode.trim().toUpperCase())
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderCode));
        return orderMapper.toDto(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDto> getMyOrders(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(orderMapper::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDto> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(orderMapper::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDto> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByStatusOrderByCreatedAtDesc(status).stream()
                .map(orderMapper::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponseDto getOrderById(Long id) {
        CustomerOrder order = orderRepository.findWithItemsById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + id));
        return orderMapper.toDto(order);
    }

    @Override
    @Transactional
    public OrderResponseDto updateOrderStatus(Long id, OrderStatus status) {
        CustomerOrder order = orderRepository.findWithItemsById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + id));
        OrderStatus previous = order.getStatus();
        if (previous != OrderStatus.CANCELLED && status == OrderStatus.CANCELLED) {
            restoreStock(order);
        }
        order.setStatus(status);
        return orderMapper.toDto(orderRepository.save(order));
    }

    private void restoreStock(CustomerOrder order) {
        for (OrderItem item : order.getItems()) {
            Product product = item.getProduct();
            if (product != null) {
                int current = product.getStockQuantity() != null ? product.getStockQuantity() : 0;
                product.setStockQuantity(current + item.getQuantity());
                productRepository.save(product);
            }
        }
    }

    private String generateUniqueOrderCode() {
        for (int attempt = 0; attempt < 10; attempt++) {
            StringBuilder sb = new StringBuilder("GE-");
            for (int i = 0; i < 6; i++) {
                sb.append(CODE_CHARS.charAt(random.nextInt(CODE_CHARS.length())));
            }
            String candidate = sb.toString();
            if (orderRepository.findByOrderCode(candidate).isEmpty()) {
                return candidate;
            }
        }
        return "GE-" + System.currentTimeMillis();
    }
}

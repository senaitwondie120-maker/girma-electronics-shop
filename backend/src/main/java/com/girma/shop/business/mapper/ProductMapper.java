package com.girma.shop.business.mapper;

import com.girma.shop.business.dto.ProductResponseDto;
import com.girma.shop.business.entity.Product;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public ProductResponseDto toDto(Product product) {
        int stock = product.getStockQuantity() != null ? product.getStockQuantity() : 0;
        return new ProductResponseDto(
                product.getId(),
                product.getName(),
                product.getCategory(),
                product.getCategory() != null ? product.getCategory().getLabel() : "",
                product.getDescription(),
                product.getPrice(),
                stock,
                stock > 0,
                product.getImageUrl(),
                product.isActive(),
                product.getCreatedAt(),
                product.getUpdatedAt()
        );
    }
}

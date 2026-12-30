package com.girma.shop.business.service.interfaces;

import com.girma.shop.business.dto.ProductRequestDto;
import com.girma.shop.business.dto.ProductResponseDto;
import com.girma.shop.business.enums.ProductCategory;
import java.util.List;

public interface ProductService {
    List<ProductResponseDto> listActiveProducts(ProductCategory category, String search);

    List<ProductResponseDto> listLowStockProducts(int threshold);

    ProductResponseDto getProductById(Long id);

    ProductResponseDto createProduct(ProductRequestDto dto);

    ProductResponseDto updateProduct(Long id, ProductRequestDto dto);

    ProductResponseDto updateStock(Long id, int stockQuantity);

    void deactivateProduct(Long id);
}

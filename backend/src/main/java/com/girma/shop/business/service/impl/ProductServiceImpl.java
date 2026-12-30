package com.girma.shop.business.service.impl;

import com.girma.shop.business.dto.ProductRequestDto;
import com.girma.shop.business.dto.ProductResponseDto;
import com.girma.shop.business.entity.Product;
import com.girma.shop.business.enums.ProductCategory;
import com.girma.shop.business.exception.ResourceNotFoundException;
import com.girma.shop.business.mapper.ProductMapper;
import com.girma.shop.business.repository.ProductRepository;
import com.girma.shop.business.service.interfaces.ProductService;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    public ProductServiceImpl(ProductRepository productRepository, ProductMapper productMapper) {
        this.productRepository = productRepository;
        this.productMapper = productMapper;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDto> listActiveProducts(ProductCategory category, String search) {
        List<Product> products;
        if (search != null && !search.isBlank()) {
            products = productRepository
                    .findByActiveTrueAndNameContainingIgnoreCaseOrderByNameAsc(search.trim());
        } else if (category != null) {
            products = productRepository
                    .findByActiveTrueAndCategoryOrderByNameAsc(category);
        } else {
            products = productRepository.findByActiveTrueOrderByNameAsc();
        }
        return products.stream().map(productMapper::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDto> listLowStockProducts(int threshold) {
        int safeThreshold = Math.max(0, threshold);
        return productRepository
                .findByActiveTrueAndStockQuantityLessThanEqualOrderByStockQuantityAsc(safeThreshold)
                .stream()
                .map(productMapper::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public ProductResponseDto getProductById(Long id) {
        return productMapper.toDto(findOrThrow(id));
    }

    @Override
    @Transactional
    public ProductResponseDto createProduct(ProductRequestDto dto) {
        Product product = new Product();
        applyFields(product, dto);
        product.setActive(true);
        return productMapper.toDto(productRepository.save(product));
    }

    @Override
    @Transactional
    public ProductResponseDto updateProduct(Long id, ProductRequestDto dto) {
        Product product = findOrThrow(id);
        applyFields(product, dto);
        return productMapper.toDto(productRepository.save(product));
    }

    @Override
    @Transactional
    public ProductResponseDto updateStock(Long id, int stockQuantity) {
        if (stockQuantity < 0) {
            throw new IllegalArgumentException("Stock quantity cannot be negative");
        }
        Product product = findOrThrow(id);
        product.setStockQuantity(stockQuantity);
        return productMapper.toDto(productRepository.save(product));
    }

    @Override
    @Transactional
    public void deactivateProduct(Long id) {
        Product product = findOrThrow(id);
        product.setActive(false);
        productRepository.save(product);
    }

    private void applyFields(Product product, ProductRequestDto dto) {
        product.setName(dto.getName().trim());
        product.setCategory(dto.getCategory());
        product.setDescription(dto.getDescription() != null ? dto.getDescription().trim() : null);
        product.setPrice(dto.getPrice());
        product.setStockQuantity(dto.getStockQuantity());
        product.setImageUrl(dto.getImageUrl() != null ? dto.getImageUrl().trim() : null);
    }

    private Product findOrThrow(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }
}

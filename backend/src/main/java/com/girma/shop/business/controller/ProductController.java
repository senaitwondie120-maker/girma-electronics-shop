package com.girma.shop.business.controller;

import com.girma.shop.business.dto.ProductRequestDto;
import com.girma.shop.business.dto.ProductResponseDto;
import com.girma.shop.business.dto.UpdateStockDto;
import com.girma.shop.business.enums.ProductCategory;
import com.girma.shop.business.service.interfaces.ProductService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<ProductResponseDto> list(
            @RequestParam(value = "category", required = false) ProductCategory category,
            @RequestParam(value = "search", required = false) String search) {
        return productService.listActiveProducts(category, search);
    }

    @GetMapping("/{id}")
    public ProductResponseDto byId(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    @GetMapping("/low-stock")
    public List<ProductResponseDto> lowStock(
            @RequestParam(value = "threshold", defaultValue = "5") int threshold) {
        return productService.listLowStockProducts(threshold);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductResponseDto create(@Valid @RequestBody ProductRequestDto dto) {
        return productService.createProduct(dto);
    }

    @PutMapping("/{id}")
    public ProductResponseDto update(
            @PathVariable Long id,
            @Valid @RequestBody ProductRequestDto dto) {
        return productService.updateProduct(id, dto);
    }

    @PatchMapping("/{id}/stock")
    public ProductResponseDto updateStock(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStockDto body) {
        return productService.updateStock(id, body.getStockQuantity());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deactivate(@PathVariable Long id) {
        productService.deactivateProduct(id);
    }
}

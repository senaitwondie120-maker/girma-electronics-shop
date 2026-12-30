package com.girma.shop.business.repository;

import com.girma.shop.business.entity.Product;
import com.girma.shop.business.enums.ProductCategory;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByActiveTrueOrderByNameAsc();

    List<Product> findByActiveTrueAndCategoryOrderByNameAsc(ProductCategory category);

    List<Product> findByActiveTrueAndNameContainingIgnoreCaseOrderByNameAsc(String keyword);

    List<Product> findByActiveTrueAndStockQuantityLessThanEqualOrderByStockQuantityAsc(Integer threshold);
}

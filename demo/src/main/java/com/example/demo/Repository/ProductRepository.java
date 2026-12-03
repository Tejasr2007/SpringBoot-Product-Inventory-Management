package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.ProductEntity;

public interface ProductRepository extends JpaRepository<ProductEntity, Integer> {

    // Search by category
    List<ProductEntity> findByCategory(String category);

    // Search by brand
    List<ProductEntity> findByBrand(String brand);

    // Find products below specified quantity
    List<ProductEntity> findByQuantityLessThan(int quantity);

    // Find available products
    List<ProductEntity> findByAvailabilityTrue();

}
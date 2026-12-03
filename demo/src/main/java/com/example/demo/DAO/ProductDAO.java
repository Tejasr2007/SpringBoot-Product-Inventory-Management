package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Repository.ProductRepository;
import com.example.demo.model.ProductEntity;

@Component
public class ProductDAO {

    private final ProductRepository repository;

    public ProductDAO(ProductRepository repository) {
        this.repository = repository;
    }

    // Insert a new product
    public ProductEntity saveProduct(ProductEntity product) {
        return repository.save(product);
    }

    // Get all products
    public List<ProductEntity> getAllProducts() {
        return repository.findAll();
    }

    // Get product by ID
    public ProductEntity getProductById(int id) {
        return repository.findById(id).orElseThrow();
    }

    // Delete product by ID
    public void deleteProduct(int id) {
        repository.deleteById(id);
    }

    // Update product
    public ProductEntity updateProduct(int id, ProductEntity product) {

        ProductEntity oldData = repository.findById(id).orElseThrow();

        oldData.setProductName(product.getProductName());
        oldData.setCategory(product.getCategory());
        oldData.setBrand(product.getBrand());
        oldData.setPrice(product.getPrice());
        oldData.setQuantity(product.getQuantity());
        oldData.setSupplierName(product.getSupplierName());
        oldData.setAvailability(product.isAvailability());

        return repository.save(oldData);
    }

    // Search by category
    public List<ProductEntity> getByCategory(String category) {
        return repository.findByCategory(category);
    }

    // Search by brand
    public List<ProductEntity> getByBrand(String brand) {
        return repository.findByBrand(brand);
    }

    // Find low stock products
    public List<ProductEntity> getLowStock(int quantity) {
        return repository.findByQuantityLessThan(quantity);
    }

    // Get available products
    public List<ProductEntity> getAvailableProducts() {
        return repository.findByAvailabilityTrue();
    }

}
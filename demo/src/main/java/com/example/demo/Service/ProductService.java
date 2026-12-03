package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.ProductDAO;
import com.example.demo.model.ProductEntity;

@Service
public class ProductService {

    private final ProductDAO dao;

    public ProductService(ProductDAO dao) {
        this.dao = dao;
    }

    // Add product
    public ProductEntity addProduct(ProductEntity product) {

        if (product.getPrice() <= 0) {
            throw new IllegalArgumentException("Price must be greater than zero");
        }

        if (product.getQuantity() < 0) {
            throw new IllegalArgumentException("Quantity cannot be negative");
        }

        // Update availability based on stock
        product.setAvailability(product.getQuantity() > 0);

        return dao.saveProduct(product);
    }

    // Get all products
    public List<ProductEntity> getAllProducts() {
        return dao.getAllProducts();
    }

    // Get product by ID
    public ProductEntity getProductById(int id) {
        return dao.getProductById(id);
    }

    // Delete product
    public void deleteProduct(int id) {
        dao.deleteProduct(id);
    }

    // Update product
    public ProductEntity updateProduct(int id, ProductEntity product) {

        if (product.getPrice() <= 0) {
            throw new IllegalArgumentException("Price must be greater than zero");
        }

        if (product.getQuantity() < 0) {
            throw new IllegalArgumentException("Quantity cannot be negative");
        }

        // Update availability based on stock
        product.setAvailability(product.getQuantity() > 0);

        return dao.updateProduct(id, product);
    }

    // Search by category
    public List<ProductEntity> getByCategory(String category) {
        return dao.getByCategory(category);
    }

    // Search by brand
    public List<ProductEntity> getByBrand(String brand) {
        return dao.getByBrand(brand);
    }

    // Low stock products
    public List<ProductEntity> getLowStock(int quantity) {
        return dao.getLowStock(quantity);
    }

    // Available products
    public List<ProductEntity> getAvailableProducts() {
        return dao.getAvailableProducts();
    }

}
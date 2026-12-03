package com.example.demo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Service.ProductService;
import com.example.demo.model.ProductEntity;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    public final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // Add product
    @PostMapping
    public ProductEntity addProduct(@RequestBody ProductEntity product) {
        return service.addProduct(product);
    }

    // Get all products
    @GetMapping
    public List<ProductEntity> getAllProducts() {
        return service.getAllProducts();
    }

    // Get product by ID
    @GetMapping("/{id}")
    public ProductEntity getProductById(@PathVariable int id) {
        return service.getProductById(id);
    }

    // Update product
    @PutMapping("/{id}")
    public ProductEntity updateProduct(
            @PathVariable int id,
            @RequestBody ProductEntity product) {

        return service.updateProduct(id, product);
    }

    // Delete product
    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable int id) {
        try {
            service.deleteProduct(id);
            return "Product Deleted Successfully";
        } catch (Exception e) {
            return "Error";
        }
    }

    // Search by category
    @GetMapping("/category/{category}")
    public List<ProductEntity> getByCategory(@PathVariable String category) {
        return service.getByCategory(category);
    }

    // Search by brand
    @GetMapping("/brand/{brand}")
    public List<ProductEntity> getByBrand(@PathVariable String brand) {
        return service.getByBrand(brand);
    }

    // Low stock products
    @GetMapping("/low-stock/{quantity}")
    public List<ProductEntity> getLowStock(@PathVariable int quantity) {
        return service.getLowStock(quantity);
    }

    // Available products
    @GetMapping("/available")
    public List<ProductEntity> getAvailableProducts() {
        return service.getAvailableProducts();
    }

}
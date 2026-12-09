package com.inventory.service;

import com.inventory.entity.Product;
import com.inventory.entity.Sale;
import com.inventory.repository.ProductRepository;
import com.inventory.repository.SaleRepository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SaleService {

    private final ProductRepository productRepository;
    private final SaleRepository saleRepository;

    public SaleService(ProductRepository productRepository, SaleRepository saleRepository) {
        this.productRepository = productRepository;
        this.saleRepository = saleRepository;
    }

    // One transaction: stock update and sale insert succeed or fail together.
    @Transactional
    public Sale completeSale(Long productId, Integer quantity) {
        if (productId == null) {
            throw new IllegalArgumentException("Please select a product.");
        }
        if (quantity == null || quantity <= 0) {
            throw new IllegalArgumentException("Selling quantity must be greater than 0.");
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found."));

        if (quantity > product.getQuantity()) {
            throw new IllegalArgumentException(
                    "Not enough stock. Available quantity is " + product.getQuantity() + ".");
        }

        int newStock = product.getQuantity() - quantity;
        product.setQuantity(newStock);
        productRepository.save(product);

        Sale sale = new Sale();
        sale.setProduct(product);
        sale.setQuantity(quantity);
        sale.setTotalAmount(product.getPrice().multiply(BigDecimal.valueOf(quantity)));
        sale.setSaleDate(LocalDateTime.now());
        return saleRepository.save(sale);
    }
}

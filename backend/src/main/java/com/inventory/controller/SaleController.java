package com.inventory.controller;

import com.inventory.entity.Sale;
import com.inventory.service.SaleService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sales")
public class SaleController {

    private final SaleService saleService;

    public SaleController(SaleService saleService) {
        this.saleService = saleService;
    }

    @PostMapping
    public Sale completeSale(@RequestBody SaleRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Sale details are required.");
        }
        return saleService.completeSale(request.getProductId(), request.getQuantity());
    }
}

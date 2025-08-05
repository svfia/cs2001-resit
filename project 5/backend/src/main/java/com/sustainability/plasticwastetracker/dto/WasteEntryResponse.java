package com.sustainability.plasticwastetracker.dto;

import java.time.LocalDateTime;

public class WasteEntryResponse {
    private Long id;
    private String category;
    private Double quantityGrams;
    private LocalDateTime timestamp;

    public WasteEntryResponse() {}

    public WasteEntryResponse(Long id, String category, Double quantityGrams, LocalDateTime timestamp) {
        this.id = id;
        this.category = category;
        this.quantityGrams = quantityGrams;
        this.timestamp = timestamp;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getQuantityGrams() {
        return quantityGrams;
    }

    public void setQuantityGrams(Double quantityGrams) {
        this.quantityGrams = quantityGrams;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
} 
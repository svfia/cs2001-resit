package com.sustainability.plasticwastetracker.dto;

import java.util.Map;

public class WeeklySummaryResponse {
    private Double totalGrams;
    private Map<String, Double> categoryBreakdown;
    private String trend;
    private String tip;

    // Constructors
    public WeeklySummaryResponse() {}

    public WeeklySummaryResponse(Double totalGrams, Map<String, Double> categoryBreakdown, String trend, String tip) {
        this.totalGrams = totalGrams;
        this.categoryBreakdown = categoryBreakdown;
        this.trend = trend;
        this.tip = tip;
    }

    // Getters and Setters
    public Double getTotalGrams() {
        return totalGrams;
    }

    public void setTotalGrams(Double totalGrams) {
        this.totalGrams = totalGrams;
    }

    public Map<String, Double> getCategoryBreakdown() {
        return categoryBreakdown;
    }

    public void setCategoryBreakdown(Map<String, Double> categoryBreakdown) {
        this.categoryBreakdown = categoryBreakdown;
    }

    public String getTrend() {
        return trend;
    }

    public void setTrend(String trend) {
        this.trend = trend;
    }

    public String getTip() {
        return tip;
    }

    public void setTip(String tip) {
        this.tip = tip;
    }
}
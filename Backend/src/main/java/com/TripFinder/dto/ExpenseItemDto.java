package com.TripFinder.dto;

import lombok.Data;

@Data
public class ExpenseItemDto {
    private String title;
    private String category;
    private double amount;
}

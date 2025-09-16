package com.TripFinder.dto;

import lombok.Data;
import java.util.List;

@Data
public class ExpenseDto {
    private int userId;
    private String budgetId; // <-- new field to group expenses under same budget
    private List<ExpenseItemDto> expenses; // array of expenses
    private double mainBudget; // total budget
    private double totalSpent; // total spent so far
    private double savings; // remaining budget
    private String city;
}

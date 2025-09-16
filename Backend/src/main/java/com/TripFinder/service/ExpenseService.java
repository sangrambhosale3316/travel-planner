package com.TripFinder.service;

import com.TripFinder.dto.ExpenseDto;
import com.TripFinder.entity.Expense;

import java.util.List;

public interface ExpenseService {

    // Save multiple expenses from ExpenseDto payload
    List<Expense> saveExpenses(ExpenseDto expenseDto);

    // Fetch all expenses
    List<Expense> getAllExpenses();

    // Fetch all budgets for a specific user
    List<Expense> getBudgetsByUserId(int userId);

    List<Expense> getExpensesByBudgetId(String budgetId);

    // Delete all expenses for a user
    void deleteByUserId(int userId);

    // Delete all expenses for a specific budget
    void deleteByBudgetId(String budgetId);

    // Update all expenses for a specific budget
    List<Expense> updateExpenses(ExpenseDto expenseDto);
}

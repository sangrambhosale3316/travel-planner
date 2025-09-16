package com.TripFinder.serviceImpl;

import com.TripFinder.dto.ExpenseDto;
import com.TripFinder.dto.ExpenseItemDto;
import com.TripFinder.entity.Expense;
import com.TripFinder.repository.ExpenseRepo;
import com.TripFinder.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ExpenseServiceImpl implements ExpenseService {

    @Autowired
    private ExpenseRepo expenseRepo;

    // Save multiple expenses from ExpenseDto payload
    @Override
    public List<Expense> saveExpenses(ExpenseDto expenseDto) {
        List<Expense> savedExpenses = new ArrayList<>();

        for (ExpenseItemDto item : expenseDto.getExpenses()) {
            Expense expense = new Expense();
            expense.setUserId(expenseDto.getUserId());
            expense.setBudgetId(expenseDto.getBudgetId());
            expense.setTitle(item.getTitle());
            expense.setCategory(item.getCategory());
            expense.setAmount(item.getAmount());
            expense.setMainBudget(expenseDto.getMainBudget());
            expense.setTotalSpent(expenseDto.getTotalSpent());
            expense.setSavings(expenseDto.getSavings());
            expense.setCity(expenseDto.getCity());

            savedExpenses.add(expenseRepo.save(expense));
        }

        return savedExpenses;
    }

    @Override
    public List<Expense> getAllExpenses() {
        return expenseRepo.findAll();
    }

    // Fetch all budgets for a specific user
    @Override
    public List<Expense> getBudgetsByUserId(int userId) {
        return expenseRepo.findByUserId(userId);
    }

    @Override
    public List<Expense> getExpensesByBudgetId(String budgetId) {
        return expenseRepo.findByBudgetId(budgetId);
    }

    // Delete all expenses for a specific user
    @Override
    public void deleteByUserId(int userId) {
        List<Expense> userExpenses = getBudgetsByUserId(userId);
        expenseRepo.deleteAll(userExpenses);
    }

    // Delete all expenses for a specific budget
    @Override
    public void deleteByBudgetId(String budgetId) {
        List<Expense> budgetExpenses = expenseRepo.findByBudgetId(budgetId);
        expenseRepo.deleteAll(budgetExpenses);
    }

    // Update all expenses for a specific budget
    @Override
    public List<Expense> updateExpenses(ExpenseDto expenseDto) {
        // 1️⃣ Delete existing expenses by budgetId
        deleteByBudgetId(expenseDto.getBudgetId());

        // 2️⃣ Save new expenses (reuse save logic)
        return saveExpenses(expenseDto);
    }
}

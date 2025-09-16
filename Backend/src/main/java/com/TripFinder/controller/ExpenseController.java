package com.TripFinder.controller;

import com.TripFinder.dto.ExpenseDto;
import com.TripFinder.entity.Expense;
import com.TripFinder.response.ExpenseResponse;
import com.TripFinder.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@CrossOrigin
@RequestMapping("/expenses")
public class ExpenseController {

    @Autowired
    private ExpenseService expenseService;

    // POST: Save multiple expenses with budget info
    @PostMapping("/")
    public ResponseEntity<List<Expense>> addExpenses(@RequestBody ExpenseDto expenseDto) {
        // Generate budgetId if not provided
        if (expenseDto.getBudgetId() == null || expenseDto.getBudgetId().isEmpty()) {
            expenseDto.setBudgetId(UUID.randomUUID().toString());
        }

        List<Expense> savedExpenses = expenseService.saveExpenses(expenseDto);
        return new ResponseEntity<>(savedExpenses, HttpStatus.CREATED);
    }

    // GET: Fetch all expenses (with optional skip & limit for pagination)
    @GetMapping("/")
    public ResponseEntity<ExpenseResponse<Expense>> getAllExpenses(
            @RequestParam(defaultValue = "0") int skip,
            @RequestParam(defaultValue = "30") int limit) {

        List<Expense> allExpenses = expenseService.getAllExpenses();

        int fromIndex = Math.min(skip, allExpenses.size());
        int toIndex = Math.min(limit + skip, allExpenses.size());
        List<Expense> paginatedExpenses = allExpenses.subList(fromIndex, toIndex);

        ExpenseResponse<Expense> response = new ExpenseResponse<>();
        response.setAllExpenses(paginatedExpenses);
        response.setSkip(skip);
        response.setLimit(limit);
        response.setTotal(allExpenses.size());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // GET: Fetch all budgets for a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Expense>> getBudgetsByUser(@PathVariable int userId) {
        List<Expense> userBudgets = expenseService.getBudgetsByUserId(userId);
        return new ResponseEntity<>(userBudgets, HttpStatus.OK);
    }

    // GET: Fetch all expenses by budgetId
    @GetMapping("/budget/{budgetId}")
    public ResponseEntity<List<Expense>> getExpensesByBudgetId(@PathVariable String budgetId) {
        List<Expense> expenses = expenseService.getExpensesByBudgetId(budgetId);
        return new ResponseEntity<>(expenses, HttpStatus.OK);
    }

    // PUT: Update all expenses for a specific budget
    @PutMapping("/{budgetId}")
    public ResponseEntity<List<Expense>> updateExpenses(
            @PathVariable String budgetId,
            @RequestBody ExpenseDto expenseDto) {

        // Ensure the budgetId in the URL matches the payload
        expenseDto.setBudgetId(budgetId);

        List<Expense> updatedExpenses = expenseService.updateExpenses(expenseDto);
        return new ResponseEntity<>(updatedExpenses, HttpStatus.OK);
    }

    // DELETE: Delete all expenses for a specific user
    @DeleteMapping("/user/{userId}")
    public ResponseEntity<Void> deleteExpensesByUser(@PathVariable int userId) {
        expenseService.deleteByUserId(userId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // DELETE: Delete all expenses for a specific budget
    @DeleteMapping("/budget/{budgetId}")
    public ResponseEntity<Void> deleteExpensesByBudget(@PathVariable String budgetId) {
        expenseService.deleteByBudgetId(budgetId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}

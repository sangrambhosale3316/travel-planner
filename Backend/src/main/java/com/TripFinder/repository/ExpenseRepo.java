package com.TripFinder.repository;

import com.TripFinder.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpenseRepo extends JpaRepository<Expense, Integer> {

    List<Expense> findByUserId(int userId);          // fetch all expenses by user
    List<Expense> findByBudgetId(String budgetId);  // fetch all expenses by budget
}

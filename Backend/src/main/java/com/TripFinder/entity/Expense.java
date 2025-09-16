package com.TripFinder.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Entity
@Table(name = "expenses")
@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Expense {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int userId; // store the user's ID from frontend

    private String budgetId; // <-- new field to group expenses under same budget

    private String title;

    private String category;

    private double amount;

    private double mainBudget; // Total budget set by the user

    private double totalSpent; // Total spent so far

    private double savings;

    private String createdDate; // automatically captured date

    private String city;

    @PrePersist
    public void onCreate() {
        // Capture the current date in "14 Sep 2025" format
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd MMM yyyy");
        this.createdDate = LocalDate.now().format(formatter);
    }
}

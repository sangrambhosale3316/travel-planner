package com.TripFinder.response;

import lombok.Data;
import java.util.List;

@Data
public class ExpenseResponse<T> {
    private List<T> allExpenses;  // list of expenses
    private int skip;             // skip for pagination
    private int limit;            // limit for pagination
    private int total;            // total number of expenses
}

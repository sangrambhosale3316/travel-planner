package com.TripFinder.response;

import lombok.Data;
import java.util.List;

@Data
public class UserResponse<T> {
    private List<T> allUsers;
    private int skip;
    private int limit;
    private int total;
}



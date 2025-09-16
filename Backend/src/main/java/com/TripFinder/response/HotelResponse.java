package com.TripFinder.response;

import lombok.Data;
import java.util.List;

@Data
public class HotelResponse<T> {
    private List<T> allHotels;
    private int skip;
    private int limit;
    private int total;
}

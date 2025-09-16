package com.TripFinder.response;

import lombok.Data;
import java.util.List;

@Data
public class HotelBookingResponse<T> {
    private List<T> allBookings;
    private int skip;
    private int limit;
    private int total;
}

package com.TripFinder.response;

import lombok.Data;
import java.util.List;

@Data
public class FlightResponse<T> {
    private List<T> allFlights;
    private int skip;
    private int limit;
    private int total;
}

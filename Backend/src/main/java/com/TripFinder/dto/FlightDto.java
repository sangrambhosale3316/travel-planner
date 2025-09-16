package com.TripFinder.dto;

import lombok.Data;

@Data
public class FlightDto {
    private String flightName;
    private String fromCity;
    private String toCity;
    private String departureTime;
    private String arrivalTime;

    private double economyPrice;
    private double premiumEconomyPrice;
    private double businessPrice;
}

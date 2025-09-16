package com.TripFinder.service;

import com.TripFinder.dto.FlightDto;
import com.TripFinder.entity.Flight;

import java.util.List;
import java.util.Optional;

public interface FlightService {
    List<Flight> getAllFlights();
    Optional<Flight> getFlightById(int id);
    Flight saveFlight(FlightDto flightDto);
    void deleteFlightById(int id);
}

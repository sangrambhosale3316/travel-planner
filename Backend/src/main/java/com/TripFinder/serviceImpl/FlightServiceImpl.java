package com.TripFinder.serviceImpl;

import com.TripFinder.dto.FlightDto;
import com.TripFinder.entity.Flight;
import com.TripFinder.repository.FlightRepo;
import com.TripFinder.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FlightServiceImpl implements FlightService {

    @Autowired
    private FlightRepo flightRepo;

    @Override
    public List<Flight> getAllFlights() {
        return flightRepo.findAll();
    }

    @Override
    public Optional<Flight> getFlightById(int id) {
        return flightRepo.findById(id);
    }

    @Override
    public Flight saveFlight(FlightDto flightDto) {
        Flight flight = new Flight();
        flight.setFlightName(flightDto.getFlightName());
        flight.setFromCity(flightDto.getFromCity());
        flight.setToCity(flightDto.getToCity());
        flight.setDepartureTime(flightDto.getDepartureTime());
        flight.setArrivalTime(flightDto.getArrivalTime());
        flight.setEconomyPrice(flightDto.getEconomyPrice());
        flight.setPremiumEconomyPrice(flightDto.getPremiumEconomyPrice());
        flight.setBusinessPrice(flightDto.getBusinessPrice());

        return flightRepo.save(flight);
    }

    @Override
    public void deleteFlightById(int id) {
        flightRepo.deleteById(id);
    }
}

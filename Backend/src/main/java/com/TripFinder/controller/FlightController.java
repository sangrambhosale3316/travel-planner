package com.TripFinder.controller;

import com.TripFinder.dto.FlightDto;
import com.TripFinder.entity.Flight;
import com.TripFinder.response.FlightResponse;
import com.TripFinder.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("/flights")
public class FlightController {

    @Autowired
    private FlightService flightService;

    @GetMapping("/")
    public ResponseEntity<FlightResponse<Flight>> getAllFlights(
            @RequestParam(defaultValue = "0") int skip,
            @RequestParam(defaultValue = "30") int limit) {

        List<Flight> allFlights = flightService.getAllFlights();

        int fromIndex = Math.min(skip, allFlights.size());
        int toIndex = Math.min(limit + skip, allFlights.size());

        List<Flight> structuredList = allFlights.subList(fromIndex, toIndex);

        FlightResponse<Flight> response = new FlightResponse<>();
        response.setAllFlights(structuredList);
        response.setSkip(skip);
        response.setLimit(limit);
        response.setTotal(allFlights.size());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getFlightById(@PathVariable int id) {
        Optional<Flight> flight = flightService.getFlightById(id);

        if (flight.isEmpty()) {
            return new ResponseEntity<>("Flight not found", HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(flight.get(), HttpStatus.OK);
    }

    @PostMapping("/")
    public ResponseEntity<Flight> addFlight(@RequestBody FlightDto flightDto) {
        Flight savedFlight = flightService.saveFlight(flightDto);
        return new ResponseEntity<>(savedFlight, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateFlight(@RequestBody FlightDto flightDto, @PathVariable int id) {
        Optional<Flight> existingFlightOpt = flightService.getFlightById(id);

        if (existingFlightOpt.isEmpty()) {
            return new ResponseEntity<>("Flight not found", HttpStatus.NOT_FOUND);
        }

        Flight existingFlight = existingFlightOpt.get();
        existingFlight.setFlightName(flightDto.getFlightName());
        existingFlight.setFromCity(flightDto.getFromCity());
        existingFlight.setToCity(flightDto.getToCity());
        existingFlight.setDepartureTime(flightDto.getDepartureTime());
        existingFlight.setArrivalTime(flightDto.getArrivalTime());
        existingFlight.setEconomyPrice(flightDto.getEconomyPrice());
        existingFlight.setPremiumEconomyPrice(flightDto.getPremiumEconomyPrice());
        existingFlight.setBusinessPrice(flightDto.getBusinessPrice());

        Flight updatedFlight = flightService.saveFlight(convertFlightToDto(existingFlight));

        return new ResponseEntity<>(updatedFlight, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteFlight(@PathVariable int id) {
        Optional<Flight> existingFlight = flightService.getFlightById(id);

        if (existingFlight.isEmpty()) {
            return new ResponseEntity<>("Flight not found", HttpStatus.NOT_FOUND);
        }

        flightService.deleteFlightById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // Helper method to convert Flight entity to FlightDto
    private FlightDto convertFlightToDto(Flight flight) {
        FlightDto flightDto = new FlightDto();
        flightDto.setFlightName(flight.getFlightName());
        flightDto.setFromCity(flight.getFromCity());
        flightDto.setToCity(flight.getToCity());
        flightDto.setDepartureTime(flight.getDepartureTime());
        flightDto.setArrivalTime(flight.getArrivalTime());
        flightDto.setEconomyPrice(flight.getEconomyPrice());
        flightDto.setPremiumEconomyPrice(flight.getPremiumEconomyPrice());
        flightDto.setBusinessPrice(flight.getBusinessPrice());
        return flightDto;
    }
}

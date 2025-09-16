package com.TripFinder.controller;

import com.TripFinder.dto.DestinationDto;
import com.TripFinder.entity.Destination;
import com.TripFinder.response.DestinationResponse;
import com.TripFinder.service.DestinationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("/destinations")
public class DestinationController {

    @Autowired
    private DestinationService destinationService;

    @GetMapping("/")
    public ResponseEntity<DestinationResponse<Destination>> getAllDestinations(@RequestParam(defaultValue = "0") int skip,
                                                                    @RequestParam(defaultValue = "30") int limit) {
        List<Destination> allDestinations = destinationService.getAllDestinations();

        int fromIndex = Math.min(skip, allDestinations.size());
        int toIndex = Math.min(limit + skip, allDestinations.size());

        List<Destination> structuredList = allDestinations.subList(fromIndex, toIndex);

        DestinationResponse<Destination> response = new DestinationResponse<>();
        response.setAllDestinations(structuredList);
        response.setSkip(skip);
        response.setLimit(limit);
        response.setTotal(allDestinations.size());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getDestinationById(@PathVariable int id) {
        Optional<Destination> destination = destinationService.getDestinationById(id);

        if (destination.isEmpty()) {
            return new ResponseEntity<>("Destination not found", HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(destination.get(), HttpStatus.OK);
    }

    @PostMapping("/")
    public ResponseEntity<Destination> saveDestination(@RequestBody DestinationDto destinationDto) {
        Destination destination = new Destination();
        destination.setBackImage(destinationDto.getBackImage());
        destination.setLocation(destinationDto.getLocation());
        destination.setCity(destinationDto.getCity());
        destination.setDescription(destinationDto.getDescription());
        destination.setOverviewImage(destinationDto.getOverviewImage());
        destination.setPopularSpots(destinationDto.getPopularSpots());

        return new ResponseEntity<>(destinationService.saveDestination(destination), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateDestination(@RequestBody DestinationDto destinationDto, @PathVariable int id) {
        Optional<Destination> existingDestination = destinationService.getDestinationById(id);

        if (existingDestination.isEmpty()) {
            return new ResponseEntity<>("Destination not found", HttpStatus.NOT_FOUND);
        }

        Destination destination = existingDestination.get();
        destination.setBackImage(destinationDto.getBackImage());
        destination.setLocation(destinationDto.getLocation());
        destination.setCity(destinationDto.getCity());
        destination.setDescription(destinationDto.getDescription());
        destination.setOverviewImage(destinationDto.getOverviewImage());
        destination.setPopularSpots(destinationDto.getPopularSpots());

        return new ResponseEntity<>(destinationService.saveDestination(destination), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDestination(@PathVariable int id) {
        Optional<Destination> existingDestination = destinationService.getDestinationById(id);

        if (existingDestination.isEmpty()) {
            return new ResponseEntity<>("Destination not found", HttpStatus.NOT_FOUND);
        }

        destinationService.deleteDestinationById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}

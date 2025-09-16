package com.TripFinder.controller;

import com.TripFinder.dto.FlightBookingDTO;
import com.TripFinder.entity.FlightBooking;
import com.TripFinder.response.FlightBookingResponse;
import com.TripFinder.service.FlightBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("/flight-bookings")
public class FlightBookingController {

    @Autowired
    private FlightBookingService flightBookingService;

    @GetMapping("/")
    public ResponseEntity<FlightBookingResponse<FlightBooking>> getAllBookings(
            @RequestParam(defaultValue = "0") int skip,
            @RequestParam(defaultValue = "30") int limit) {

        List<FlightBooking> allBookings = flightBookingService.getAllBookings();
        int fromIndex = Math.min(skip, allBookings.size());
        int toIndex = Math.min(limit + skip, allBookings.size());
        List<FlightBooking> structuredList = allBookings.subList(fromIndex, toIndex);

        FlightBookingResponse<FlightBooking> response = new FlightBookingResponse<>();
        response.setAllBookings(structuredList);
        response.setSkip(skip);
        response.setLimit(limit);
        response.setTotal(allBookings.size());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getBookingById(@PathVariable Long id) {
        Optional<FlightBooking> booking = flightBookingService.getBookingById(id);
        if (booking.isEmpty()) {
            return new ResponseEntity<>("Booking not found", HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(booking.get(), HttpStatus.OK);
    }

    @PostMapping("/")
    public ResponseEntity<FlightBooking> createBooking(@RequestBody FlightBookingDTO bookingDTO) {
        FlightBooking booking = flightBookingService.saveBooking(bookingDTO);
        return new ResponseEntity<>(booking, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateBooking(@RequestBody FlightBookingDTO dto, @PathVariable Long id) {
        Optional<FlightBooking> existingBookingOpt = flightBookingService.getBookingById(id);
        if (existingBookingOpt.isEmpty()) {
            return new ResponseEntity<>("Booking not found", HttpStatus.NOT_FOUND);
        }

        FlightBooking booking = existingBookingOpt.get();

        booking.setFlightId(dto.getFlightId());
        booking.setFlightName(dto.getFlightName());
        booking.setFromCity(dto.getFromCity());
        booking.setToCity(dto.getToCity());
        booking.setDepartureTime(dto.getDepartureTime());
        booking.setArrivalTime(dto.getArrivalTime());
        booking.setSelectedClass(dto.getSelectedClass());

        booking.setIdType(dto.getIdType());
        booking.setIdNumber(dto.getIdNumber());

        booking.setAdultsCount(dto.getAdultsCount());
        booking.setAdultsTicketPrice(dto.getAdultsTicketPrice());
        booking.setChildrenCount(dto.getChildrenCount());
        booking.setChildrenTicketPrice(dto.getChildrenTicketPrice());
        booking.setInfantsCount(dto.getInfantsCount());
        booking.setInfantsTicketPrice(dto.getInfantsTicketPrice());

        booking.setTotalAmount(dto.getTotalAmount());

        booking.setUserId(dto.getUserId());

        booking.setCardNumber(dto.getCardNumber());
        booking.setExpiry(dto.getExpiry());
        booking.setCvv(dto.getCvv());
        booking.setCardholderName(dto.getCardholderName());
        booking.setUpiId(dto.getUpiId());

        FlightBooking updatedBooking = flightBookingService.saveBookingEntity(booking);
        return new ResponseEntity<>(updatedBooking, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBooking(@PathVariable Long id) {
        Optional<FlightBooking> existingBooking = flightBookingService.getBookingById(id);
        if (existingBooking.isEmpty()) {
            return new ResponseEntity<>("Booking not found", HttpStatus.NOT_FOUND);
        }
        flightBookingService.deleteBookingById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}

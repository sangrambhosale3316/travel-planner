package com.TripFinder.controller;

import com.TripFinder.dto.HotelBookingDTO;
import com.TripFinder.entity.HotelBooking;
import com.TripFinder.response.HotelBookingResponse;
import com.TripFinder.service.HotelBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("/hotel-bookings")
public class HotelBookingController {

    @Autowired
    private HotelBookingService hotelBookingService;

    @GetMapping("/")
    public ResponseEntity<HotelBookingResponse<HotelBooking>> getAllBookings(
            @RequestParam(defaultValue = "0") int skip,
            @RequestParam(defaultValue = "30") int limit) {

        List<HotelBooking> allBookings = hotelBookingService.getAllBookings();
        int fromIndex = Math.min(skip, allBookings.size());
        int toIndex = Math.min(limit + skip, allBookings.size());
        List<HotelBooking> structuredList = allBookings.subList(fromIndex, toIndex);

        HotelBookingResponse<HotelBooking> response = new HotelBookingResponse<>();
        response.setAllBookings(structuredList);
        response.setSkip(skip);
        response.setLimit(limit);
        response.setTotal(allBookings.size());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getBookingById(@PathVariable Long id) {
        Optional<HotelBooking> booking = hotelBookingService.getBookingById(id);
        if (booking.isEmpty()) {
            return new ResponseEntity<>("Booking not found", HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(booking.get(), HttpStatus.OK);
    }

    @PostMapping("/")
    public ResponseEntity<HotelBooking> createBooking(@RequestBody HotelBookingDTO bookingDTO) {
        HotelBooking booking = hotelBookingService.saveBooking(bookingDTO);
        return new ResponseEntity<>(booking, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateBooking(@RequestBody HotelBookingDTO dto, @PathVariable Long id) {
        Optional<HotelBooking> existingBookingOpt = hotelBookingService.getBookingById(id);
        if (existingBookingOpt.isEmpty()) {
            return new ResponseEntity<>("Booking not found", HttpStatus.NOT_FOUND);
        }

        HotelBooking booking = existingBookingOpt.get();

        booking.setHotelId(dto.getHotelId());
        booking.setHotelName(dto.getHotelName());
        booking.setHotelPhone(dto.getHotelPhone());
        booking.setHotelEmail(dto.getHotelEmail());
        booking.setCity(dto.getCity());

        booking.setCheckInDate(dto.getCheckInDate());
        booking.setCheckOutDate(dto.getCheckOutDate());

        booking.setAdultsCount(dto.getAdultsCount());
        booking.setChildrenCount(dto.getChildrenCount());
        booking.setTotalPeople(dto.getTotalPeople());

        booking.setTotalAmount(dto.getTotalAmount());

        booking.setUserId(dto.getUserId());

        booking.setCardholderName(dto.getCardholderName());
        booking.setCardNumber(dto.getCardNumber());
        booking.setExpiry(dto.getExpiry());
        booking.setCvv(dto.getCvv());
        booking.setUpiId(dto.getUpiId());

        HotelBooking updatedBooking = hotelBookingService.saveBookingEntity(booking);
        return new ResponseEntity<>(updatedBooking, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBooking(@PathVariable Long id) {
        Optional<HotelBooking> existingBooking = hotelBookingService.getBookingById(id);
        if (existingBooking.isEmpty()) {
            return new ResponseEntity<>("Booking not found", HttpStatus.NOT_FOUND);
        }
        hotelBookingService.deleteBookingById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}

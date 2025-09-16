package com.TripFinder.service;

import com.TripFinder.entity.HotelBooking;
import com.TripFinder.dto.HotelBookingDTO;

import java.util.List;
import java.util.Optional;

public interface HotelBookingService {
    List<HotelBooking> getAllBookings();
    Optional<HotelBooking> getBookingById(Long id);
    HotelBooking saveBooking(HotelBookingDTO bookingDTO);
    HotelBooking saveBookingEntity(HotelBooking booking); // For updates
    void deleteBookingById(Long id);
}

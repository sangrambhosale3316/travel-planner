package com.TripFinder.repository;

import com.TripFinder.entity.HotelBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HotelBookingRepo extends JpaRepository<HotelBooking, Long> {
}

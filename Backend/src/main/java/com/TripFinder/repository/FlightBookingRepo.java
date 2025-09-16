package com.TripFinder.repository;

import com.TripFinder.entity.FlightBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FlightBookingRepo extends JpaRepository<FlightBooking, Long> {
}

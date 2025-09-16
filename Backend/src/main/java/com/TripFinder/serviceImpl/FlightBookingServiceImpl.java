package com.TripFinder.serviceImpl;

import com.TripFinder.dto.FlightBookingDTO;
import com.TripFinder.entity.FlightBooking;
import com.TripFinder.repository.FlightBookingRepo;
import com.TripFinder.service.FlightBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FlightBookingServiceImpl implements FlightBookingService {

    @Autowired
    private FlightBookingRepo flightBookingRepo;

    @Override
    public List<FlightBooking> getAllBookings() {
        return flightBookingRepo.findAll();
    }

    @Override
    public Optional<FlightBooking> getBookingById(Long id) {
        return flightBookingRepo.findById(id);
    }

    @Override
    public FlightBooking saveBooking(FlightBookingDTO dto) {
        FlightBooking booking = new FlightBooking();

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

        booking.setUserId(dto.getUserId()); // from frontend localStorage

        booking.setCardNumber(dto.getCardNumber());
        booking.setExpiry(dto.getExpiry());
        booking.setCvv(dto.getCvv());
        booking.setCardholderName(dto.getCardholderName());
        booking.setUpiId(dto.getUpiId());

        return flightBookingRepo.save(booking);
    }

    @Override
    public FlightBooking saveBookingEntity(FlightBooking booking) {
        return flightBookingRepo.save(booking);
    }

    @Override
    public void deleteBookingById(Long id) {
        flightBookingRepo.deleteById(id);
    }
}

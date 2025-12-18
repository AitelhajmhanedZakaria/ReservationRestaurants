package org.example.reservation.service;

import org.example.reservation.client.RestaurantClient;
import org.example.reservation.dto.RestaurantDTO;
import org.example.reservation.model.Reservation;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class ReservationService {

    private final RestaurantClient restaurantClient;
    private final GooglePlacesClient googlePlacesClient;
    private final org.example.reservation.repository.ReservationRepository reservationRepository;

    public ReservationService(RestaurantClient restaurantClient, GooglePlacesClient googlePlacesClient,
            org.example.reservation.repository.ReservationRepository reservationRepository) {
        this.restaurantClient = restaurantClient;
        this.googlePlacesClient = googlePlacesClient;
        this.reservationRepository = reservationRepository;
    }

    public List<RestaurantDTO> getAllRestaurants() {
        return restaurantClient.getAllRestaurants();
    }

    private static final org.slf4j.Logger logger = org.slf4j.LoggerFactory.getLogger(ReservationService.class);

    public Reservation makeReservation(Reservation reservation) {
        logger.info("Attempting to make reservation: {}", reservation);
        try {
            // Verify restaurant exists
            RestaurantDTO restaurant = restaurantClient.getRestaurantById(reservation.getRestaurantId());
            if (restaurant == null) {
                logger.error("Restaurant not found for ID: {}", reservation.getRestaurantId());
                throw new RuntimeException("Restaurant not found");
            }

            if (reservation.getId() == null) {
                reservation.setId(UUID.randomUUID().toString());
            }
            return reservationRepository.save(reservation);
        } catch (Exception e) {
            logger.error("Error creating reservation: ", e);
            throw e;
        }
    }

    public List<Reservation> getReservations() {
        return reservationRepository.findAll();
    }

    public List<Reservation> getReservationsByUsername(String username) {
        return reservationRepository.findByUsername(username);
    }

    public Reservation updateReservation(String id, Reservation reservationDetails) {
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reservation not found with id: " + id));

        reservation.setCustomerName(reservationDetails.getCustomerName());
        reservation.setNumberOfGuests(reservationDetails.getNumberOfGuests());
        reservation.setReservationTime(reservationDetails.getReservationTime());
        // Add other fields updates if necessary

        return reservationRepository.save(reservation);
    }

    public void cancelReservation(String id) {
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reservation not found with id: " + id));
        reservationRepository.delete(reservation);
    }
}

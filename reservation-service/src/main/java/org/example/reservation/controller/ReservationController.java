package org.example.reservation.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.example.reservation.dto.RestaurantDTO;
import org.example.reservation.model.Reservation;
import org.example.reservation.service.ReservationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reservations")
@Tag(name = "Reservation Controller", description = "APIs for managing restaurant reservations")
public class ReservationController {

    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    @Operation(summary = "Get available restaurants", description = "Retrieves a list of all available restaurants from the restaurant service")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved list of restaurants")
    @GetMapping("/restaurants")
    public List<RestaurantDTO> getAvailableRestaurants() {
        return reservationService.getAllRestaurants();
    }

    @Operation(summary = "Create a new reservation", description = "Creates a new restaurant reservation")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Successfully created reservation"),
            @ApiResponse(responseCode = "400", description = "Invalid reservation data"),
            @ApiResponse(responseCode = "404", description = "Restaurant not found")
    })
    @PostMapping
    public Reservation createReservation(@jakarta.validation.Valid @RequestBody Reservation reservation) {
        return reservationService.makeReservation(reservation);
    }

    @Operation(summary = "Get all reservations", description = "Retrieves a list of all reservations")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved list of reservations")
    @GetMapping
    public List<Reservation> getAllReservations() {
        return reservationService.getReservations();
    }

    @Operation(summary = "Get reservations by username", description = "Retrieves a list of reservations for a specific user")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved list of user reservations")
    @GetMapping("/my-reservations")
    public List<Reservation> getUserReservations(@RequestParam String username) {
        return reservationService.getReservationsByUsername(username);
    }

    @Operation(summary = "Update a reservation", description = "Updates an existing reservation")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Successfully updated reservation"),
            @ApiResponse(responseCode = "404", description = "Reservation not found")
    })
    @PutMapping("/{id}")
    public Reservation updateReservation(@PathVariable String id,
            @jakarta.validation.Valid @RequestBody Reservation reservation) {
        return reservationService.updateReservation(id, reservation);
    }

    @Operation(summary = "Cancel a reservation", description = "Cancels a reservation by its ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Successfully cancelled reservation"),
            @ApiResponse(responseCode = "404", description = "Reservation not found")
    })
    @DeleteMapping("/{id}")
    public void cancelReservation(@PathVariable String id) {
        reservationService.cancelReservation(id);
    }
}

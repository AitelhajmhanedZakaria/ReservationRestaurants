package org.example.reservation.client;

import org.example.reservation.dto.RestaurantDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "restaurant-service", path = "/restaurants")
public interface RestaurantClient {

    @GetMapping
    List<RestaurantDTO> getAllRestaurants();

    @GetMapping("/{id}")
    RestaurantDTO getRestaurantById(@PathVariable("id") Long id);
}

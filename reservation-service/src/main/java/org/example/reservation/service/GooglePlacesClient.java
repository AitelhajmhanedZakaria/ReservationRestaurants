package org.example.reservation.service;

import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Service
public class GooglePlacesClient {

    private final WebClient webClient;

    public GooglePlacesClient(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.baseUrl("https://maps.googleapis.com/maps/api/place").build();
    }

    public Mono<String> getPlaceDetails(String placeId) {
        // Placeholder for actual API call
        // In a real scenario, you would pass your API key and handle the response
        return Mono.just("Mock Google Place Details for ID: " + placeId);
    }

    public Mono<String> searchNearby(String location) {
         // Placeholder
        return Mono.just("Mock Search Results for location: " + location);
    }
}

package org.example.restaurant.config;

import org.example.restaurant.model.Restaurant;
import org.example.restaurant.repository.RestaurantRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initDatabase(RestaurantRepository repository) {
        return args -> {
            repository.save(new Restaurant(null, "Luigi's Trattoria", "123 Pasta Lane", "Italian", 4.5));
            repository.save(new Restaurant(null, "Taco Fiesta", "456 Salsa St", "Mexican", 4.2));
            repository.save(new Restaurant(null, "Sushi Zen", "789 Rice Rd", "Japanese", 4.8));
        };
    }
}

package org.example.restaurant;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class RestaurantApplication {
    public static void main(String[] args) {
        SpringApplication.run(RestaurantApplication.class, args);
    }

    @org.springframework.context.annotation.Bean
    public org.springframework.boot.CommandLineRunner run(
            org.example.restaurant.repository.RestaurantRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new org.example.restaurant.model.Restaurant(null, "Gourmet Kitchen", "123 Main St",
                        "Italian", 4.5));
                repository.save(new org.example.restaurant.model.Restaurant(null, "Sushi Master", "456 Ocean Dr",
                        "Japanese", 4.8));
                repository.save(new org.example.restaurant.model.Restaurant(null, "The Grill House", "789 Steak Blvd",
                        "Steakhouse", 4.7));
                System.out.println("Default restaurants seeded");
            } else {
                System.out.println("Restaurants already exist, skipping seeding.");
            }
        };
    }
}

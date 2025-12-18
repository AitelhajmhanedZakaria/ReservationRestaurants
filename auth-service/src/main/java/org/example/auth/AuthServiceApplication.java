package org.example.auth;

import org.example.auth.entity.UserCredential;
import org.example.auth.service.AuthService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableDiscoveryClient
public class AuthServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }

    @Bean
    public CommandLineRunner run(AuthService authService, org.example.auth.repository.UserCredentialRepository repository) {
        return args -> {
            try {
                // Check if admin exists
                org.example.auth.entity.UserCredential admin = repository.findByName("admin").orElse(null);
                if (admin != null) {
                    admin.setPassword("Admin@123"); // Reset to default
                    authService.saveUser(admin);
                    System.out.println("Admin password reset to: Admin@123");
                } else {
                    authService.saveUser(new UserCredential(0, "admin", "admin@test.com", "Admin@123", "ADMIN"));
                     System.out.println("Admin created: admin/Admin@123");
                }

                // Create default user if not exists
                if (!repository.findByName("user").isPresent()) {
                    authService.saveUser(new UserCredential(0, "user", "user@test.com", "password", "USER"));
                     System.out.println("User created: user/password");
                }
            } catch (Exception e) {
                System.out.println("Error seeding users: " + e.getMessage());
            }
        };
    }
}

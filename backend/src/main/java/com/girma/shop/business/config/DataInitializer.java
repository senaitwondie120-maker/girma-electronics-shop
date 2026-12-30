package com.girma.shop.business.config;

import com.girma.shop.business.entity.Product;
import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.ProductCategory;
import com.girma.shop.business.enums.UserRole;
import com.girma.shop.business.repository.ProductRepository;
import com.girma.shop.business.repository.UserRepository;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String adminEmail;
    private final String adminPassword;
    private final String employeeEmail;
    private final String employeePassword;

    public DataInitializer(
            ProductRepository productRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.seed.admin-email:admin@girma.local}") String adminEmail,
            @Value("${app.seed.admin-password:admin123}") String adminPassword,
            @Value("${app.seed.employee-email:staff@girma.local}") String employeeEmail,
            @Value("${app.seed.employee-password:staff123}") String employeePassword) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
        this.employeeEmail = employeeEmail;
        this.employeePassword = employeePassword;
    }

    @Override
    public void run(String... args) {
        seedUser(adminEmail, "Girma Admin", "0918717933", adminPassword, UserRole.ADMIN);
        seedUser(employeeEmail, "Shop Technician", "0911223344", employeePassword, UserRole.EMPLOYEE);
        seedProducts();
    }

    private void seedUser(String email, String name, String phone, String rawPassword, UserRole role) {
        if (userRepository.existsByEmailIgnoreCase(email)) {
            return;
        }
        User u = new User();
        u.setFullName(name);
        u.setEmail(email.trim().toLowerCase());
        u.setPhone(phone);
        u.setPasswordHash(passwordEncoder.encode(rawPassword));
        u.setRole(role);
        u.setActive(true);
        userRepository.save(u);
    }

    private void seedProducts() {
        if (productRepository.count() > 0) {
            return;
        }
        List<Product> defaults = List.of(
                build("Fast Wall Charger (25W USB-C)", ProductCategory.CHARGER,
                        "Reliable 25W fast wall adapter compatible with modern smartphones.",
                        "650.00", 20, "/images/accessories.jpg"),
                build("Braided USB-C Charging Cable (1.5m)", ProductCategory.CABLE,
                        "Durable nylon-braided cable for fast charging and data transfer.",
                        "280.00", 35, "/images/accessories.jpg"),
                build("Universal LED TV Remote Control", ProductCategory.REMOTE,
                        "Replacement remote compatible with common LED and Smart TV models.",
                        "350.00", 25, "/images/accessories.jpg"),
                build("Portable Bluetooth Speaker", ProductCategory.SPEAKER,
                        "Compact wireless speaker with clear sound and rechargeable battery.",
                        "1850.00", 10, "/images/audio-decoder.jpg"),
                build("Compact FM/AM Tabletop Radio", ProductCategory.RADIO,
                        "Clear reception tabletop radio with telescopic antenna.",
                        "1250.00", 8, "/images/audio-decoder.jpg"),
                build("HD Satellite TV Decoder", ProductCategory.DECODER,
                        "Digital satellite receiver with HDMI cable and remote control.",
                        "2100.00", 12, "/images/audio-decoder.jpg")
        );
        productRepository.saveAll(defaults);
    }

    private Product build(
            String name,
            ProductCategory category,
            String description,
            String price,
            int stock,
            String imageUrl) {
        Product p = new Product();
        p.setName(name);
        p.setCategory(category);
        p.setDescription(description);
        p.setPrice(new BigDecimal(price));
        p.setStockQuantity(stock);
        p.setImageUrl(imageUrl);
        p.setActive(true);
        return p;
    }
}

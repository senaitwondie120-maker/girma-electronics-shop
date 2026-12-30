package com.girma.shop.business.repository;

import com.girma.shop.business.entity.User;
import com.girma.shop.business.enums.UserRole;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    List<User> findByRoleOrderByCreatedAtDesc(UserRole role);

    List<User> findAllByOrderByCreatedAtDesc();
}

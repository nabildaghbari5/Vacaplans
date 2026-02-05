package com.vacaplans.repository;

import com.vacaplans.model.NavMenu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MenuRepository extends JpaRepository<NavMenu , Integer> {
}

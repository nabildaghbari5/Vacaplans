package com.vacaplans.repository;

import com.vacaplans.model.NavItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface NavItemRepository extends JpaRepository<NavItem , Integer> {
}

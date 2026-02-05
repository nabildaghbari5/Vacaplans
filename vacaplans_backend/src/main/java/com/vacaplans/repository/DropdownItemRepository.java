package com.vacaplans.repository;

import com.vacaplans.model.DropdownItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DropdownItemRepository extends JpaRepository<DropdownItem , Integer> {
}

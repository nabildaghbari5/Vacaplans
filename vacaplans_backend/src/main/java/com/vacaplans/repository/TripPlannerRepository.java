package com.vacaplans.repository;

import com.vacaplans.model.TripPlanner;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TripPlannerRepository extends JpaRepository<TripPlanner,Integer> {
}

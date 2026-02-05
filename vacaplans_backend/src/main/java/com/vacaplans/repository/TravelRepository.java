package com.vacaplans.repository;

import com.vacaplans.model.Travel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TravelRepository extends JpaRepository<Travel, Integer> {

    // Retourne les voyages favoris , limités a 4
    @Query(value = "SELECT t FROM Travel t WHERE t.favorite = true ORDER BY t.id DESC")
    List<Travel> findTop4Favorites();

}

package com.vacaplans.repository.travelInfoSection;

import com.vacaplans.model.travelInfoSection.TravelInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TravelInfoRepository extends JpaRepository<TravelInfo , Integer> {
}

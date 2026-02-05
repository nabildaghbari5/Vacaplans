package com.vacaplans.repository.travelInfoSection;

import com.vacaplans.model.travelInfoSection.TravelInfo;
import com.vacaplans.model.travelInfoSection.TravelInfoSection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TravelInfoSectionRepository extends JpaRepository<TravelInfoSection, Integer> {
}

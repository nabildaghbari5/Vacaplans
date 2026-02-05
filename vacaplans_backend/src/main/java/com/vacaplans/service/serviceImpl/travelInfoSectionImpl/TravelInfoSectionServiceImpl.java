package com.vacaplans.service.serviceImpl.travelInfoSectionImpl;

import com.vacaplans.model.travelInfoSection.TravelInfo;
import com.vacaplans.model.travelInfoSection.TravelInfoSection;
import com.vacaplans.repository.travelInfoSection.TravelInfoSectionRepository;
import com.vacaplans.service.travelInfoSection.TravelInfoSectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TravelInfoSectionServiceImpl implements  TravelInfoSectionService {

    private  final TravelInfoSectionRepository travelInfoSectionRepository ;

    @Override
    public TravelInfoSection createSection(TravelInfoSection travelInfo) {
        return travelInfoSectionRepository.save(travelInfo);
    }

    @Override
    public TravelInfoSection findSection() {
        return travelInfoSectionRepository.findById(1)
                .orElseThrow(()-> new IllegalArgumentException("Section not found"));
    }
}

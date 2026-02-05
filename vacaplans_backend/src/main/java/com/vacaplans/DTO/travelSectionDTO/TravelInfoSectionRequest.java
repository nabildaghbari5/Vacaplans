package com.vacaplans.DTO.travelSectionDTO;

import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TravelInfoSectionRequest {
    private String title;
    private String linkText;
    private String link;
}

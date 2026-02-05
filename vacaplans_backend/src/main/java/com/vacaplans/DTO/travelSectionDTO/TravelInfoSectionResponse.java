package com.vacaplans.DTO.travelSectionDTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TravelInfoSectionResponse {
    private Long id;
    private byte[] icon;
    private String title;
    private String linkText;
    private String link;
}

package com.vacaplans.model.travelInfoSection;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class TravelInfoSection {
    @Id
    private Integer id=1;

    @Column(name = "section_title", nullable = false)
    private String sectionTitle;

    @Column(name = "section_subtitle")
    private String sectionSubtitle;


}

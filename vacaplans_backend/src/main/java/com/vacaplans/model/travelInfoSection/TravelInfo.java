package com.vacaplans.model.travelInfoSection;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class TravelInfo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String icon;
    @Column(nullable = false)
    private String title;

    @Column(name = "link_text")
    private String linkText;
    @Column(name="link")
    private String link;

}

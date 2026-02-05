package com.vacaplans.model.travelDetails;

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
public class TravelDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @ElementCollection
    private List<String> inclus;

    @ElementCollection
    private List<String> nonInclus;

    @OneToMany(cascade = CascadeType.ALL)
    private List<Excursion> excursions;

    @OneToMany(cascade = CascadeType.ALL)
    private List<FlightPlan> volPlan;

    @ElementCollection
    private List<String> notes;
}

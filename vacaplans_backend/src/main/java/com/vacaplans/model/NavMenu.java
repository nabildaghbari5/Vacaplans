package com.vacaplans.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.util.List;
@Getter
@Setter
@SuperBuilder
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class NavMenu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String imageLogo;
    private String ctaText;
    private String ctaLink;
    @OneToMany(mappedBy = "navMenu" , cascade = CascadeType.ALL , orphanRemoval = true)
    private List<NavItem> navItems;

}
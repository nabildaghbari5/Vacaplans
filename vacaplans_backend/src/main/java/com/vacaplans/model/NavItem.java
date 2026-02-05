package com.vacaplans.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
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
public class NavItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String label;
    private String link;
    private boolean hasDropdown;
    @ManyToOne
    @JoinColumn(name="nav_menu_id")
    @JsonIgnore
    private NavMenu navMenu ;
    @OneToMany(mappedBy = "navItem" , cascade = CascadeType.ALL , orphanRemoval = true)
    private List<DropdownItem> dropdownItems;
}

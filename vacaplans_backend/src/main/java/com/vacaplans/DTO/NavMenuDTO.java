package com.vacaplans.DTO;

import com.vacaplans.model.NavItem;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class NavMenuDTO {

    private Integer id;
    private byte[] imageLogo;
    private String ctaText;
    private String ctaLink;
    private List<NavItem> navItems;

}

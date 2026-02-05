package com.vacaplans.DTO;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class NavItemRequest {
    private String label;
    private String link;
    private boolean hasDropdown;
    private List<DropdownItemRequest> dropdownItems;
}

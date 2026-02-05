package com.vacaplans.service;

import com.vacaplans.DTO.MenuRequest;
import com.vacaplans.DTO.NavItemRequest;
import com.vacaplans.DTO.NavMenuDTO;
import com.vacaplans.model.NavMenu;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface MenuService {

    NavMenu add(MenuRequest request, MultipartFile image);

    List<NavMenuDTO> findMenu();

    NavMenu createMenu(String ctaText, String ctaLink, MultipartFile image);

    NavMenu addNavItems(Integer menuId, List<NavItemRequest> navItems);

}

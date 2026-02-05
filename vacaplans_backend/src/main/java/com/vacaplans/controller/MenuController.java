package com.vacaplans.controller;

import com.vacaplans.DTO.*;
import com.vacaplans.model.Hero;
import com.vacaplans.model.NavMenu;
import com.vacaplans.service.MenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("api/menu")
@RequiredArgsConstructor
public class MenuController {

    private final MenuService menuService;
    @PostMapping(value = "/add", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<NavMenu> addMenu(
            @RequestParam("ctaText") String ctaText,
            @RequestParam("ctaLink") String ctaLink,
            @RequestPart("logo") MultipartFile image
    ) {
        NavMenu menu = menuService.createMenu(ctaText, ctaLink, image);
        return ResponseEntity.ok(menu);
    }

    @PostMapping("/{menuId}/items")
    public ResponseEntity<NavMenu> addNavItems(
            @PathVariable Integer menuId,
            @RequestBody List<NavItemRequest> navItems
    ) {
        NavMenu updatedMenu = menuService.addNavItems(menuId, navItems);
        return ResponseEntity.ok(updatedMenu);
    }


    @GetMapping
    public ResponseEntity<List<NavMenuDTO>> findAll(){
        return   ResponseEntity.ok(menuService.findMenu());
    }


}

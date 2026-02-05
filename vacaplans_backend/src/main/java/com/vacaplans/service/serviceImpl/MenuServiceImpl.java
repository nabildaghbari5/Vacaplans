package com.vacaplans.service.serviceImpl;

import com.vacaplans.DTO.DropdownItemRequest;
import com.vacaplans.DTO.MenuRequest;
import com.vacaplans.DTO.NavItemRequest;
import com.vacaplans.DTO.NavMenuDTO;
import com.vacaplans.file.FileStorageService;
import com.vacaplans.file.FileUtils;
import com.vacaplans.model.DropdownItem;
import com.vacaplans.model.NavItem;
import com.vacaplans.model.NavMenu;
import com.vacaplans.repository.MenuRepository;
import com.vacaplans.service.MenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MenuServiceImpl implements MenuService {

      private final MenuRepository menuRepository;
      private final FileStorageService fileStorageService;

    @Override
    public NavMenu createMenu(String ctaText, String ctaLink, MultipartFile image) {
        menuRepository.deleteAll();
        NavMenu navMenu = new NavMenu();
        navMenu.setCtaText(ctaText);
        navMenu.setCtaLink(ctaLink);

        if (image != null && !image.isEmpty()) {
            String imagePath = fileStorageService.saveFile(image, "Menu");
            navMenu.setImageLogo(imagePath);
        }

        return menuRepository.save(navMenu);
    }
    @Override
    public NavMenu addNavItems(Integer menuId, List<NavItemRequest> navItemsRequest) {
        NavMenu navMenu = menuRepository.findById(menuId)
                .orElseThrow(() -> new RuntimeException("Menu not found"));

        if (navMenu.getNavItems() != null) {
            navMenu.getNavItems().clear();
        } else {
            navMenu.setNavItems(new ArrayList<>());
        }
        for (NavItemRequest navItemRequest : navItemsRequest) {
            NavItem navItem = new NavItem();
            navItem.setLabel(navItemRequest.getLabel());
            navItem.setLink(navItemRequest.getLink());
            navItem.setHasDropdown(navItemRequest.isHasDropdown());
            navItem.setNavMenu(navMenu);

            List<DropdownItem> dropdownItems = new ArrayList<>();
            if (navItemRequest.getDropdownItems() != null) {
                for (DropdownItemRequest dropdownItemRequest : navItemRequest.getDropdownItems()) {
                    DropdownItem dropdownItem = new DropdownItem();
                    dropdownItem.setLabel(dropdownItemRequest.getLabel());
                    dropdownItem.setLink(dropdownItemRequest.getLink());
                    dropdownItem.setNavItem(navItem);
                    dropdownItems.add(dropdownItem);
                }
            }
            navItem.setDropdownItems(dropdownItems);
            navMenu.getNavItems().add(navItem);
        }
        return menuRepository.save(navMenu);
    }


    @Override
      public NavMenu add(MenuRequest request, MultipartFile image) {
          menuRepository.deleteAll();

         NavMenu navMenu = new NavMenu();
         navMenu.setCtaText(request.getCtaText());
         navMenu.setCtaLink(request.getCtaLink());

         String uploadImage=null;
         if(image!=null){
                  uploadImage= fileStorageService.saveFile(image , "Menu");
         }
         navMenu.setImageLogo(uploadImage);

         List<NavItem> navItems = new ArrayList<>();
         for (NavItemRequest navItemRequest:request.getNavItems()){
               NavItem navItem =new NavItem();
               navItem.setLabel(navItemRequest.getLabel());
               navItem.setLink(navItemRequest.getLink());
               navItem.setHasDropdown(navItemRequest.isHasDropdown());
               navItem.setNavMenu(navMenu);// relation bidirectionnelle

             List<DropdownItem> dropdownItems = new ArrayList<>();

             if(navItemRequest.getDropdownItems() != null){
                 for(DropdownItemRequest dropdownItemRequest:navItemRequest.getDropdownItems()){
                    DropdownItem dropdownItem = new DropdownItem();
                    dropdownItem.setLabel(dropdownItem.getLabel());
                    dropdownItem.setLink(dropdownItemRequest.getLink());
                    dropdownItem.setNavItem(navItem);
                    dropdownItems.add(dropdownItem);
                 }
             }
             navItem.setDropdownItems(dropdownItems);
             navItems.add(navItem);
         }

        navMenu.setNavItems(navItems);
         return menuRepository.save(navMenu);
      }

      @Override
      public List<NavMenuDTO> findMenu() {
            return menuRepository.findAll()
                    .stream()
                    .map(this::mapToDTO)
                    .collect(Collectors.toList());
      }

    private NavMenuDTO mapToDTO(NavMenu navMenu) {
     NavMenuDTO dto = new NavMenuDTO();
     dto.setCtaText(navMenu.getCtaText());
     dto.setCtaLink(navMenu.getCtaLink());
     dto.setImageLogo(FileUtils.readFileFromLocation(navMenu.getImageLogo()));
     dto.setNavItems(navMenu.getNavItems());
    return dto ;
    }


}

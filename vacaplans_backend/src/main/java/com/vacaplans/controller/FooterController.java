package com.vacaplans.controller;

import com.vacaplans.exception.NotFoundException;
import com.vacaplans.model.footer.FooterBottom;
import com.vacaplans.model.footer.FooterColumn;
import com.vacaplans.service.FooterBottomService;
import com.vacaplans.service.FooterColumnService;
import com.vacaplans.service.serviceImpl.DestinationServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/footer")
@RequiredArgsConstructor
public class FooterController {

    private final FooterColumnService footerColumnService ;
    private final FooterBottomService footerBottomService;



    @PostMapping("/columns")
    public ResponseEntity<FooterColumn> saveFooterColumns(@RequestBody FooterColumn footerColumn) {
      FooterColumn column = footerColumnService.create(footerColumn) ;
      return ResponseEntity.ok(column);
    }

    @GetMapping("/columns")
    public ResponseEntity<List<FooterColumn>> getFooterColumns()  throws NotFoundException{
        List<FooterColumn> footerColumn = footerColumnService.findAll();
        return ResponseEntity.ok(footerColumn);
    }

    // footer bottom
    @PostMapping("/bottom")
    public ResponseEntity<FooterBottom> saveBottom(@RequestBody FooterBottom bottom ){
       FooterBottom footerBottom = footerBottomService.create(bottom);
      return ResponseEntity.ok(footerBottom);
    }

    @GetMapping("/bottom")
    public ResponseEntity<FooterBottom> getFooterBottom() throws NotFoundException {
        FooterBottom footerBottom = footerBottomService.findDefault();
        return ResponseEntity.ok(footerBottom);
    }


}

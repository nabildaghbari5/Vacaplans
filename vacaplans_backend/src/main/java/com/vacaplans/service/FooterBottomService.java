package com.vacaplans.service;

import com.vacaplans.exception.NotFoundException;
import com.vacaplans.model.footer.FooterBottom;

public interface FooterBottomService extends  BaseService<FooterBottom , Integer>{
    FooterBottom findDefault() throws NotFoundException;
}

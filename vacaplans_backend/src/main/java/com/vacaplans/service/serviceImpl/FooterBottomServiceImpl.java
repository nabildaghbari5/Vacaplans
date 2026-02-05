package com.vacaplans.service.serviceImpl;

import com.vacaplans.exception.NotFoundException;
import com.vacaplans.model.footer.FooterBottom;
import com.vacaplans.repository.FooterBottomRepository;
import com.vacaplans.service.FooterBottomService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FooterBottomServiceImpl implements FooterBottomService {

    private final FooterBottomRepository footerBottomRepository ;
    @Override
    public FooterBottom create(FooterBottom dto) {
        dto.setId(1);
        return footerBottomRepository.save(dto);
    }

    @Override
    public FooterBottom update(Integer integer, FooterBottom dto) throws NotFoundException {
        return null;
    }

    @Override
    public FooterBottom findById(Integer integer) throws NotFoundException {
        return footerBottomRepository.findById(integer)
                .orElseThrow(()-> new IllegalArgumentException("FooterBottom not found!"));
    }

    @Override
    public FooterBottom findDefault() throws NotFoundException {
        return footerBottomRepository.findById(1)
                .orElseThrow(() -> new NotFoundException("FooterBottom par défaut (id=1) introuvable !"));
    }

    @Override
    public List<FooterBottom> findAll() {
        return null;
    }

    @Override
    public Page<FooterBottom> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }


}

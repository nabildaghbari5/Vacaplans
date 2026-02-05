package com.vacaplans.service.serviceImpl;

import com.vacaplans.exception.NotFoundException;
import com.vacaplans.model.footer.FooterColumn;
import com.vacaplans.repository.FooterColumnRepository;
import com.vacaplans.service.FooterColumnService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FooterColumnServiceImpl implements FooterColumnService {

    private final FooterColumnRepository footerColumnRepository;

    @Override
    public FooterColumn create(FooterColumn dto) {
        dto.getLinks().forEach(link -> link.setFooterColumn(dto));
        return footerColumnRepository.save(dto);
    }


    @Override
    public FooterColumn update(Integer integer, FooterColumn dto) throws NotFoundException {
        return null;
    }

    @Override
    public FooterColumn findById(Integer integer) throws NotFoundException {
        return null;
    }

    @Override
    public List<FooterColumn> findAll() {
        return  footerColumnRepository.findAll();
    }

    @Override
    public Page<FooterColumn> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }


}

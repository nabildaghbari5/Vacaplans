package com.vacaplans.repository;

import com.vacaplans.model.footer.FooterBottom;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FooterBottomRepository extends JpaRepository<FooterBottom, Integer> {

}

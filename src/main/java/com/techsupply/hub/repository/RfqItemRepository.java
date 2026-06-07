package com.techsupply.hub.repository;

import com.techsupply.hub.entity.RfqItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RfqItemRepository extends JpaRepository<RfqItem, Long> {

    List<RfqItem> findByRfqId(Long rfqId);

    void deleteByRfqId(Long rfqId);
}

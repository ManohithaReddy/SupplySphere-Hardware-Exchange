package com.techsupply.hub.repository;

import com.techsupply.hub.entity.NegotiationMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NegotiationMessageRepository extends JpaRepository<NegotiationMessage, Long> {

    @Query("SELECT m FROM NegotiationMessage m WHERE m.rfq.id = :rfqId AND " +
           "((m.sender.id = :user1Id AND m.receiver.id = :user2Id) OR " +
           "(m.sender.id = :user2Id AND m.receiver.id = :user1Id)) " +
           "ORDER BY m.timestamp ASC")
    List<NegotiationMessage> findChatHistory(Long rfqId, Long user1Id, Long user2Id);
}

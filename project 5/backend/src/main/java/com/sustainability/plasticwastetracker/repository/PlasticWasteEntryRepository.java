package com.sustainability.plasticwastetracker.repository;

import com.sustainability.plasticwastetracker.entity.PlasticWasteEntry;
import com.sustainability.plasticwastetracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface PlasticWasteEntryRepository extends JpaRepository<PlasticWasteEntry, Long> {
    List<PlasticWasteEntry> findByUserAndTimestampBetween(User user, LocalDateTime start, LocalDateTime end);
    
    @Query("SELECT p FROM PlasticWasteEntry p WHERE p.user = :user AND p.timestamp >= :start AND p.timestamp < :end")
    List<PlasticWasteEntry> findEntriesInDateRange(@Param("user") User user, @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
    
    List<PlasticWasteEntry> findByUserOrderByTimestampDesc(User user);
}
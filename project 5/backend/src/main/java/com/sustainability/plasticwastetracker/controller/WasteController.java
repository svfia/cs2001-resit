package com.sustainability.plasticwastetracker.controller;

import com.sustainability.plasticwastetracker.dto.WasteEntryRequest;
import com.sustainability.plasticwastetracker.dto.WasteEntryResponse;
import com.sustainability.plasticwastetracker.dto.WeeklySummaryResponse;
import com.sustainability.plasticwastetracker.entity.PlasticWasteEntry;
import com.sustainability.plasticwastetracker.service.WasteTrackingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/waste")
@CrossOrigin(origins = "http://localhost:3000")
public class WasteController {

    @Autowired
    private WasteTrackingService wasteTrackingService;

    @PostMapping("/add")
    public ResponseEntity<?> addWasteEntry(@Valid @RequestBody WasteEntryRequest request) {
        try {
            PlasticWasteEntry entry = wasteTrackingService.addWasteEntry(request);
            java.util.Map<String, Object> response = new java.util.HashMap<>();
            response.put("message", "Waste entry added successfully");
            response.put("id", entry.getId());
            response.put("category", entry.getCategory());
            response.put("quantityGrams", entry.getQuantityGrams());
            response.put("timestamp", entry.getTimestamp());
            return ResponseEntity.ok().body(response);
        } catch (RuntimeException e) {
            java.util.Map<String, Object> errorResponse = new java.util.HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @GetMapping("/summary")
    public ResponseEntity<WeeklySummaryResponse> getWeeklySummary(Authentication authentication) {
        String username = authentication.getName();
        WeeklySummaryResponse summary = wasteTrackingService.getWeeklySummary(username);
        return ResponseEntity.ok(summary);
    }

    @GetMapping("/entries")
    public ResponseEntity<List<WasteEntryResponse>> getAllEntries(Authentication authentication) {
        String username = authentication.getName();
        List<WasteEntryResponse> entries = wasteTrackingService.getAllEntriesForUser(username);
        return ResponseEntity.ok(entries);
    }

    @PutMapping("/entries/{id}")
    public ResponseEntity<?> updateWasteEntry(
            @PathVariable Long id,
            @Valid @RequestBody WasteEntryRequest request,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            PlasticWasteEntry updatedEntry = wasteTrackingService.updateWasteEntry(id, request, username);
            java.util.Map<String, Object> response = new java.util.HashMap<>();
            response.put("message", "Waste entry updated successfully");
            response.put("id", updatedEntry.getId());
            response.put("category", updatedEntry.getCategory());
            response.put("quantityGrams", updatedEntry.getQuantityGrams());
            response.put("timestamp", updatedEntry.getTimestamp());
            return ResponseEntity.ok().body(response);
        } catch (RuntimeException e) {
            java.util.Map<String, Object> errorResponse = new java.util.HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @DeleteMapping("/entries/{id}")
    public ResponseEntity<?> deleteWasteEntry(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            wasteTrackingService.deleteWasteEntry(id, username);
            java.util.Map<String, Object> response = new java.util.HashMap<>();
            response.put("message", "Waste entry deleted successfully");
            return ResponseEntity.ok().body(response);
        } catch (RuntimeException e) {
            java.util.Map<String, Object> errorResponse = new java.util.HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
}
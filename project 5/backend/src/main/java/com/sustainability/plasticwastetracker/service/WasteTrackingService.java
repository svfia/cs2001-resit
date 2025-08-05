package com.sustainability.plasticwastetracker.service;

import com.sustainability.plasticwastetracker.dto.WasteEntryRequest;
import com.sustainability.plasticwastetracker.dto.WasteEntryResponse;
import com.sustainability.plasticwastetracker.dto.WeeklySummaryResponse;
import com.sustainability.plasticwastetracker.entity.PlasticWasteEntry;
import com.sustainability.plasticwastetracker.entity.User;
import com.sustainability.plasticwastetracker.repository.PlasticWasteEntryRepository;
import com.sustainability.plasticwastetracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class WasteTrackingService {

    @Autowired
    private PlasticWasteEntryRepository wasteEntryRepository;

    @Autowired
    private UserRepository userRepository;

    public PlasticWasteEntry addWasteEntry(WasteEntryRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        PlasticWasteEntry entry = new PlasticWasteEntry();
        entry.setUser(user);
        entry.setCategory(request.getCategory());
        entry.setQuantityGrams(request.getQuantityGrams());
        entry.setTimestamp(LocalDateTime.now());

        return wasteEntryRepository.save(entry);
    }

    public WeeklySummaryResponse getWeeklySummary(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDateTime now = LocalDateTime.now();
        LocalDateTime weekStart = now.truncatedTo(ChronoUnit.DAYS).minusDays(now.getDayOfWeek().getValue() - 1);
        LocalDateTime weekEnd = weekStart.plusDays(7);

        // Get current week entries
        List<PlasticWasteEntry> currentWeekEntries = wasteEntryRepository
                .findEntriesInDateRange(user, weekStart, weekEnd);

        // Get previous week entries for trend calculation
        LocalDateTime prevWeekStart = weekStart.minusDays(7);
        LocalDateTime prevWeekEnd = weekStart;
        List<PlasticWasteEntry> prevWeekEntries = wasteEntryRepository
                .findEntriesInDateRange(user, prevWeekStart, prevWeekEnd);

        // Calculate total grams for current week
        double totalGrams = currentWeekEntries.stream()
                .mapToDouble(PlasticWasteEntry::getQuantityGrams)
                .sum();

        // Calculate category breakdown
        Map<String, Double> categoryBreakdown = currentWeekEntries.stream()
                .collect(Collectors.groupingBy(
                        PlasticWasteEntry::getCategory,
                        Collectors.summingDouble(PlasticWasteEntry::getQuantityGrams)
                ));

        // Calculate trend
        double prevWeekTotal = prevWeekEntries.stream()
                .mapToDouble(PlasticWasteEntry::getQuantityGrams)
                .sum();

        String trend = calculateTrend(totalGrams, prevWeekTotal);

        // Generate personalized tip
        String tip = generateTip(categoryBreakdown);

        return new WeeklySummaryResponse(totalGrams, categoryBreakdown, trend, tip);
    }

    public List<WasteEntryResponse> getAllEntriesForUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<PlasticWasteEntry> entries = wasteEntryRepository.findByUserOrderByTimestampDesc(user);
        
        return entries.stream()
                .map(entry -> new WasteEntryResponse(
                        entry.getId(),
                        entry.getCategory(),
                        entry.getQuantityGrams(),
                        entry.getTimestamp()
                ))
                .collect(Collectors.toList());
    }

    public PlasticWasteEntry updateWasteEntry(Long id, WasteEntryRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        PlasticWasteEntry entry = wasteEntryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Waste entry not found"));
        
        // Check if the entry belongs to the user
        if (!entry.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You can only edit your own entries");
        }
        
        entry.setCategory(request.getCategory());
        entry.setQuantityGrams(request.getQuantityGrams());
        
        return wasteEntryRepository.save(entry);
    }

    public void deleteWasteEntry(Long id, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        PlasticWasteEntry entry = wasteEntryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Waste entry not found"));
        
        // Check if the entry belongs to the user
        if (!entry.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You can only delete your own entries");
        }
        
        wasteEntryRepository.delete(entry);
    }

    private String calculateTrend(double currentWeek, double previousWeek) {
        if (previousWeek == 0) {
            return currentWeek > 0 ? "First week of tracking!" : "No data";
        }

        double percentageChange = ((currentWeek - previousWeek) / previousWeek) * 100;
        
        if (percentageChange > 0) {
            return String.format("↑ %.1f%%", percentageChange);
        } else if (percentageChange < 0) {
            return String.format("↓ %.1f%%", Math.abs(percentageChange));
        } else {
            return "No change";
        }
    }

    private String generateTip(Map<String, Double> categoryBreakdown) {
        if (categoryBreakdown.isEmpty()) {
            return "Great job! No plastic waste recorded this week. Keep up the sustainable lifestyle!";
        }

        // Find the category with highest waste
        String highestCategory = categoryBreakdown.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .get()
                .getKey();

        Map<String, String> tips = new HashMap<>();
        tips.put("Bottle", "Consider using a reusable water bottle to reduce plastic bottle waste. You could save hundreds of bottles per year!");
        tips.put("Bag", "Bring reusable shopping bags next time! Keep a few in your car or by your door as a reminder.");
        tips.put("Wrapper", "Look for products with minimal packaging or buy in bulk to reduce wrapper waste.");
        tips.put("Container", "Try buying fresh produce instead of pre-packaged items, or look for glass container alternatives.");
        tips.put("Straw", "Skip the straw or bring a reusable metal/bamboo one. Small changes make a big difference!");
        tips.put("Cup", "Bring your own reusable cup to coffee shops - many offer discounts for BYO cups!");

        return tips.getOrDefault(highestCategory, 
                "Every small step towards reducing plastic waste helps our planet. Consider alternatives for your most used plastic items!");
    }
}
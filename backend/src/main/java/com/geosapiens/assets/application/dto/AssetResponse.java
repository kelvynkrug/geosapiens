package com.geosapiens.assets.application.dto;

import com.geosapiens.assets.domain.model.AssetCategory;
import com.geosapiens.assets.domain.model.AssetStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record AssetResponse(
        Long id,
        String name,
        String serialNumber,
        LocalDate acquisitionDate,
        AssetCategory category,
        AssetStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}

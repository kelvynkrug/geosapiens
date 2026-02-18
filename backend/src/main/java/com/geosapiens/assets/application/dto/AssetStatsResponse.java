package com.geosapiens.assets.application.dto;

public record AssetStatsResponse(
        long total,
        long available,
        long inUse,
        long maintenance,
        long disposed,
        long inStock
) {}

package com.geosapiens.assets.infrastructure.web;

import com.geosapiens.assets.application.dto.AssetRequest;
import com.geosapiens.assets.application.dto.AssetResponse;
import com.geosapiens.assets.application.dto.AssetStatsResponse;
import com.geosapiens.assets.application.service.AssetService;
import com.geosapiens.assets.domain.model.AssetCategory;
import com.geosapiens.assets.domain.model.AssetStatus;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

@RestController
@RequestMapping("/api/v1/assets")
@RequiredArgsConstructor
@Tag(name = "Assets", description = "Gerenciamento de ativos")
public class AssetController {

    private final AssetService service;

    @GetMapping("/stats")
    public ResponseEntity<AssetStatsResponse> getStats() {
        return ResponseEntity.ok(service.getStats());
    }

    @GetMapping
    public ResponseEntity<Page<AssetResponse>> findAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) AssetCategory category,
            @RequestParam(required = false) AssetStatus status,
            @PageableDefault(size = 10, sort = "name") Pageable pageable) {
        return ResponseEntity.ok(service.findAll(search, category, status, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<AssetResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<AssetResponse> create(@Valid @RequestBody AssetRequest request) {
        AssetResponse createdAsset = service.create(request);
        URI location = URI.create("/api/v1/assets/" + createdAsset.id());
        return ResponseEntity.created(location).body(createdAsset);
    }

    @PutMapping("/{id}")
    public ResponseEntity<AssetResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody AssetRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}

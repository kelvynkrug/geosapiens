package com.geosapiens.assets.application.service;

import com.geosapiens.assets.application.dto.AssetRequest;
import com.geosapiens.assets.application.dto.AssetResponse;
import com.geosapiens.assets.application.dto.AssetStatsResponse;
import com.geosapiens.assets.application.mapper.AssetMapper;
import com.geosapiens.assets.domain.exception.DuplicateSerialNumberException;
import com.geosapiens.assets.domain.exception.ResourceNotFoundException;
import com.geosapiens.assets.domain.model.Asset;
import com.geosapiens.assets.domain.model.AssetCategory;
import com.geosapiens.assets.domain.model.AssetStatus;
import com.geosapiens.assets.infrastructure.persistence.AssetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AssetService {

    private final AssetRepository repository;
    private final AssetMapper mapper;

    @Transactional(readOnly = true)
    public AssetStatsResponse getStats() {
        return new AssetStatsResponse(
                repository.count(),
                repository.countByStatus(AssetStatus.AVAILABLE),
                repository.countByStatus(AssetStatus.IN_USE),
                repository.countByStatus(AssetStatus.MAINTENANCE),
                repository.countByStatus(AssetStatus.DISPOSED),
                repository.countByStatus(AssetStatus.IN_STOCK)
        );
    }

    @Transactional(readOnly = true)
    public Page<AssetResponse> findAll(String search, AssetCategory category,
                                       AssetStatus status, Pageable pageable) {
        Specification<Asset> assetSpec = Specification.where(null);

        if (search != null && !search.isBlank()) {
            String searchLikePattern = "%" + search.toLowerCase() + "%";
            assetSpec = assetSpec.and((asset, criteriaQuery, criteriaBuilder) -> criteriaBuilder.or(
                    criteriaBuilder.like(criteriaBuilder.lower(asset.get("name")), searchLikePattern),
                    criteriaBuilder.like(criteriaBuilder.lower(asset.get("serialNumber")), searchLikePattern)
            ));
        }

        if (category != null) {
            assetSpec = assetSpec.and((asset, criteriaQuery, criteriaBuilder) -> criteriaBuilder.equal(asset.get("category"), category));
        }

        if (status != null) {
            assetSpec = assetSpec.and((asset, criteriaQuery, criteriaBuilder) -> criteriaBuilder.equal(asset.get("status"), status));
        }

        return repository.findAll(assetSpec, pageable).map(mapper::toResponse);
    }

    @Transactional(readOnly = true)
    public AssetResponse findById(Long id) {
        Asset asset = findEntityById(id);
        return mapper.toResponse(asset);
    }

    @Transactional
    public AssetResponse create(AssetRequest request) {
        validateSerialNumberUnique(request.serialNumber(), null);
        Asset asset = mapper.toEntity(request);
        return mapper.toResponse(repository.save(asset));
    }

    @Transactional
    public AssetResponse update(Long id, AssetRequest request) {
        Asset existing = findEntityById(id);
        validateSerialNumberUnique(request.serialNumber(), id);
        mapper.updateEntity(request, existing);
        return mapper.toResponse(repository.save(existing));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Ativo", id);
        }
        repository.deleteById(id);
    }

    private Asset findEntityById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ativo", id));
    }

    private void validateSerialNumberUnique(String serialNumber, Long excludeId) {
        boolean exists = (excludeId == null)
                ? repository.existsBySerialNumber(serialNumber)
                : repository.existsBySerialNumberAndIdNot(serialNumber, excludeId);

        if (exists) {
            throw new DuplicateSerialNumberException(serialNumber);
        }
    }
}

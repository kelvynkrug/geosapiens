package com.geosapiens.assets.application.service;

import com.geosapiens.assets.application.dto.AssetRequest;
import com.geosapiens.assets.application.dto.AssetResponse;
import com.geosapiens.assets.application.mapper.AssetMapper;
import com.geosapiens.assets.domain.exception.DuplicateSerialNumberException;
import com.geosapiens.assets.domain.exception.ResourceNotFoundException;
import com.geosapiens.assets.domain.model.Asset;
import com.geosapiens.assets.domain.model.AssetCategory;
import com.geosapiens.assets.domain.model.AssetStatus;
import com.geosapiens.assets.infrastructure.persistence.AssetRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AssetServiceTest {

    @Mock
    private AssetRepository repository;

    @Mock
    private AssetMapper mapper;

    @InjectMocks
    private AssetService service;

    private final LocalDateTime now = LocalDateTime.now();

    private Asset buildAsset() {
        return Asset.builder()
                .id(1L)
                .name("Dell OptiPlex 7090")
                .serialNumber("SN-DELL-001")
                .acquisitionDate(LocalDate.of(2024, 1, 15))
                .category(AssetCategory.COMPUTER)
                .status(AssetStatus.IN_USE)
                .createdAt(now)
                .updatedAt(now)
                .build();
    }

    private AssetResponse buildResponse() {
        return new AssetResponse(1L, "Dell OptiPlex 7090", "SN-DELL-001",
                LocalDate.of(2024, 1, 15), AssetCategory.COMPUTER, AssetStatus.IN_USE, now, now);
    }

    private AssetRequest buildRequest() {
        return new AssetRequest("Dell OptiPlex 7090", "SN-DELL-001",
                LocalDate.of(2024, 1, 15), AssetCategory.COMPUTER, AssetStatus.IN_USE);
    }

    @SuppressWarnings("unchecked")
    @Test
    void findAll_returnsPageOfResponses() {
        Pageable pageable = PageRequest.of(0, 10);
        Asset asset = buildAsset();
        Page<Asset> page = new PageImpl<>(List.of(asset));
        AssetResponse response = buildResponse();

        when(repository.findAll(any(Specification.class), eq(pageable))).thenReturn(page);
        when(mapper.toResponse(asset)).thenReturn(response);

        Page<AssetResponse> result = service.findAll(null, null, null, pageable);

        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).name()).isEqualTo("Dell OptiPlex 7090");
    }

    @SuppressWarnings("unchecked")
    @Test
    void findAll_passesFiltersToRepository() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<Asset> emptyPage = new PageImpl<>(List.of());

        when(repository.findAll(any(Specification.class), eq(pageable))).thenReturn(emptyPage);

        service.findAll("dell", AssetCategory.COMPUTER, AssetStatus.IN_USE, pageable);

        verify(repository).findAll(any(Specification.class), eq(pageable));
    }

    @Test
    void findById_returnsResponseWhenExists() {
        Asset asset = buildAsset();
        AssetResponse response = buildResponse();

        when(repository.findById(1L)).thenReturn(Optional.of(asset));
        when(mapper.toResponse(asset)).thenReturn(response);

        AssetResponse result = service.findById(1L);

        assertThat(result.id()).isEqualTo(1L);
        assertThat(result.name()).isEqualTo("Dell OptiPlex 7090");
    }

    @Test
    void findById_throwsWhenNotExists() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.findById(99L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("99");
    }

    @Test
    void create_savesAndReturnsResponse() {
        AssetRequest request = buildRequest();
        Asset asset = buildAsset();
        AssetResponse response = buildResponse();

        when(repository.existsBySerialNumber("SN-DELL-001")).thenReturn(false);
        when(mapper.toEntity(request)).thenReturn(asset);
        when(repository.save(asset)).thenReturn(asset);
        when(mapper.toResponse(asset)).thenReturn(response);

        AssetResponse result = service.create(request);

        assertThat(result.serialNumber()).isEqualTo("SN-DELL-001");
        verify(repository).save(asset);
    }

    @Test
    void create_throwsWhenSerialNumberExists() {
        AssetRequest request = buildRequest();

        when(repository.existsBySerialNumber("SN-DELL-001")).thenReturn(true);

        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(DuplicateSerialNumberException.class)
                .hasMessageContaining("SN-DELL-001");
    }

    @Test
    void update_updatesAndReturnsResponse() {
        AssetRequest request = buildRequest();
        Asset existing = buildAsset();
        AssetResponse response = buildResponse();

        when(repository.findById(1L)).thenReturn(Optional.of(existing));
        when(repository.existsBySerialNumberAndIdNot("SN-DELL-001", 1L)).thenReturn(false);
        when(repository.save(existing)).thenReturn(existing);
        when(mapper.toResponse(existing)).thenReturn(response);

        AssetResponse result = service.update(1L, request);

        assertThat(result.id()).isEqualTo(1L);
        verify(mapper).updateEntity(request, existing);
    }

    @Test
    void update_throwsWhenNotExists() {
        AssetRequest request = buildRequest();

        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.update(99L, request))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void update_throwsWhenSerialBelongsToAnother() {
        AssetRequest request = buildRequest();
        Asset existing = buildAsset();

        when(repository.findById(1L)).thenReturn(Optional.of(existing));
        when(repository.existsBySerialNumberAndIdNot("SN-DELL-001", 1L)).thenReturn(true);

        assertThatThrownBy(() -> service.update(1L, request))
                .isInstanceOf(DuplicateSerialNumberException.class);
    }

    @Test
    void delete_deletesWhenExists() {
        when(repository.existsById(1L)).thenReturn(true);

        service.delete(1L);

        verify(repository).deleteById(1L);
    }

    @Test
    void delete_throwsWhenNotExists() {
        when(repository.existsById(99L)).thenReturn(false);

        assertThatThrownBy(() -> service.delete(99L))
                .isInstanceOf(ResourceNotFoundException.class);
    }
}

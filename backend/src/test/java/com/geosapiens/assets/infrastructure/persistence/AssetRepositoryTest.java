package com.geosapiens.assets.infrastructure.persistence;

import com.geosapiens.assets.domain.model.Asset;
import com.geosapiens.assets.domain.model.AssetCategory;
import com.geosapiens.assets.domain.model.AssetStatus;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.jpa.domain.Specification;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@Testcontainers
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class AssetRepositoryTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired
    private AssetRepository repository;

    @BeforeEach
    void setUp() {
        repository.deleteAll();

        repository.save(Asset.builder()
                .name("Dell OptiPlex 7090")
                .serialNumber("SN-DELL-001")
                .acquisitionDate(LocalDate.of(2024, 1, 15))
                .category(AssetCategory.COMPUTER)
                .status(AssetStatus.IN_USE)
                .build());

        repository.save(Asset.builder()
                .name("MacBook Pro 14\"")
                .serialNumber("SN-APPL-002")
                .acquisitionDate(LocalDate.of(2024, 2, 20))
                .category(AssetCategory.NOTEBOOK)
                .status(AssetStatus.AVAILABLE)
                .build());

        repository.save(Asset.builder()
                .name("LG UltraWide 34\"")
                .serialNumber("SN-LG-003")
                .acquisitionDate(LocalDate.of(2023, 6, 10))
                .category(AssetCategory.MONITOR)
                .status(AssetStatus.IN_USE)
                .build());
    }

    private Specification<Asset> searchSpec(String search) {
        String pattern = "%" + search.toLowerCase() + "%";
        return (root, query, cb) -> cb.or(
                cb.like(cb.lower(root.get("name")), pattern),
                cb.like(cb.lower(root.get("serialNumber")), pattern)
        );
    }

    private Specification<Asset> categorySpec(AssetCategory category) {
        return (root, query, cb) -> cb.equal(root.get("category"), category);
    }

    private Specification<Asset> statusSpec(AssetStatus status) {
        return (root, query, cb) -> cb.equal(root.get("status"), status);
    }

    @Test
    void findAll_noFiltersReturnsAll() {
        Page<Asset> result = repository.findAll(Specification.where(null), PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(3);
    }

    @Test
    void findAll_searchByNameCaseInsensitive() {
        Page<Asset> result = repository.findAll(Specification.where(searchSpec("dell")), PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getName()).isEqualTo("Dell OptiPlex 7090");
    }

    @Test
    void findAll_searchBySerialNumber() {
        Page<Asset> result = repository.findAll(Specification.where(searchSpec("SN-APPL")), PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getSerialNumber()).isEqualTo("SN-APPL-002");
    }

    @Test
    void findAll_filterByCategory() {
        Page<Asset> result = repository.findAll(Specification.where(categorySpec(AssetCategory.COMPUTER)), PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getCategory()).isEqualTo(AssetCategory.COMPUTER);
    }

    @Test
    void findAll_filterByStatus() {
        Page<Asset> result = repository.findAll(Specification.where(statusSpec(AssetStatus.IN_USE)), PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(2);
    }

    @Test
    void findAll_combinedFilters() {
        Specification<Asset> spec = Specification.where(statusSpec(AssetStatus.IN_USE));
        Page<Asset> result = repository.findAll(spec, PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(2);

        spec = Specification.where(searchSpec("dell")).and(categorySpec(AssetCategory.COMPUTER)).and(statusSpec(AssetStatus.IN_USE));
        result = repository.findAll(spec, PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(1);
    }

    @Test
    void existsBySerialNumber_returnsTrueWhenExists() {
        assertThat(repository.existsBySerialNumber("SN-DELL-001")).isTrue();
    }

    @Test
    void existsBySerialNumber_returnsFalseWhenNotExists() {
        assertThat(repository.existsBySerialNumber("SN-XXX-999")).isFalse();
    }

    @Test
    void existsBySerialNumberAndIdNot_returnsTrueWhenBelongsToAnother() {
        Asset dell = repository.findAll().stream()
                .filter(a -> a.getSerialNumber().equals("SN-DELL-001"))
                .findFirst().orElseThrow();

        Asset macbook = repository.findAll().stream()
                .filter(a -> a.getSerialNumber().equals("SN-APPL-002"))
                .findFirst().orElseThrow();

        assertThat(repository.existsBySerialNumberAndIdNot("SN-DELL-001", macbook.getId())).isTrue();
    }

    @Test
    void existsBySerialNumberAndIdNot_returnsFalseWhenBelongsToSame() {
        Asset dell = repository.findAll().stream()
                .filter(a -> a.getSerialNumber().equals("SN-DELL-001"))
                .findFirst().orElseThrow();

        assertThat(repository.existsBySerialNumberAndIdNot("SN-DELL-001", dell.getId())).isFalse();
    }
}

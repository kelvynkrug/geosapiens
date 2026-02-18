package com.geosapiens.assets.infrastructure.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.geosapiens.assets.application.dto.AssetRequest;
import com.geosapiens.assets.domain.model.AssetCategory;
import com.geosapiens.assets.domain.model.AssetStatus;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.http.MediaType;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.web.servlet.MockMvc;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.time.LocalDate;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Testcontainers
@Sql(statements = {
        "DELETE FROM assets",
        """
        INSERT INTO assets (id, name, serial_number, acquisition_date, category, status, created_at, updated_at) VALUES
        (1, 'Dell OptiPlex 7090', 'SN-DELL-001', '2024-01-15', 'COMPUTER', 'IN_USE', NOW(), NOW()),
        (2, 'MacBook Pro 14"', 'SN-APPL-002', '2024-02-20', 'NOTEBOOK', 'AVAILABLE', NOW(), NOW()),
        (3, 'LG UltraWide 34"', 'SN-LG-003', '2023-06-10', 'MONITOR', 'IN_USE', NOW(), NOW()),
        (4, 'Logitech MX Keys', 'SN-LOGI-004', '2023-08-01', 'PERIPHERAL', 'MAINTENANCE', NOW(), NOW()),
        (5, 'HP ProDesk 400', 'SN-HP-005', '2022-12-05', 'COMPUTER', 'AVAILABLE', NOW(), NOW())
        """
}, executionPhase = Sql.ExecutionPhase.BEFORE_TEST_METHOD)
class AssetControllerTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void findAll_returnsPageWithAssets() throws Exception {
        mockMvc.perform(get("/api/v1/assets"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(5)))
                .andExpect(jsonPath("$.totalElements").value(5));
    }

    @Test
    void findAll_searchFiltersByName() throws Exception {
        mockMvc.perform(get("/api/v1/assets").param("search", "dell"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(1)))
                .andExpect(jsonPath("$.content[0].name").value("Dell OptiPlex 7090"));
    }

    @Test
    void findAll_filtersByCategory() throws Exception {
        mockMvc.perform(get("/api/v1/assets").param("category", "COMPUTER"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(2)));
    }

    @Test
    void findAll_filtersByStatus() throws Exception {
        mockMvc.perform(get("/api/v1/assets").param("status", "AVAILABLE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(2)));
    }

    @Test
    void findAll_paginationWorks() throws Exception {
        mockMvc.perform(get("/api/v1/assets").param("size", "2").param("page", "0"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(2)))
                .andExpect(jsonPath("$.totalElements").value(5))
                .andExpect(jsonPath("$.totalPages").value(3));
    }

    @Test
    void findAll_sortingWorks() throws Exception {
        mockMvc.perform(get("/api/v1/assets").param("sort", "name,desc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].name").value("MacBook Pro 14\""));
    }

    @Test
    void findById_returnsAsset() throws Exception {
        mockMvc.perform(get("/api/v1/assets/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Dell OptiPlex 7090"));
    }

    @Test
    void findById_returns404WhenNotFound() throws Exception {
        mockMvc.perform(get("/api/v1/assets/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message", containsString("999")));
    }

    @Test
    void create_returns201WithValidBody() throws Exception {
        AssetRequest request = new AssetRequest(
                "Novo Monitor", "SN-NEW-100", LocalDate.of(2024, 6, 1),
                AssetCategory.MONITOR, AssetStatus.AVAILABLE
        );

        mockMvc.perform(post("/api/v1/assets")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Novo Monitor"))
                .andExpect(jsonPath("$.serialNumber").value("SN-NEW-100"))
                .andExpect(header().exists("Location"));
    }

    @Test
    void create_returns400WithInvalidBody() throws Exception {
        AssetRequest request = new AssetRequest("", "", null, null, null);

        mockMvc.perform(post("/api/v1/assets")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.name").exists())
                .andExpect(jsonPath("$.fieldErrors.serialNumber").exists())
                .andExpect(jsonPath("$.fieldErrors.acquisitionDate").exists())
                .andExpect(jsonPath("$.fieldErrors.category").exists())
                .andExpect(jsonPath("$.fieldErrors.status").exists());
    }

    @Test
    void create_returns422WithDuplicateSerial() throws Exception {
        AssetRequest request = new AssetRequest(
                "Duplicate Asset", "SN-DELL-001", LocalDate.of(2024, 6, 1),
                AssetCategory.COMPUTER, AssetStatus.AVAILABLE
        );

        mockMvc.perform(post("/api/v1/assets")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnprocessableEntity())
                .andExpect(jsonPath("$.fieldErrors.serialNumber").exists());
    }

    @Test
    void update_returns200() throws Exception {
        AssetRequest request = new AssetRequest(
                "Dell OptiPlex Atualizado", "SN-DELL-001", LocalDate.of(2024, 1, 15),
                AssetCategory.COMPUTER, AssetStatus.MAINTENANCE
        );

        mockMvc.perform(put("/api/v1/assets/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Dell OptiPlex Atualizado"))
                .andExpect(jsonPath("$.status").value("MAINTENANCE"));
    }

    @Test
    void update_returns404WhenNotFound() throws Exception {
        AssetRequest request = new AssetRequest(
                "Inexistente", "SN-XXX-999", LocalDate.of(2024, 1, 1),
                AssetCategory.COMPUTER, AssetStatus.AVAILABLE
        );

        mockMvc.perform(put("/api/v1/assets/999")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isNotFound());
    }

    @Test
    void update_returns400WithInvalidBody() throws Exception {
        AssetRequest request = new AssetRequest("", "", null, null, null);

        mockMvc.perform(put("/api/v1/assets/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors").isNotEmpty());
    }

    @Test
    void delete_returns204() throws Exception {
        mockMvc.perform(delete("/api/v1/assets/1"))
                .andExpect(status().isNoContent());
    }

    @Test
    void delete_returns404WhenNotFound() throws Exception {
        mockMvc.perform(delete("/api/v1/assets/999"))
                .andExpect(status().isNotFound());
    }
}

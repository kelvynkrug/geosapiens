package com.geosapiens.assets.application.dto;

import com.geosapiens.assets.domain.model.AssetCategory;
import com.geosapiens.assets.domain.model.AssetStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record AssetRequest(
        @NotBlank(message = "Nome é obrigatório")
        @Size(min = 3, max = 100, message = "Nome deve ter entre 3 e 100 caracteres")
        String name,

        @NotBlank(message = "Número de série é obrigatório")
        @Size(min = 3, max = 50, message = "Número de série deve ter entre 3 e 50 caracteres")
        String serialNumber,

        @NotNull(message = "Data de aquisição é obrigatória")
        @PastOrPresent(message = "Data de aquisição não pode ser futura")
        LocalDate acquisitionDate,

        @NotNull(message = "Categoria é obrigatória")
        AssetCategory category,

        @NotNull(message = "Status é obrigatório")
        AssetStatus status
) {}

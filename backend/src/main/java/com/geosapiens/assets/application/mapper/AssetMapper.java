package com.geosapiens.assets.application.mapper;

import com.geosapiens.assets.application.dto.AssetRequest;
import com.geosapiens.assets.application.dto.AssetResponse;
import com.geosapiens.assets.domain.model.Asset;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.springframework.data.domain.Page;

@Mapper(componentModel = "spring")
public interface AssetMapper {

    Asset toEntity(AssetRequest request);

    AssetResponse toResponse(Asset entity);

    void updateEntity(AssetRequest request, @MappingTarget Asset entity);

    default Page<AssetResponse> toResponsePage(Page<Asset> page) {
        return page.map(this::toResponse);
    }
}

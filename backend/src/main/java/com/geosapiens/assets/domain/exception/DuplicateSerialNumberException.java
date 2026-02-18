package com.geosapiens.assets.domain.exception;

public class DuplicateSerialNumberException extends RuntimeException {
    public DuplicateSerialNumberException(String serialNumber) {
        super("Número de série '" + serialNumber + "' já cadastrado");
    }
}

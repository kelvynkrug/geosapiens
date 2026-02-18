package com.geosapiens.assets.infrastructure.config;

import com.geosapiens.assets.domain.exception.DuplicateSerialNumberException;
import com.geosapiens.assets.domain.exception.ResourceNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = ex.getBindingResult()
                .getFieldErrors()
                .stream()
                .collect(Collectors.toMap(
                        FieldError::getField,
                        fieldError -> Optional.ofNullable(fieldError.getDefaultMessage()).orElse("Inválido"),
                        (existingMessage, duplicateMessage) -> existingMessage
                ));

        ErrorResponse errorResponse = new ErrorResponse(400, "Validation Error", "Erro de validação", fieldErrors);
        return ResponseEntity.badRequest().body(errorResponse);
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        ErrorResponse errorResponse = new ErrorResponse(404, "Not Found", ex.getMessage());
        return ResponseEntity.status(404).body(errorResponse);
    }

    @ExceptionHandler(DuplicateSerialNumberException.class)
    public ResponseEntity<ErrorResponse> handleDuplicate(DuplicateSerialNumberException ex) {
        Map<String, String> fieldErrors = Map.of("serialNumber", ex.getMessage());
        ErrorResponse errorResponse = new ErrorResponse(422, "Unprocessable Entity", ex.getMessage(), fieldErrors);
        return ResponseEntity.status(422).body(errorResponse);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneric(Exception ex) {
        log.error("Erro não tratado", ex);
        ErrorResponse errorResponse = new ErrorResponse(500, "Internal Server Error", "Erro interno do servidor");
        return ResponseEntity.status(500).body(errorResponse);
    }
}

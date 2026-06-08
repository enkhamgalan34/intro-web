package com.amgaa.introweb.common.exception;

import lombok.Getter;

/** Thrown for business-rule violations; carries a machine code + message. */
@Getter
public class BusinessException extends RuntimeException {
    private final String code;

    public BusinessException(String code, String message) {
        super(message);
        this.code = code;
    }
}

package com.amgaa.introweb.modules.auth;

import com.amgaa.introweb.common.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/web/auth/login")
    public ApiResponse<Map<String, Object>> login(@Valid @RequestBody LoginRequest body) {
        return ApiResponse.ok(authService.login(body));
    }
}

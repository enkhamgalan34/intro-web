package com.amgaa.introweb.modules.auth;

import com.amgaa.introweb.common.exception.BusinessException;
import com.amgaa.introweb.common.security.JwtUtil;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class AuthService {

    private final AuthMapper authMapper;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(AuthMapper authMapper, JwtUtil jwtUtil) {
        this.authMapper = authMapper;
        this.jwtUtil = jwtUtil;
    }

    public Map<String, Object> login(LoginRequest request) {
        AdminUserModel user = authMapper.findByUsername(request.getUsername());
        if (user == null || !passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new BusinessException("INVALID_CREDENTIALS", "Invalid username or password");
        }
        String token = jwtUtil.generateToken(user.getUsername());
        return Map.of(
                "token", token,
                "username", user.getUsername(),
                "displayName", user.getDisplayName() == null ? user.getUsername() : user.getDisplayName()
        );
    }

    /** Helper to generate a BCrypt hash when seeding an admin user. */
    public String hash(String raw) {
        return passwordEncoder.encode(raw);
    }
}

package com.patilgreen.society.dto;

public class AuthResponse {

    private String token;
    private String role;
    private Long id;
    private String name;
    private String loginId;

    public AuthResponse() {}

    public AuthResponse(String token, String role, Long id, String name, String loginId) {
        this.token = token;
        this.role = role;
        this.id = id;
        this.name = name;
        this.loginId = loginId;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getLoginId() { return loginId; }
    public void setLoginId(String loginId) { this.loginId = loginId; }
}

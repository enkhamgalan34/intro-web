package com.amgaa.introweb.modules.auth;

import com.amgaa.introweb.common.model.BaseModel;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminUserModel extends BaseModel {
    private Long seq;
    private String username;
    private String passwordHash;
    private String displayName;
}

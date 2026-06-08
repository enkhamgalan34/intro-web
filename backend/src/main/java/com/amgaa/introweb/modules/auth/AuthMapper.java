package com.amgaa.introweb.modules.auth;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface AuthMapper {
    AdminUserModel findByUsername(@Param("username") String username);
}

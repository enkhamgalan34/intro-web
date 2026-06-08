package com.amgaa.introweb.modules.contact;

import com.amgaa.introweb.common.model.BaseModel;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

/** Contact-form submission (a lead). */
@Getter
@Setter
public class ContactModel extends BaseModel {
    private Long seq;

    @NotBlank(message = "name is required")
    @Size(max = 100)
    private String name;

    @NotBlank(message = "email is required")
    @Email(message = "email is invalid")
    private String email;

    @Size(max = 150)
    private String company;

    @Size(max = 50)
    private String budget;

    @NotBlank(message = "message is required")
    private String message;

    private String locale = "en";
    private String readYn = "N";
}

package com.amgaa.introweb.modules.contact;

import com.amgaa.introweb.common.dto.ApiResponse;
import com.amgaa.introweb.common.dto.PageRequest;
import com.amgaa.introweb.common.dto.PageResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    /** Public: contact form submit. */
    @PostMapping("/web/contact")
    public ApiResponse<Void> submit(@Valid @RequestBody ContactModel body) {
        contactService.submit(body);
        return ApiResponse.ok(null, "Thanks — your message was received.");
    }

    // ----- Admin (JWT) -----

    @GetMapping("/web/admin/contact/list")
    public ApiResponse<PageResponse<ContactModel>> list(PageRequest pageRequest) {
        return ApiResponse.ok(contactService.getList(pageRequest));
    }

    @PostMapping("/web/admin/contact/{seq}/read")
    public ApiResponse<Void> markRead(@PathVariable Long seq) {
        contactService.markRead(seq);
        return ApiResponse.ok(null, "Marked read");
    }
}

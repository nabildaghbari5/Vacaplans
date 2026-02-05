package com.vacaplans.authController;

import com.vacaplans.model.User;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.mail.MessagingException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.management.relation.RoleNotFoundException;
import java.io.IOException;
import java.util.Arrays;

// test
@RestController
@RequestMapping("api/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService service;



    @PostMapping("authenticate")
    public ResponseEntity<AuthenticationResponse> authenticate(
            @RequestBody @Valid AuthenticationRequest request ,
            HttpServletResponse response

    ){
        return ResponseEntity.ok(service.authenticate(request , response));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthenticationResponse> refreshToken(
            HttpServletRequest request,
            HttpServletResponse response
    ) throws IOException {
        Cookie[] cookies = request.getCookies();

        if (cookies == null) {
            System.out.println("🚨 Aucun cookie trouvé !");
        }
        return  ResponseEntity.ok(service.refreshToken(request, response));
    }


    @PostMapping("/password-reset-request")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public ResponseEntity<?> resetPasswordRequest(@RequestBody PasswordResetRequest passwordResetRequest) throws MessagingException {
        service.resetPasswordRequest(passwordResetRequest);
        return ResponseEntity.accepted().build();
    }


    @PatchMapping("/password-reset/{token}")
    public void resetPassword(@PathVariable String token ,@RequestBody PasswordResetRequest passwordResetRequest){
        service.resetPassword(token, passwordResetRequest);
    }









}

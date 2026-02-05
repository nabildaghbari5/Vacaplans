package com.vacaplans.service;

import com.vacaplans.authController.ChangePasswordRequest;
import com.vacaplans.model.User;

import java.security.Principal;

public interface UserService {
    User update(Integer id, User user);
    User findById(Integer id);
    void changePassword(ChangePasswordRequest request, Principal connectedUser);

    void createPasswordResetTokenForUser(User user, String passwordResetToken);


}
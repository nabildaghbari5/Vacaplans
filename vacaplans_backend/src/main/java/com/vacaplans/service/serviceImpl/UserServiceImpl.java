package com.vacaplans.service.serviceImpl;


import com.vacaplans.authController.ChangePasswordRequest;
import com.vacaplans.model.User;
import com.vacaplans.repository.UserRepository;
import com.vacaplans.service.UserService;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityNotFoundException;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.TypedQuery;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.security.Principal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;




    @Override
    public User update(Integer id, User user) {
        return null;
    }

    @Override
    public User findById(Integer id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found by id " + id));

        return user ;
    }

    @Override
    public void changePassword(ChangePasswordRequest request, Principal connectedUser) {

    }

    @Override
    public void createPasswordResetTokenForUser(User user, String passwordResetToken) {

    }


}
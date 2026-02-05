package com.vacaplans.authController;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmailRequest {

    private String email ;
    private String fullName;
    private String password;
    private String telephone;
    private String fonction ;
}

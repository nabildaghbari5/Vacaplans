package com.vacaplans.checkout;

import lombok.Data;

@Data
public class Purchase {

    private Integer clientId;

    public  void  main(Integer id) {
        this.clientId=id;
        System.out.println(clientId);
    }
}

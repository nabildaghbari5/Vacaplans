package com.vacaplans.checkout;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PaymentIntentResponse {
    private String clientSecret;
    private Long amount;
    private String currency;

    // Pour les erreurs
    public PaymentIntentResponse(String errorMessage) {
        this.clientSecret = null;
        this.amount = null;
        this.currency = errorMessage; // on stocke le msg ici, ou tu peux créer un champ "error"
    }
}

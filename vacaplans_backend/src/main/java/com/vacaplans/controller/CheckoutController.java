package com.vacaplans.controller;

import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.vacaplans.checkout.PaymentInfo;
import com.vacaplans.checkout.PaymentIntentResponse;
import com.vacaplans.checkout.Purchase;
import com.vacaplans.checkout.PurchaseResponse;
import com.vacaplans.service.CheckoutService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/checkout")
@RequiredArgsConstructor
@Slf4j
public class CheckoutController {

    private final CheckoutService checkoutService ;

    /**
     * Crée un PaymentIntent Stripe en fonction des informations fournies
     * @param paymentInfo : informations nécessaires (montant, devise, email du client)
     * @return clientSecret et autres infos utiles pour le frontend
     */
    @PostMapping("/payment-intent")
    public ResponseEntity<PaymentIntentResponse> createPaymentIntent(
            @Valid @RequestBody PaymentInfo paymentInfo) {
        try {
            PaymentIntent paymentIntent = checkoutService.createPaymentIntent(paymentInfo);

            // On retourne seulement ce dont le frontend a besoin
            PaymentIntentResponse response = new PaymentIntentResponse(
                    paymentIntent.getClientSecret(),
                    paymentIntent.getAmount(),
                    paymentIntent.getCurrency()
            );

            return ResponseEntity.ok(response);

        } catch (StripeException e) {
            log.error("Erreur Stripe lors de la création du PaymentIntent", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new PaymentIntentResponse("Erreur: impossible de créer le paiement"));
        }
    }

    @PostMapping("/purchase")
    public ResponseEntity<PurchaseResponse>  checkout(@Valid @RequestBody Purchase purchase) {
        //PurchaseResponse response = checkoutService.pay(purchase);
           return null;
    }

 }

package com.vacaplans.service.serviceImpl;

import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.vacaplans.checkout.PaymentInfo;
import com.vacaplans.service.CheckoutService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Slf4j
public class CheckoutServiceImpl implements CheckoutService {


    private final String secretKey;

    public CheckoutServiceImpl(@Value("${stripe.secret-key}") String secretKey) {
        this.secretKey = secretKey;
        Stripe.apiKey = secretKey;
        log.info("Stripe API key initialized successfully");
    }


    @Override
    public PaymentIntent createPaymentIntent(PaymentInfo paymentInfo) throws StripeException {
        Map<String, Object> params = new HashMap<>();
        params.put("amount", paymentInfo.getAmount()); // Montant en cents
        params.put("currency", paymentInfo.getCurrency());
        // Stripe affichera tous les moyens activés dans ton Dashboard
        params.put("payment_method_types", List.of(
                "card",
                "klarna",
                "afterpay_clearpay",
                "cashapp",
                "sepa_debit",
                "ideal",
                "bancontact"
        ));
        params.put("description", "Paiement BeWise 2024");
        params.put("receipt_email", paymentInfo.getReceiptEmail());
        log.info("Création du PaymentIntent Stripe avec params: {}", params);
        return PaymentIntent.create(params);
    }




}

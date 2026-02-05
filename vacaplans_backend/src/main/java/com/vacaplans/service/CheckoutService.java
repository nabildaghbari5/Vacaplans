package com.vacaplans.service;

import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.vacaplans.checkout.PaymentInfo;
import com.vacaplans.checkout.Purchase;
import com.vacaplans.checkout.PurchaseResponse;
import jakarta.transaction.Transactional;

public interface CheckoutService {
    PaymentIntent createPaymentIntent(PaymentInfo paymentInfo) throws StripeException;



}

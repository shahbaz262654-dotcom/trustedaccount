import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import axios from "axios";
import * as cors from "cors";
import * as crypto from "crypto";

admin.initializeApp();
const db = admin.firestore();
const corsHandler = cors({ origin: true });

// Binance Pay Configuration (To be moved to env vars)
// const BINANCE_API_KEY = process.env.BINANCE_API_KEY;
// const BINANCE_SECRET_KEY = process.env.BINANCE_SECRET_KEY;
// const BINANCE_BASE_URL = "https://bpay.binanceapi.com";

export const createPayment = functions.https.onRequest((req, res) => {
    corsHandler(req, res, async () => {
        if (req.method !== 'POST') {
            res.status(405).send('Method Not Allowed');
            return;
        }

        try {
            const { accountId } = req.body;

            // 1. Fetch account details from Firestore
            const accountDoc = await db.collection("marketplaceAccounts").doc(accountId).get();
            if (!accountDoc.exists) {
                // Check trending
                const trendingDoc = await db.collection("trendingAccounts").doc(accountId).get();
                if (!trendingDoc.exists) {
                    res.status(404).json({ error: "Account not found" });
                    return;
                }
            }

            // Placeholder for Binance Pay Logic
            // 2. Create Order in Binance

            res.json({
                message: "Payment creation initiated",
                mockUrl: "https://testnet.binance.org/pay/checkout/mock",
                accountId
            });

        } catch (error) {
            console.error("Payment Error:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    });
});

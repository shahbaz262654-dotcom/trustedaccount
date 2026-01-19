import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";

export const seedDatabase = async () => {
    const trendingAccounts = [
        {
            platform: "Amazon Buyer",
            platformType: "amazon-buyer", // Fixed typo in previous data if any
            icon: "📦",
            gradient: "from-blue-500 to-cyan-600",
            createdDate: "March 2022",
            ageInMonths: 46,
            emailIncluded: true,
            orderHistory: "127 Orders",
            price: 599,
            rating: 4.9,
            verified: true,
            badge: "Hot",
            trending: true,
            description: "High quality aged buyer account with organic order history.",
            healthStatus: "Excellent",
            previousActivity: true,
            accountType: "Personal",
            country: "USA",
            accountAge: "March 2022",
            riskLevel: "Low"
        },
        {
            platform: "Amazon Seller Central",
            platformType: "amazon-seller",
            icon: "🏪",
            gradient: "from-orange-500 to-yellow-600",
            createdDate: "January 2021",
            ageInMonths: 60,
            emailIncluded: true,
            orderHistory: "Fresh Account",
            price: 3499,
            rating: 5.0,
            verified: true,
            badge: "Premium",
            trending: true,
            description: "Aged seller account ready for listing. No previous violations.",
            healthStatus: "Excellent",
            previousActivity: false,
            accountType: "Business",
            country: "USA",
            accountAge: "January 2021",
            riskLevel: "Low"
        },
        {
            platform: "eBay Buyer",
            platformType: "ebay",
            icon: "🔨",
            gradient: "from-red-500 to-pink-600",
            createdDate: "June 2021",
            ageInMonths: 55,
            emailIncluded: true,
            orderHistory: "89 Orders",
            price: 449,
            rating: 4.8,
            verified: true,
            badge: "Best Value",
            trending: true,
            description: "Active buyer account with positive feedback score.",
            healthStatus: "Good",
            previousActivity: true,
            accountType: "Personal",
            country: "UK",
            accountAge: "June 2021",
            riskLevel: "Low"
        },
        {
            platform: "Amazon Buyer",
            platformType: "amazon-buyer",
            icon: "📦",
            gradient: "from-blue-500 to-cyan-600",
            createdDate: "August 2023",
            ageInMonths: 17,
            emailIncluded: true,
            orderHistory: "45 Orders",
            price: 399,
            rating: 4.7,
            verified: true,
            badge: "New",
            trending: true, // It was false in original but in Trending table? Let's keep true if we want it in trending
            description: "Newer account with solid recent activity.",
            healthStatus: "Excellent",
            previousActivity: true,
            accountType: "Personal",
            country: "Germany",
            accountAge: "August 2023",
            riskLevel: "Medium"
        },
        {
            platform: "eBay Seller",
            platformType: "ebay",
            icon: "🔨",
            gradient: "from-red-500 to-pink-600",
            createdDate: "November 2020",
            ageInMonths: 62,
            emailIncluded: true,
            orderHistory: "Fresh Account",
            price: 2299,
            rating: 4.9,
            verified: true,
            badge: "Aged",
            trending: true,
            description: "Aged seller account not yet used for selling. Clean slate.",
            healthStatus: "Excellent",
            previousActivity: false,
            accountType: "Business",
            country: "USA",
            accountAge: "November 2020",
            riskLevel: "Low"
        },
        {
            platform: "Amazon Seller Central",
            platformType: "amazon-seller",
            icon: "🏪",
            gradient: "from-orange-500 to-yellow-600",
            createdDate: "February 2022",
            ageInMonths: 47,
            emailIncluded: true,
            orderHistory: "Fresh Account",
            price: 2899,
            rating: 4.8,
            verified: true,
            badge: "Ready",
            trending: true,
            description: "Verified seller account ready for immediate transfer.",
            healthStatus: "Good",
            previousActivity: false,
            accountType: "Business",
            country: "Canada",
            accountAge: "February 2022",
            riskLevel: "Low"
        },
    ];

    const marketplaceAccounts = [
        {
            platform: "Amazon Buyer",
            platformType: "amazon-buyer",
            createdDate: "February 2020",
            ageInMonths: 70,
            emailIncluded: true,
            orderHistory: "250+ Orders",
            price: 799,
            rating: 5.0,
            verified: true,
            featured: true,
            description: "Premium aged buyer account with extensive history.",
            healthStatus: "Excellent",
            previousActivity: true,
            accountType: "Personal",
            country: "USA",
            accountAge: "February 2020",
            riskLevel: "Low"
        },
        {
            platform: "eBay Seller",
            platformType: "ebay",
            createdDate: "July 2021",
            ageInMonths: 54,
            emailIncluded: true,
            orderHistory: "Fresh Account",
            price: 1999,
            rating: 4.9,
            verified: true,
            description: "Mid-tier seller account, fully verified.",
            healthStatus: "Good",
            previousActivity: false,
            accountType: "Business",
            country: "Australia",
            accountAge: "July 2021",
            riskLevel: "Low"
        },
        {
            platform: "Etsy Shop",
            platformType: "etsy",
            createdDate: "December 2019",
            ageInMonths: 73,
            emailIncluded: true,
            orderHistory: "180 Orders",
            price: 1299,
            rating: 4.8,
            verified: true,
            featured: true,
            description: "Established Etsy shop with initial layout.",
            healthStatus: "Excellent",
            previousActivity: true,
            accountType: "Shop",
            country: "UK",
            accountAge: "December 2019",
            riskLevel: "Low"
        },
    ];

    try {
        console.log("Seeding Trending Accounts...");
        const trendingPromises = trendingAccounts.map(acc =>
            addDoc(collection(db, "trendingAccounts"), acc)
        );

        console.log("Seeding Marketplace Accounts...");
        const marketplacePromises = marketplaceAccounts.map(acc =>
            addDoc(collection(db, "marketplaceAccounts"), acc)
        );

        await Promise.all([...trendingPromises, ...marketplacePromises]);

        console.log("Seeding Complete! Added " + (trendingAccounts.length + marketplaceAccounts.length) + " accounts.");
        return true;
    } catch (error) {
        console.error("Seeding failed:", error);
        return false;
    }
};

"use client";

import { useState } from "react";
import styles from "./Account.module.scss";
import type { ProfileTab } from "./Account Components/accountData";
import AccountHeader from "./Account Components/AccountHeader/AccountHeader";
import ProfileHeaderCard from "./Account Components/ProfileHeaderCard/ProfileHeaderCard";
import UpcomingTripCard from "./Account Components/UpcomingTripCard/UpcomingTripCard";
import WalletSection from "./Account Components/WalletSection/WalletSection";
import BadgesSection from "./Account Components/BadgesSection/BadgesSection";
import WishlistSection from "./Account Components/WishlistSection/WishlistSection";
import AccountSidebar from "./Account Components/AccountSidebar/AccountSidebar";
import AccountFooter from "./Account Components/AccountFooter/AccountFooter";

const Account = () => {
    const [activeTab, setActiveTab] = useState<ProfileTab>("overview");

    return (
        <main className={styles.accountPage} dir="rtl">
            <div>
                <AccountHeader />
                <ProfileHeaderCard activeTab={activeTab} onSelectTab={setActiveTab} />

                <div className={styles.dashboardBody}>
                    <div className={styles.mainColumn}>
                        {(activeTab === "overview" || activeTab === "account") && (
                            <UpcomingTripCard />
                        )}
                        {(activeTab === "overview" || activeTab === "wallet") && (
                            <WalletSection />
                        )}
                        {(activeTab === "overview" || activeTab === "badges") && (
                            <BadgesSection />
                        )}
                        {(activeTab === "overview" || activeTab === "saved") && (
                            <WishlistSection />
                        )}
                    </div>

                    <AccountSidebar activeTab={activeTab} />
                </div>

                <AccountFooter />
            </div>
        </main>
    );
};

export default Account;

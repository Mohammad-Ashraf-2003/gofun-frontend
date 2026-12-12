"use client";

import { useState } from "react";
import styles from "./Account.module.scss";
import type { ProfileTab } from "./Account Components/accountData";
import GoFunHeader from "../../GoFunHeader/GoFunHeader";
import ProfileHeaderCard from "./Account Components/ProfileHeaderCard/ProfileHeaderCard";
import UpcomingTripCard from "./Account Components/UpcomingTripCard/UpcomingTripCard";
import WalletSection from "./Account Components/WalletSection/WalletSection";
import BadgesSection from "./Account Components/BadgesSection/BadgesSection";
import WishlistSection from "./Account Components/WishlistSection/WishlistSection";
import AccountSidebar from "./Account Components/AccountSidebar/AccountSidebar";
import GoFunFooter from "../../GoFunFooter/GoFunFooter";

const Account = () => {
    const [activeTab, setActiveTab] = useState<ProfileTab>("overview");
    const [showProfile, setShowProfile] = useState(true);
    return (
        <main className={styles.accountPage} dir="rtl">
            <div>
                <GoFunHeader showProfile={showProfile} setShowProfile={setShowProfile}/>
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

                <GoFunFooter />
            </div>
        </main>
    );
};

export default Account;

import styles from "./DestinationsAndGovernorates.module.scss";
import GoFunHeader from "../../GoFunHeader/GoFunHeader";
import GoFunFooter from "../../GoFunFooter/GoFunFooter";
import DestinationExplorer from "./DestinationsAndGovernorates Components/DestinationExplorer/DestinationExplorer";

const DestinationsAndGovernorates = () => (
  <main className={styles.pageRoot} dir="rtl">
    <GoFunHeader />
    <DestinationExplorer />
    <GoFunFooter />
  </main>
);

export default DestinationsAndGovernorates;
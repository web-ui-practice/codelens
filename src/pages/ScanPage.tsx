import { Link } from "react-router";
import styles from './ScanPage.module.css';
import Button from '../components/Button/Button';
import ScanProgress from "../components/ScanProgress/ScanProgress";
import StatCard from "../components/StatCard/StatCard";
import FindingCard from "../components/FindingCard/FindingCard";
import { scanPercent, scanSteps } from "../mocks";

function ScanPage () {
    return (
        <>
         <header className={styles.header}>
          <div className={styles.topRow}>
            <nav aria-label="Breadcrumb">
                <ol className={styles.breadcrumbs}>
                    <li className={styles.crumb}><Link className={styles.crumbLink} to='/workspace'>Workspace</Link></li>
                    <li className={styles.crumb}><Link className={styles.crumbLink} to='/acme'>acme</Link></li>
                    <li className={styles.crumb}><Link className={styles.crumbLink} to='/web-platform'>web-platform</Link></li>
                    <li className={`${styles.crumb} ${styles.crumbCurrent}`} aria-current="page">Scan</li>
                </ol>
            </nav>
            <Button variant="secondary">Scan public repo</Button>
          </div>
          <h1 className={styles.title}>Scanning web-platform</h1>
          <p className={styles.subtitle}>main · started 42 seconds ago</p>
         </header>
         <ScanProgress steps={scanSteps} percent={scanPercent}/>
         <div className={styles.stats}>
            <StatCard value="164 / 240" label="Files analyzed"/>
            <StatCard value="11" label="Findings so far"/>
            <StatCard value="00:42" label="Elapsed"/>
            <StatCard value="~$0.08" label="Estimated cost"/>
         </div>
         <section className={styles.findingsSection}>
            <h2 className={styles.sectionTitle}>Findings as they arrive</h2>
            <ul className={styles.findings}>
               <li>
                  <FindingCard
                     title="Image is missing alternative text"
                     location="src/components/ProductCard.tsx:42"
                     severity="high"
                  />
               </li>
               <li>
                  <FindingCard
                     title="Form input needs a visible label"
                     location="src/checkout/AddressForm.tsx:24"
                     severity="medium"
                  />
               </li>
               <li>
                  <FindingCard
                     title="Prefer a named constant over a magic number"
                     location="src/hooks/useCart.ts:52"
                     severity="low"
                  />
               </li>
            </ul>
         </section>
         <Button variant="secondary">Cancel scan</Button>
        </>
    )
}

export default ScanPage;
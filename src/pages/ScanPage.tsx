import { Link } from "react-router";
import styles from './ScanPage.module.css';
import Button from '../components/Button/Button';
import ScanProgress from "../components/ScanProgress/ScanProgress";
import StatCard from "../components/StatCard/StatCard";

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
         <ScanProgress />
         <div className={styles.stats}>
            <StatCard value="164 / 240" label="Files analyzed"/>
            <StatCard value="11" label="Findings so far"/>
            <StatCard value="00:42" label="Elapsed"/>
            <StatCard value="~$0.08" label="Estimated cost"/>
         </div>
        </>
    )
}

export default ScanPage;
import { Link } from "react-router";
import styles from './ScanPage.module.css';

function ScanPage () {
    return (
        <>
         <header className={styles.header}>
            <nav aria-label="Breadcrumb">
                <ol className={styles.breadcrumbs}>
                    <li className={styles.crumb}><Link className={styles.crumbLink} to='/workspace'>Workspace</Link></li>
                    <li className={styles.crumb}><Link className={styles.crumbLink} to='/acme'>acme</Link></li>
                    <li className={styles.crumb}><Link className={styles.crumbLink} to='/web-platform'>web-platform</Link></li>
                    <li className={`${styles.crumb} ${styles.crumbCurrent}`} aria-current="page">Scan</li>
                </ol>
            </nav>
         </header>
        </>
    )
}

export default ScanPage;
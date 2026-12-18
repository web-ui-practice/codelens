import Card from "../Card/Card";
import styles from './ScanProgress.module.css';

function ScanProgress () {
    return (
        <Card>
         <div className={styles.header}>
            <h2 className={styles.title}>Analyzing accessibility</h2>
            <span className={styles.counter}>3 of 6 steps · 45%</span>
         </div>
         <div className={styles.track} role="progressbar" aria-valuenow={45} aria-valuemin={0} aria-valuemax={100}>
            <div className={styles.fill} style={{ width: '45%' }}></div>
         </div>
         <ol className={styles.steps}>
            <li className={`${styles.step} ${styles.done}`}>
               <span className={styles.stepLabel}>Cloning repository</span>
               <span className={styles.stepStatus}>Done</span>
            </li>
            <li className={`${styles.step} ${styles.done}`}>
               <span className={styles.stepLabel}>Indexing files</span>
               <span className={styles.stepStatus}>Done</span>
            </li>
            <li className={`${styles.step} ${styles.inProgress}`}>
               <span className={styles.stepLabel}>Analyzing accessibility</span>
               <span className={styles.stepStatus}>In progress</span>
            </li>
            <li className={`${styles.step} ${styles.waiting}`}>
               <span className={styles.stepLabel}>Best practices</span>
               <span className={styles.stepStatus}>Waiting</span>
            </li>
            <li className={`${styles.step} ${styles.waiting}`}>
               <span className={styles.stepLabel}>Code smells</span>
               <span className={styles.stepStatus}>Waiting</span>
            </li>
            <li className={`${styles.step} ${styles.waiting}`}>
               <span className={styles.stepLabel}>Summarizing</span>
               <span className={styles.stepStatus}>Waiting</span>
            </li>
         </ol>
        </Card>
    )
}

export default ScanProgress;
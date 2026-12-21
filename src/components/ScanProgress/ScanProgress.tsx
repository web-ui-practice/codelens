import Card from "../Card/Card";
import styles from './ScanProgress.module.css';

export type ScanStepProps = {
 id: string; 
 label: string;
 status: 'done' | 'inProgress' | 'waiting';
};

export type ScanProgressProps = {
 steps: ScanStepProps[];
 percent: number;
};

const statusText = {
 done: 'Done',
 inProgress: 'In Progress',
 waiting: 'Waiting',
};

function ScanProgress ({steps, percent}:ScanProgressProps) {

const currentStep = steps.find((step) => step.status === 'inProgress');
const currentStepNumber = steps.findIndex((step) => step.status === 'inProgress')+1;

    return (
        <Card>
         <div className={styles.header}>
            <h2 className={styles.title}>{currentStep?.label}</h2>
            <span className={styles.counter}>{currentStepNumber} of {steps.length} steps · {percent}%</span>
         </div>
         <div className={styles.track} role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <div className={styles.fill} style={{ width: `${percent}%` }}></div>
         </div>
         <ol className={styles.steps}>
            {steps.map((step) => (
               <li key={step.id} className={`${styles.step} ${styles[step.status]}`}>
                  <span className={styles.stepLabel}>{step.label}</span>
                  <span className={styles.stepStatus}>{statusText[step.status]}</span>
               </li>
            ))}
         </ol>
        </Card>
    )
}
export default ScanProgress;
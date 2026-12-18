import Card from '../Card/Card';
import styles from './FindingCard.module.css';

type FindingCardProps = {
  title: string;
  location: string;
  severity: 'high' | 'medium' | 'low';
};

function FindingCard({ title, location, severity }: FindingCardProps) {
  return (
    <Card>
     <div className={styles.row}>
      <div className={styles.info}>
       <h3 className={styles.title}>{title}</h3>
       <code className={styles.location}>{location}</code>
      </div>
       <span className={`${styles.severity} ${styles[severity]}`}>{severity}</span>
     </div>
    </Card>
  )
}

export default FindingCard;
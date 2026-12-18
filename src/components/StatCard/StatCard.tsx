import Card from '../Card/Card';
import styles from './StatCard.module.css';

type StatCardProps = {
  value: string;
  label: string;
};

function StatCard({ value, label }: StatCardProps) {
  return (
    <Card>
        <span className={styles.value}>{value}</span>
        <span className={styles.label}>{label}</span>
    </Card>
  )
}

export default StatCard;
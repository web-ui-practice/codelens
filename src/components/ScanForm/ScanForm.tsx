import Button from '../Button/Button';
import Card from '../Card/Card';
import Input from '../Input/Input';
import styles from './ScanForm.module.css';

type ScanFormProps = {
  title: string;
  placeholder: string;
  hint?: string;
};

function ScanForm({ title, placeholder, hint }: ScanFormProps) {
  return (
    <Card>
      <h2 className={styles.title}>{title}</h2>
      <form className={styles.form}>
        <div className={styles.row}>
          <Input label="GitHub repository URL" id="repo-url" placeholder={placeholder} />
          <Button variant="secondary">Scan repository →</Button>
        </div>
      </form>
      {hint && <p className={styles.hint}>{hint}</p>}
    </Card>
  );
}

export default ScanForm;
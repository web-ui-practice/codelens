import Button from '../Button/Button';
import Card from '../Card/Card';
import Input from '../Input/Input';
import styles from './ScanForm.module.css';
import { useTranslation } from 'react-i18next';

type ScanFormProps = {
  title: string;
  placeholder: string;
  hint?: string;
};

function ScanForm({ title, placeholder, hint }: ScanFormProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <h2 className={styles.title}>{title}</h2>
      <form className={styles.form}>
        <div className={styles.row}>
          <Input label= {t('scanForm.urlLabel')} id="repo-url" placeholder={placeholder} />
          <Button variant="secondary">{t('scanForm.submitButton')}</Button>
        </div>
      </form>
      {hint && <p className={styles.hint}>{hint}</p>}
    </Card>
  );
}

export default ScanForm;
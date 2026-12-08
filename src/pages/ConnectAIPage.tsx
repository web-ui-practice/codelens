import Button from '../components/Button/Button';
import Card from '../components/Card/Card';
import Input from '../components/Input/Input';
import styles from './ConnectAIPage.module.css';
import { useTranslation } from 'react-i18next';

function ConnectAIPage() {
  const { t } = useTranslation();

  return (
    <main className={styles.container}>
      <div className={styles.layout}>
        <section className={styles.intro}>
          <span className={styles.logo}>{'</>'} CodeLens</span>
          <h1 className={styles.title}>
            {t('connectAI.titleLine1')}
            <br />
            {t('connectAI.titleLine2')}
          </h1>
          <p className={styles.subtitle}>
            {t('connectAI.subtitle')}
          </p>
          <ol className={styles.steps}>
            <li>{t('connectAI.stepProvider')}</li>
            <li>{t('connectAI.stepRepository')}</li>
            <li>{t('connectAI.stepResults')}</li>
          </ol>
        </section>

        <Card>
          <h2 className={styles.cardTitle}>{t('connectAI.cardTitle')}</h2>
          <p className={styles.cardText}>
            {t('connectAI.cardText')}
          </p>
          <Button variant="primary" fullWidth>
            {t('connectAI.openRouterButton')}
          </Button>

          <details className={styles.advanced} open>
            <summary className={styles.summary}>{t('connectAI.advancedSummary')}</summary>
            <form className={styles.form}>
              <Input label={t('connectAI.providerLabel')} id="provider" placeholder="OpenRouter" />
              <Input label={t('connectAI.apiKeyLabel')} id="api-key" type="password" placeholder="sk-..." />
              <p className={styles.hint}>
                {t('connectAI.keyHint')}
              </p>
              <Button variant="secondary" fullWidth>
                {t('connectAI.saveButton')}
              </Button>
            </form>
          </details>

          <div className={styles.cost}>
            <span>{t('connectAI.costLabel')}</span>
            <span>~$0.08</span>
          </div>
        </Card>
      </div>
    </main>
  );
}

export default ConnectAIPage;
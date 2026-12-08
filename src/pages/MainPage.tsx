import styles from './MainPage.module.css';
import Button from '../components/Button/Button';
import { useNavigate } from 'react-router';
import Card from '../components/Card/Card';
import ScanForm from '../components/ScanForm/ScanForm';
import { useTranslation } from 'react-i18next';

const codeLines = [
  { number: 40, code: '<article className="product">' },
  { number: 41, code: '  <h2>{product.name}</h2>' },
  { number: 42, code: '  <img src={product.image} />', highlighted: true },
  { number: 43, code: '</article>' },
];

function MainPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <span className={styles.logo}>&lt;/&gt; CodeLens</span>
        <div className={styles.langSwitch}>
          <Button
            variant={i18n.language === 'uk' ? 'primary' : 'secondary'}
            onClick={() => i18n.changeLanguage('uk')}
          >
            UA
          </Button>
          <Button
            variant={i18n.language === 'en' ? 'primary' : 'secondary'}
            onClick={() => i18n.changeLanguage('en')}
          >
            EN
          </Button>
        </div>
        <p className={styles.tagline}>{t('mainPage.tagline')}</p>
      </header>

      <section className={styles.hero}>
        <span className={styles.badge}>{t('mainPage.badge')}</span>
        <h1 className={styles.title}>{t('mainPage.title')}</h1>
        <p className={styles.subtitle}>{t('mainPage.subtitle')}</p>

        <div className={styles.cta}>
          <Button variant="primary" onClick={() => navigate('/connect-ai')}>
            {t('mainPage.signInButton')}
          </Button>
          <p className={styles.note}>{t('mainPage.accessNote')}</p>
        </div>
      </section>

      <div className={styles.scanCard}>
        <ScanForm
          title={t('mainPage.scanTitle')}
          placeholder="https://github.com/acme/web-platform"
          hint={t('mainPage.scanHint')}
        />
      </div>

      <div className={styles.previewCard}>
        <Card>
          <p className={styles.eyebrow}>{t('mainPage.previewEyebrow')}</p>
          <div className={styles.previewGrid}>
            <pre className={styles.codeBlock}>
              {codeLines.map((line) => (
                <div
                  key={line.number}
                  className={`${styles.line} ${line.highlighted ? styles.highlighted : ''}`}
                >
                  <span className={styles.lineNumber}>{line.number}</span>
                  <span>{line.code}</span>
                </div>
              ))}
            </pre>
            <div className={styles.finding}>
              <p className={styles.meta}>
                <span className={styles.severity}>{t('mainPage.severity')}</span>
                {t('mainPage.findingMeta')}
              </p>
              <h3 className={styles.findingTitle}>{t('mainPage.findingTitle')}</h3>
              <p className={styles.findingText}>{t('mainPage.findingText')}</p>
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}

export default MainPage;

import Button from '../components/Button/Button';
import Card from '../components/Card/Card';
import Input from '../components/Input/Input';
import styles from './ConnectAIPage.module.css';

function ConnectAIPage() {
  return (
    <main className={styles.container}>
      <div className={styles.layout}>
        <section className={styles.intro}>
          <span className={styles.logo}>{'</>'} CodeLens</span>
          <h1 className={styles.title}>
            A second pair of eyes.
            <br />
            Your choice of AI.
          </h1>
          <p className={styles.subtitle}>
            Connect a provider to scan your repositories and get clear, actionable insights.
          </p>
          <ol className={styles.steps}>
            <li>Connect a provider</li>
            <li>Choose a repository</li>
            <li>Get a clear picture</li>
          </ol>
        </section>

        <Card>
          <h2 className={styles.cardTitle}>Connect your AI</h2>
          <p className={styles.cardText}>
            Sign in with OpenRouter. You stay in control of models and spend limits.
          </p>
          <Button variant="primary" fullWidth>
            Connect with OpenRouter
          </Button>

          <details className={styles.advanced} open>
            <summary className={styles.summary}>Advanced: use your own API key</summary>
            <form className={styles.form}>
              <Input label="Provider" id="provider" placeholder="OpenRouter" />
              <Input label="API key" id="api-key" type="password" placeholder="sk-..." />
              <p className={styles.hint}>
                Stored encrypted and never shown again. Revoke it any time in Settings.
              </p>
              <Button variant="secondary" fullWidth>
                Save and continue
              </Button>
            </form>
          </details>

          <div className={styles.cost}>
            <span>Estimated cost per scan</span>
            <span>~$0.08</span>
          </div>
        </Card>
      </div>
    </main>
  );
}

export default ConnectAIPage;
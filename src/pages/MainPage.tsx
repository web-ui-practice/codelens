import styles from './MainPage.module.css';
import Button from '../components/Button/Button';
import { useNavigate } from 'react-router';
import Card from '../components/Card/Card';
import Input from '../components/Input/Input';

const codeLines = [
  { number: 40, code: '<article className="product">' },
  { number: 41, code: '  <h2>{product.name}</h2>' },
  { number: 42, code: '  <img src={product.image} />', highlighted: true },
  { number: 43, code: '</article>' },
];

function MainPage() {
  const navigate = useNavigate();
  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <span className={styles.logo}>&lt;/&gt; CodeLens</span>
        <p className={styles.tagline}>Built for thoughtful teams</p>
      </header>

      <section className={styles.hero}>
        <span className={styles.badge}>Your code, with a clearer view</span>
        <h1 className={styles.title}>Ship with confidence. Not blind spots.</h1>
        <p className={styles.subtitle}>
          Find accessibility issues, code smells, and better ways forward. One repository, one
          thoughtful AI scan.
        </p>

        <div className={styles.cta}>
          <Button variant="primary" onClick={() => navigate('/connect-ai')}>
            Continue with GitHub →
          </Button>
          <p className={styles.note}>Read-only access. Your code stays yours.</p>
        </div>
      </section>

      <div className={styles.scanCard}>
        <Card>
          <h2 className={styles.cardTitle}>Just looking? Scan a public repo.</h2>

          <form className={styles.scanForm}>
            <label htmlFor="repo-url" className={styles.label}>
              GitHub repository URL
            </label>
            <div className={styles.scanRow}>
              <Input
                label="GitHub repository URL"
                id="repo-url"
                placeholder="https://github.com/acme/web-platform"
              />
              <Button variant="secondary">Scan repository →</Button>
            </div>
          </form>

          <p className={styles.hint}>
            Connect your AI provider before your first scan. No code is stored after analysis.
          </p>
        </Card>
      </div>

      <div className={styles.previewCard}>
       <Card>
         <p className={styles.eyebrow}>From blind spot to next step</p>
         <div className={styles.previewGrid}>
           <pre className={styles.codeBlock}>
             {codeLines.map((line) => (
               <div key={line.number} 
               className={`${styles.line} ${line.highlighted ? styles.highlighted : ''}`}>
                 <span className={styles.lineNumber}>{line.number}</span>
                 <span>{line.code}</span>
               </div>
             ))}
           </pre>
           <div className={styles.finding}>
             <p className={styles.meta}> 
              <span className={styles.severity}>High</span>
              · Accessibility · High confidence
             </p>
             <h3 className={styles.findingTitle}>An image deserves a description.</h3>
             <p className={styles.findingText}>
               Add descriptive alternative text so screen readers can tell the whole story.
             </p>
           </div>
         </div>
       </Card>
      </div>
    </main>
  );
}

export default MainPage;

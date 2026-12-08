import Button from '../components/Button/Button';
import Input from '../components/Input/Input';
import ScanForm from '../components/ScanForm/ScanForm';
import styles from './ChooseRepoPage.module.css';
import { useState } from 'react';
import Card from '../components/Card/Card';
import { useTranslation } from 'react-i18next';

const repos = [
  {
    id: 'web-platform',
    owner: 'acme',
    name: 'web-platform',
    stack: 'React, TypeScript',
    updated: 'Updated 2 hours ago',
    score: 82,
  },
  {
    id: 'design-system',
    owner: 'acme',
    name: 'design-system',
    stack: 'React, Storybook',
    updated: 'Updated yesterday',
    score: 94,
  },
  {
    id: 'api-service',
    owner: 'acme',
    name: 'api-service',
    stack: 'Node, TypeScript',
    updated: 'Updated 3 days ago',
    score: 71,
  },
];

function ChooseRepoPage() {
  const { t } = useTranslation();
  const [selectedRepoId, setSelectedRepoId] = useState('web-platform');
  const [search, setSearch] = useState('');
  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>{t('chooseRepo.title')}</h1>
      <p className={styles.subtitle}>{t('chooseRepo.subtitle')}</p>
      <div className={styles.search}>
        <Input
          label={t('chooseRepo.searchLabel')}
          placeholder={t('chooseRepo.searchPlaceholder')}
          id="repo-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {filteredRepos.length === 0 ? (
        <div className={styles.empty}>
          <Card>
            <div className={styles.emptyInner}>
              <h2 className={styles.emptyTitle}>{t('chooseRepo.emptyTitle')}</h2>
              <p className={styles.emptyText}>{t('chooseRepo.emptyText')}</p>
              <Button variant="primary">{t('chooseRepo.emptyButton')}</Button>
            </div>
          </Card>
        </div>
      ) : (
        <ul className={styles.repoList}>
          {filteredRepos.map((repo) => {
            const isSelected = repo.id === selectedRepoId;
            return (
              <li
                key={repo.id}
                className={`${styles.repoCard} ${isSelected ? styles.selected : ''}`}
              >
                <div>
                  <p className={styles.repoName}>
                    {repo.owner} / {repo.name}
                  </p>
                  <p className={styles.repoMeta}>
                    {repo.stack} · {repo.updated}
                  </p>
                </div>

                <div className={styles.repoActions}>
                  <span className={styles.score}>{repo.score}</span>
                  <Button
                    onClick={() => setSelectedRepoId(repo.id)}
                    variant={isSelected ? 'primary' : 'secondary'}
                  >
                    {t('chooseRepo.selectButton')}
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className={styles.scan}>
        <ScanForm
          title={t('chooseRepo.scanTitle')}
          placeholder="https://github.com/owner/repository"
        />
      </div>
      <div className={styles.footer}>
        <span>{t('chooseRepo.footerSummary')}</span>
        <span>~$0.08</span>
      </div>
    </main>
  );
}

export default ChooseRepoPage;

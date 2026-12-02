import Button from '../components/Button/Button';
import Input from '../components/Input/Input';
import ScanForm from '../components/ScanForm/ScanForm';
import styles from './ChooseRepoPage.module.css';
import { useState } from 'react';
import Card from '../components/Card/Card';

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
  const [selectedRepoId, setSelectedRepoId] = useState('web-platform');
  const [search, setSearch] = useState('');
  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Start with a repository.</h1>
      <p className={styles.subtitle}>
        Connected as your GitHub account. Read-only access to selected repositories.
      </p>
      <div className={styles.search}>
        <Input
          label="Search repositories"
          placeholder="Search your repositories"
          id="repo-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {filteredRepos.length === 0 ? (
        <div className={styles.empty}>
         <Card>
            <div className={styles.emptyInner}>
             <h2 className={styles.emptyTitle}>No repositories connected yet</h2>
             <p className={styles.emptyText}>Choose which GitHub repositories CodeLens can read. You can change this any time.</p>
             <Button variant='primary'>Select repositories on GitHub</Button>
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
                  <p className={styles.repoName}>{repo.owner} / {repo.name}</p>
                  <p className={styles.repoMeta}>{repo.stack} · {repo.updated}</p>
                </div>

                <div className={styles.repoActions}>
                  <span className={styles.score}>{repo.score}</span>
                  <Button
                    onClick={() => setSelectedRepoId(repo.id)}
                    variant={isSelected ? 'primary' : 'secondary'}
                  >
                    Select repository
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className={styles.scan}>
        <ScanForm
          title="Or scan a public repository"
          placeholder="https://github.com/owner/repository"
        />
      </div>
      <div className={styles.footer}>
        <span>web-platform · 240 files · estimated cost</span>
        <span>~$0.08</span>
      </div>
    </main>
  );
}

export default ChooseRepoPage;

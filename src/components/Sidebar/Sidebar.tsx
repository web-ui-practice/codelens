import Input from '../Input/Input';
import { useTranslation } from 'react-i18next';
import { repos, findingsCount } from '../../mocks';
import styles from './Sidebar.module.css';
import { LayoutGrid,List,Sparkles,Clock,SlidersHorizontal,Folder,Search,Plus,CodeXml } from 'lucide-react';

function Sidebar() {
  const { t } = useTranslation();
  return (
    <aside className={styles.sidebar}>
      <span className={styles.logo}><CodeXml size={18} /> CodeLens</span>

      <div className={styles.search}>
        <Search size={16} className={styles.searchIcon} />
        <Input
          id="repo-search"
          placeholder={t('sidebar.sideInput')}
          ariaLabel={t('sidebar.sideInput')}
        />
      </div>

      <nav>
        <ul className={styles.list}>
          <li className={`${styles.item} ${styles.itemActive}`}>
            <span className={styles.itemLabel}>
              <LayoutGrid size={18} />
              {t('sidebar.overview')}
            </span>
          </li>
          <li className={styles.item}>
            <span className={styles.itemLabel}>
              <List size={18} />
              {t('sidebar.findings')}
            </span>
            <span className={`${styles.count} ${styles.countNeutral}`}>{findingsCount}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.itemLabel}>
              <Sparkles size={18} />
              {t('sidebar.askYourRepo')}
            </span>
          </li>
          <li className={styles.item}>
            <span className={styles.itemLabel}>
              <Clock size={18} />
              {t('sidebar.sideHistory')}
            </span>
          </li>
        </ul>
      </nav>

      <section>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{t('sidebar.repositories')}</h2>
          <button className={styles.addButton} aria-label={t('sidebar.addRepository')}>
            <Plus size={18} />
          </button>
        </div>
        <nav>
          <ul className={styles.list}>
            {repos.map((repo) => (
              <li key={repo.id} className={styles.item}>
                <span className={styles.itemLabel}>
                  <Folder size={18} />
                  {repo.name}
                </span>
                <span className={styles.count}>{repo.score}</span>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <div className={styles.footer}>
        <div className={styles.workspace}>
          <span className={styles.workspaceTitle}>{t('sidebar.workspaceTitle')}</span>
          <span className={styles.workspaceText}>{t('sidebar.workspaceText')}</span>
        </div>
        <nav>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemLabel}>
                <SlidersHorizontal size={18} />
                {t('sidebar.settings')}
              </span>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;

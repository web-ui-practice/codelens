import Input from '../Input/Input';
import { useTranslation } from 'react-i18next';
import { repos } from '../../mocks';

function Sidebar() {
  const { t } = useTranslation();
  return (
    <aside>
      <span>&lt;/&gt; CodeLens</span>
      <Input
        id="repo-search"
        placeholder={t('sidebar.sideInput')}
        ariaLabel={t('sidebar.sideInput')}
      />
      <nav>
        <ul>
          <li>{t('sidebar.overview')}</li>
          <li>{t('sidebar.findings')}</li>
          <li>{t('sidebar.askYourRepo')}</li>
          <li>{t('sidebar.sideHistory')}</li>
        </ul>
      </nav>

      <section>
        <div>
          <h2>{t('sidebar.repositories')}</h2>
          <button aria-label={t('sidebar.addRepository')}>+</button>
        </div>
        <nav>
          <ul>
            {
             repos.map((repo) => (
             <li key={repo.id}>
               <span>{repo.name}</span>
               <span>{repo.score}</span>
             </li>
            ))}
          </ul>
        </nav>
      </section>

      <div>
        <div>
          <span>{t('sidebar.workspaceTitle')}</span>
          <span>{t('sidebar.workspaceText')}</span>
        </div>
        <nav>
          <ul>
            <li>{t('sidebar.settings')}</li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;

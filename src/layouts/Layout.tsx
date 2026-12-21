import Sidebar from '../components/Sidebar/Sidebar';
import styles from './Layout.module.css';

type LayoutProps = {
 children: React.ReactNode;
};

function Layout ({children}: LayoutProps) {
 
    return (
    <div className={styles.layout}>
     <Sidebar />
     <main className={styles.main}>{children}</main>
    </div>
 )
}

export default Layout;
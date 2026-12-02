import styles from './Button.module.css';

type ButtonProps = {
 variant: 'primary' | 'secondary';
 children: React.ReactNode;
 onClick?: () => void;
 fullWidth?: boolean;
};
    
function Button({ onClick, variant, children, fullWidth }: ButtonProps) {
    return(
        <button 
         className={`${styles.button} ${styles[variant] } ${fullWidth ? styles.fullWidth : ''}`} 
         onClick={onClick}>
            {children}
        </button>
    )
}

export default Button;
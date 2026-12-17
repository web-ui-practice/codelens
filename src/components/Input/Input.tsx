import styles from './Input.module.css';

type InputProps = {
  label?: string;
  id: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel?: string; 
};

function Input({ label, id, placeholder, type = 'text', value, onChange, ariaLabel }: InputProps) {
  return (
    <div className={styles.wrapper}>
      { 
        label && <label htmlFor={id} className={styles.label}>{label}</label>
      }
      <input
        id={id}
        type={type}
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-label={ariaLabel}
      />
    </div>
  );
}

export default Input;

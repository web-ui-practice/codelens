import styles from './Input.module.css';

type InputProps = {
  label: string;
  id: string;
  placeholder?: string;
};

function Input({ label, id, placeholder }: InputProps) {
  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input id={id} className={styles.input} placeholder={placeholder} />
    </div>
  );
}

export default Input;
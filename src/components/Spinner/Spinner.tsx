import styles from './Spinner.module.css'

interface Props {
  size?: 'sm' | 'md' | 'lg'
  center?: boolean
}

export function Spinner({ size = 'md', center = false }: Props) {
  return (
    <div className={`${styles.wrapper} ${center ? styles.center : ''}`}>
      <div className={`${styles.spinner} ${styles[size]}`} />
    </div>
  )
}

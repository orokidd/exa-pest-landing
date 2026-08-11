import styles from './Content.module.css'

export default function Content({ content }: { content: string }) {
  return (
    <div className={styles.content}>
      <p>{content}</p>
    </div>
  )
}
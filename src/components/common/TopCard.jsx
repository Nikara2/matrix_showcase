import styles from './TopCard.module.css';

export const TopCard = ({ name, image }) => {
  return (
    <div className={styles.topCard}>
      <img src={image} alt={name} />
      <p className="semi_blod_16">{name}</p>
    </div>
  );
};

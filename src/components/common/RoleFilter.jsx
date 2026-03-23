import styles from './RoleFilter.module.css';

export const RoleFilter = ({ roles, activeRole, onFilterChange }) => {
  return (
    <div className={styles.filterContainer}>
      <p className="regular_16" style={{ marginBottom: '20px', color: '#BDF400' }}>
        Filter by Role:
      </p>
      <div className={styles.filterButtons}>
        <button
          className={`${styles.filterButton} ${activeRole === 'ALL' ? styles.active : ''}`}
          onClick={() => onFilterChange('ALL')}
        >
          All Members
        </button>
        {roles.map((role) => (
          <button
            key={role}
            className={`${styles.filterButton} ${activeRole === role ? styles.active : ''}`}
            onClick={() => onFilterChange(role)}
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  );
};

import { useState, useMemo } from 'react';
import { coreMembers } from '@data/coreMembers';
import { MemberCard } from '@components/common/MemberCard';
import { RoleFilter } from '@components/common/RoleFilter';
import { MemberModal } from '@components/common/MemberModal';
import { IMAGES } from '@data/constants';
import styles from './CoreUnitSection.module.css';

export const CoreUnitSection = () => {
  const [activeRole, setActiveRole] = useState('ALL');
  const [selectedMember, setSelectedMember] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Extract unique roles from members
  const roles = useMemo(() => {
    const uniqueRoles = [...new Set(coreMembers.map(member => member.role))];
    return uniqueRoles.sort();
  }, []);

  // Filter members based on active role
  const filteredMembers = useMemo(() => {
    if (activeRole === 'ALL') {
      return coreMembers;
    }
    return coreMembers.filter(member => member.role === activeRole);
  }, [activeRole]);

  const handleMemberClick = (member) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMember(null), 300);
  };

  return (
    <div id="members" className={styles.coreUnit}>
      <div className={styles.header}>
        <img src={IMAGES.coreUnitIcon} alt="" />
        <div className={styles.left}>
          <p className="regular_48">THE CORE UNIT</p>
        </div>
        <div className={styles.rec}></div>
      </div>

      <RoleFilter
        roles={roles}
        activeRole={activeRole}
        onFilterChange={setActiveRole}
      />

      <div className={styles.members} key={activeRole}>
        {filteredMembers.map((member, index) => (
          <MemberCard
            key={member.id}
            name={member.name}
            role={member.role}
            bio={member.bio}
            image={member.image}
            github={member.github}
            linkedin={member.linkedin}
            index={index}
            onClick={() => handleMemberClick(member)}
          />
        ))}
      </div>

      <MemberModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

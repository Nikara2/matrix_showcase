import { IMAGES } from '@data/constants';

export const SocialLinks = ({ github, linkedin }) => {
  return (
    <div className="links">
      <a href={github || '#'}>
        <img src={IMAGES.githubIcon} alt="GitHub" />
      </a>
      <a href={linkedin || '#'}>
        <img src={IMAGES.linkedinIcon} alt="LinkedIn" />
      </a>
    </div>
  );
};

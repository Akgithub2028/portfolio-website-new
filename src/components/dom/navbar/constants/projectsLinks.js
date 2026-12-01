import projects from '@src/constants/projects';

export default projects
  .filter(project => project.kind === 'engineering')
  .map(project => ({ title: project.menuTitle || project.title, href: project.link }));

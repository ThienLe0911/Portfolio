import NotFoundPanel from '../../components/NotFoundPanel';

export default function ProjectNotFound() {
  return (
    <NotFoundPanel
      title="Project not found"
      body="This case study does not exist or may have moved. The full list of projects is a good place to start again."
      primary={{ href: '/projects', label: 'Back to projects' }}
      secondary={{ href: '/', label: 'Go home' }}
    />
  );
}

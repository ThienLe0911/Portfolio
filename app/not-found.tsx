import NotFoundPanel from './components/NotFoundPanel';

export default function NotFound() {
  return (
    <NotFoundPanel
      title="This page isn't on the map."
      body="The address may be mistyped, or the page may have moved. The work and the home page are good places to start again."
      primary={{ href: '/', label: 'Back to home' }}
      secondary={{ href: '/projects', label: 'See the work' }}
    />
  );
}

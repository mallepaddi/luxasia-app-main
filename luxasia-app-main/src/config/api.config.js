export default () => {
  const {
    location: { host }
  } = window;
  const hostParts = host?.split('.');
  if (hostParts.includes('dev')) {
    return 'http://localhost:8080';
  }

  return 'http://localhost:8080';
};

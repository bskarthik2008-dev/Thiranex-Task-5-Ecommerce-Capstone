import useDocumentTitle from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/StateMessages';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <div className="container page">
      <EmptyState as="h1" title="404: Page not found" actionLabel="Go to the home page" to="/">
        The page you are looking for does not exist or has moved.
      </EmptyState>
    </div>
  );
}

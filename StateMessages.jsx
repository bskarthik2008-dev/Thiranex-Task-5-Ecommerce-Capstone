import { Link } from 'react-router-dom';

/** Honest error state with a Retry button (used when the product API cannot be reached). */
export function ErrorState({ error, onRetry, title = 'We could not load the products', as: Heading = 'h2' }) {
  return (
    <div className="state-box state-error" role="alert">
      <Heading>{title}</Heading>
      <p>{error?.message || 'Something went wrong.'}</p>
      <p className="muted">The product data comes from an external service (DummyJSON), which may be temporarily unavailable.</p>
      {onRetry && <button type="button" className="btn btn-primary" onClick={onRetry}>Try again</button>}
    </div>
  );
}

/** Friendly "nothing here" message with an optional action button or link. */
export function EmptyState({ title, children, actionLabel, onAction, to, as: Heading = 'h2' }) {
  return (
    <div className="state-box">
      <Heading>{title}</Heading>
      <p>{children}</p>
      {onAction && <button type="button" className="btn btn-primary" onClick={onAction}>{actionLabel}</button>}
      {to && <Link to={to} className="btn btn-primary">{actionLabel}</Link>}
    </div>
  );
}

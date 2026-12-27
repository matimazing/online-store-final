import Loader from './Loader.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import EmptyState from './EmptyState.jsx';

// Единое место для состояний Loading / Error / Empty / Success — не дублируем if-ы на каждой странице
export default function DataState({ loading, error, isEmpty, emptyMessage, onRetry, children }) {
  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />;
  if (isEmpty) return <EmptyState message={emptyMessage} />;
  return children;
}

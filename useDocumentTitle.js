import { useEffect } from 'react';

/** Sets the browser tab title, e.g. "Cart | NovaCart". */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | NovaCart` : 'NovaCart | Modern Shopping Experience';
  }, [title]);
}

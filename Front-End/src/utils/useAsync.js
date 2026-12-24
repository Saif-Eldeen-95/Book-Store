import { useCallback, useEffect, useState } from "react";

// Loads data when `load` changes; wrap `load` in useCallback when it has arguments.
export function useAsync(load, initial) {
  const [data, setData] = useState(initial);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    load().then((result) => active && setData(result));
    return () => {
      active = false;
    };
  }, [load, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  return [data, reload];
}

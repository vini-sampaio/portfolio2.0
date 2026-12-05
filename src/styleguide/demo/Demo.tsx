import type { ReactNode } from 'react';
import styles from './Demo.module.css';

export type Surface = 'white' | 'blue' | 'black';

/** A panel painted with a surface token, so components are shown on the background they are designed for. */
export function DemoSurface({ surface, title, children }: { surface: Surface; title: string; children: ReactNode }) {
  return (
    <div className={styles.surface} data-surface={surface}>
      <p className={styles.surfaceTitle}>{title}</p>
      {children}
    </div>
  );
}

/** Rows x columns grid with headers, e.g. variants x states. */
export function DemoGrid({
  columns,
  rows,
  cell,
}: {
  columns: readonly string[];
  rows: readonly string[];
  cell: (row: string, column: string) => ReactNode;
}) {
  return (
    <div className={styles.gridScroll}>
      <table className={styles.grid}>
        <thead>
          <tr>
            <td />
            {columns.map((c) => (
              <th key={c} scope="col" className={styles.head}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r}>
              <th scope="row" className={styles.head}>
                {r}
              </th>
              {columns.map((c) => (
                <td key={c} className={styles.cell}>
                  {cell(r, c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  return <p className={styles.note}>{children}</p>;
}

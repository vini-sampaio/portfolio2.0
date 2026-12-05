import { styleguide as copy } from '@/content/styleguide';
import { demos } from '../registry';
import { Subsection } from '../Section';
import styles from '../Styleguide.module.css';

export function ComponentsSection() {
  if (demos.length === 0) return <p className={styles.meta}>{copy.sections.components.empty}</p>;
  return (
    <>
      {demos.map(({ id, figmaName, Demo }) => (
        <div key={id} id={`component-${id}`}>
          <Subsection title={figmaName}>
            <Demo />
          </Subsection>
        </div>
      ))}
    </>
  );
}

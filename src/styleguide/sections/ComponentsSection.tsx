import { Button } from '@/components/Button';
import { styleguide as copy } from '@/content/styleguide';
import { demos } from '../registry';
import { Subsection } from '../Section';
import styles from '../Styleguide.module.css';

export function ComponentsSection() {
  if (demos.length === 0) return <p className={styles.meta}>{copy.sections.components.empty}</p>;
  return (
    <>
      {demos.map(({ id, figmaName, Demo, section }) => (
        <div key={id} id={`component-${id}`}>
          <Subsection title={figmaName}>
            {section ? (
              <div className={styles.fit}>
                <Button variant="secondary" size="small" icon="trailing" href={`/components/preview#component-${id}`} label={copy.labels.fullWidth} />
              </div>
            ) : null}
            <Demo />
          </Subsection>
        </div>
      ))}
    </>
  );
}

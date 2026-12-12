import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CardWork } from '@/components/CardWork';
import { MenuSpacer } from '@/components/Menu';
import { MyWork, myWorkCardSizes } from '@/components/MyWork';
import { WorkCallout } from '@/components/WorkCallout';
import { WorkContentBlocks } from '@/components/WorkContentBlocks';
import { WorkHero } from '@/components/WorkHero';
import { WorkIntroSection } from '@/components/WorkIntroSection';
import { type CaseStudySection, caseStudies, workDetail, workPages } from '@/content/work';
import { WorkImage, WorkImageGroup } from '@/sections/work/WorkImage';
import { WorkVideo } from '@/sections/work/WorkVideo';

type Props = { params: Promise<{ slug: string }> };

// The whole page depends on the slug (which study, or a 404), and every slug is prerendered
// (generateStaticParams): no shared shell to reuse across links, so the route may block
// (Next 16.3 instant navigations, docs/messages/instant-shell-url-data.md).
export const instant = false;

export function generateStaticParams() {
  return workPages.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = workPages.find((s) => s.slug === slug);
  if (!study) return {};
  return { title: study.title, description: study.summary, robots: study.noindex ? { index: false, follow: false } : undefined };
}

function Section({ section, first }: { section: CaseStudySection; first: boolean }) {
  // images appear as they scroll in, except the one already on screen at the top
  if (section.type === 'image') return <WorkImage image={section.image} alt={section.alt} priority={first} appear={!first} spaceAbove={section.spaceAbove} />;
  if (section.type === 'callout') return <WorkCallout title={section.callout.title} body={section.callout.body} />;
  if (section.type === 'video') return <WorkVideo vimeoId={section.vimeoId} title={section.title} ratio={section.ratio} spaceAbove={section.spaceAbove} />;
  if (section.type === 'images') return <WorkImageGroup images={section.images} bleed={section.bleed} spaceAbove={section.spaceAbove} />;
  if (section.type === 'intro') return <WorkIntroSection intro={section.intro} detail={section.detail} media={section.media} newTab={workDetail.newTab} />;
  return <WorkContentBlocks columns={section.columns} blocks={section.blocks} newTab={workDetail.newTab} />;
}

/** Cards in Other Projects (Figma shows three). */
const otherProjectsCount = 3;

/**
 * Other Projects: the next three studies in homepage order, wrapping around, so every study is
 * suggested from somewhere. The template (not listed) shows the first three.
 */
function otherProjects(study: (typeof workPages)[number]) {
  const at = caseStudies.indexOf(study);
  const others = at < 0 ? caseStudies : [...caseStudies.slice(at + 1), ...caseStudies.slice(0, at)];
  return others.slice(0, otherProjectsCount);
}

/**
 * Work Detail (Figma Desktop-project 126:3931, Mobile-project 126:4322): hero, the study's
 * sections in order, then Other Projects.
 */
export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const study = workPages.find((s) => s.slug === slug);
  if (!study) notFound();
  const cards = otherProjects(study);

  return (
    <main id="main" data-mobile-bleed={study.mobileBleed || undefined}>
      <MenuSpacer />
      <WorkHero title={study.title} description={study.summary} meta={study.meta} metaLabel={workDetail.metaLabel} link={study.link} newTab={workDetail.newTab} />
      {study.sections.map((section, i) => (
        <Section key={i} section={section} first={i === 0} />
      ))}
      {cards.length > 0 ? (
        <MyWork title={workDetail.otherProjects} dotLabels={cards.map((other) => other.title)} dotsLabel={workDetail.projectDots}>
          {cards.map((other, i) => (
            <CardWork
              key={i}
              href={`/work/${other.slug}`}
              title={other.title}
              description={other.card.description}
              image={other.card.image}
              cta={workDetail.cardCta(other.title)}
              sizes={myWorkCardSizes}
            />
          ))}
        </MyWork>
      ) : null}
    </main>
  );
}

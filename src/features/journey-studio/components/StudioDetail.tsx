import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { journeyChapters } from '@/content/fixtures/journey';
import type { JourneySceneVariant, JourneyStudioItem } from '../catalog';
import { JourneyThreeScene } from '../three/JourneyThreeScene';
import { StudioControls, type StudioControlValues } from './StudioControls';
import styles from './StudioDetail.module.css';

type DetailTab = 'experience' | 'renderer' | 'accessibility';

const DETAIL_TABS: readonly { id: DetailTab; label: string }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'renderer', label: 'Renderer notes' },
  { id: 'accessibility', label: 'Accessibility' },
];

export interface StudioDetailProps {
  item: JourneyStudioItem;
  variant: JourneySceneVariant;
  options: StudioControlValues;
  onVariantChange: (variant: JourneySceneVariant) => void;
  onControlChange: (key: keyof StudioControlValues, value: number) => void;
  onResetControls: () => void;
}

function variantLabel(variant: JourneySceneVariant): string {
  return journeyChapters.find((chapter) => chapter.key === variant)?.theme ?? variant;
}

function tabPanelCopy(item: JourneyStudioItem, tab: DetailTab): { title: string; body: string } {
  if (tab === 'renderer') {
    return {
      title: 'A small scene, deliberately bounded',
      body: 'The live preview is a transparent Three.js scene made from a constellation field, a journey ribbon, five nodes, and a portal ring. It receives only public scene options; event facts and token-gated data stay in HTML and typed application flows.',
    };
  }

  if (tab === 'accessibility') {
    return {
      title: 'The canvas is never the only way through',
      body: 'The canvas is decorative and labeled beside readable HTML. Reduced motion, data saver, low-power hardware, missing WebGL, blocked images, hidden tabs, and renderer errors all keep the same static copy and actions available.',
    };
  }

  return {
    title: item.label,
    body: item.description,
  };
}

export function StudioDetail({
  item,
  variant,
  options,
  onVariantChange,
  onControlChange,
  onResetControls,
}: StudioDetailProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('experience');
  const tabListId = useId();
  const activePanel = tabPanelCopy(item, activeTab);

  function moveTab(direction: 1 | -1) {
    const currentIndex = DETAIL_TABS.findIndex((tab) => tab.id === activeTab);
    const nextIndex = (currentIndex + direction + DETAIL_TABS.length) % DETAIL_TABS.length;
    const nextTab = DETAIL_TABS[nextIndex];
    if (nextTab) setActiveTab(nextTab.id);
  }

  return (
    <aside className={styles.detail} aria-labelledby="studio-detail-heading" data-studio-detail>
      <div className={styles.previewHeader}>
        <div>
          <p className={styles.eyebrow}>Live component / {item.category}</p>
          <p className={styles.previewCode}>
            {item.id.toUpperCase()} / {variant.toUpperCase()}
          </p>
        </div>
        <span className={styles.liveBadge}>
          <span aria-hidden="true" /> Live preview
        </span>
      </div>

      <div className={styles.preview} data-active-variant={variant}>
        <img
          className={styles.previewImage}
          src={item.thumbnail}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className={styles.previewWash} aria-hidden="true" />
        <JourneyThreeScene
          className={styles.previewScene}
          layout="fill"
          variant={variant}
          speed={options.speed}
          density={options.density}
          orbitScale={options.orbitScale}
          interactive={true}
          label={`${item.label} live Three.js preview`}
        />
        <div className={styles.previewCaption}>
          <span>{variantLabel(variant)}</span>
          <span>Three.js / WebGL 2 enhancement</span>
        </div>
      </div>

      <div className={styles.detailCopy}>
        <p className={styles.detailIndex}>SELECTED SCENE / {item.category.toUpperCase()}</p>
        <h2 id="studio-detail-heading">{item.label}</h2>
        <p>{item.description}</p>
        <Link className={styles.routeLink} to={item.to}>
          Open the public destination <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <section className={styles.variantSection} aria-labelledby={`${tabListId}-variants-heading`}>
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Variant picker</p>
          <h3 id={`${tabListId}-variants-heading`}>Five ways forward</h3>
        </div>
        <div className={styles.variantList} role="group" aria-label="Scene variants">
          {item.variants.map((candidate) => (
            <button
              type="button"
              key={candidate}
              className={
                candidate === variant ? `${styles.variant} ${styles.variantActive}` : styles.variant
              }
              aria-pressed={candidate === variant}
              aria-label={`${variantLabel(candidate)} (${candidate})`}
              onClick={() => onVariantChange(candidate)}
            >
              <span>{variantLabel(candidate)}</span>
              <small>{candidate}</small>
            </button>
          ))}
        </div>
      </section>

      <StudioControls values={options} onChange={onControlChange} onReset={onResetControls} />

      <section
        className={styles.documentation}
        aria-labelledby={`${tabListId}-documentation-heading`}
      >
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Component notes</p>
          <h3 id={`${tabListId}-documentation-heading`}>Read the contract</h3>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Scene documentation">
          {DETAIL_TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              role="tab"
              id={`${tabListId}-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`${tabListId}-panel`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              className={activeTab === tab.id ? `${styles.tab} ${styles.tabActive}` : styles.tab}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight') moveTab(1);
                if (event.key === 'ArrowLeft') moveTab(-1);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div
          className={styles.tabPanel}
          id={`${tabListId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabListId}-${activeTab}`}
          tabIndex={0}
        >
          <h4>{activePanel.title}</h4>
          <p>{activePanel.body}</p>
        </div>
      </section>
    </aside>
  );
}

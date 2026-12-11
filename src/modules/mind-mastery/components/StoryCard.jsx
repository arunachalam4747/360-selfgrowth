import { Heart } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import ChapterScene from '../../../components/common/ChapterScene';

export default function StoryCard({
  story,
  storyKey,
  chapterId,
  storyIndex,
  imageAlt,
  isFavorited,
  onToggleFavorite,
}) {
  const { language } = useLanguage();

  return (
    <article className="mm-story-card">
      <div className="mm-story-top">
        <div style={{ flex: 1 }}>
          <span className="status-pill status-pill--teal" style={{ marginBottom: '8px' }}>
            {language === 'te' ? 'కల్పిత విద్యా కథ' : 'Fictional Educational Story'}
          </span>
          <h4 style={{ margin: '0 0 4px', fontSize: '1.08rem', color: 'var(--text-primary)' }}>
            {story.title}
          </h4>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            {language === 'te' ? `పాత్ర: ${story.character}` : `Character: ${story.character}`}
          </p>
        </div>

        <button
          type="button"
          className={`btn ${isFavorited ? 'btn-fav-active' : 'btn-secondary'}`}
          aria-pressed={isFavorited}
          onClick={() => onToggleFavorite(storyKey)}
        >
          <Heart size={15} fill={isFavorited ? 'currentColor' : 'none'} aria-hidden="true" />
          <span>
            {isFavorited
              ? language === 'te'
                ? 'సేవ్ అయింది'
                : 'Saved'
              : language === 'te'
                ? 'కథ సేవ్ చేయండి'
                : 'Save Story'}
          </span>
        </button>
      </div>

      <ChapterScene
        chapterId={chapterId}
        scene={storyIndex === 0 ? 'story-1' : 'story-2'}
        placement="story"
        alt={imageAlt}
        caption={{
          en: 'AI-generated scene for this fictional story.',
          te: 'ఈ కల్పిత కథ కోసం AI రూపొందించిన దృశ్యం.',
        }}
      />

      <div className="mm-prose">
        <p>
          <strong>{language === 'te' ? 'సందర్భం & సవాలు: ' : 'Situation & Challenge: '}</strong>
          {story.situation}
        </p>
        <p>
          <strong>{language === 'te' ? 'ఆరోగ్యకరమైన స్పందన: ' : 'Healthy Response: '}</strong>
          {story.response}
        </p>
        <p>
          <strong>{language === 'te' ? 'ముగింపు: ' : 'Outcome: '}</strong>
          {story.conclusion}
        </p>
      </div>

      <div className="mm-callout mm-callout--teal">
        <p style={{ margin: '0 0 6px', fontSize: '0.92rem' }}>
          <strong>{language === 'te' ? 'ఆచరణ పాఠం: ' : 'Practical Lesson: '}</strong>
          {story.lesson}
        </p>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          <strong>{language === 'te' ? 'ఆలోచన ప్రశ్న: ' : 'Reflection Question: '}</strong>
          {story.reflection}
        </p>
      </div>
    </article>
  );
}

import LearningImage, { hasLearningImage } from './LearningImage';
import { getChapterScene } from '../../data/learningImages';

export default function ChapterScene({ chapterId, scene, alt, caption, placement = scene }) {
  const image = getChapterScene(chapterId, scene, alt, caption);
  if (!image || !hasLearningImage(image.file)) return null;
  return <LearningImage image={image} placement={placement} />;
}

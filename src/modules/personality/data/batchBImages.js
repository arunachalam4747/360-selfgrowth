import { lines } from './lessonText.js';

const descriptions = {
  '03': lines(`
Three students bring different skills to a display made of paper and card|కాగితం, అట్టతో ప్రదర్శన సిద్ధం చేస్తూ వేర్వేరు పనులు చేస్తున్న ముగ్గురు విద్యార్థులు
Two students point out where to return a book at a library counter|గ్రంథాలయం బల్ల దగ్గర పుస్తకాన్ని ఎక్కడ తిరిగి ఇవ్వాలో చూపిస్తున్న ఇద్దరు విద్యార్థులు
Mariam counts beats on her fingers while Imran listens at his drum|ఇమ్రాన్ వాద్యం దగ్గర వింటుంటే వేళ్లతో తాళాలు లెక్కపెడుతున్న మరియం
Two students compare the folds of small cardstock stands|అట్టతో చేసిన చిన్న ఆధారాల మడతలను పోల్చుతున్న ఇద్దరు విద్యార్థులు
A student folds a paper stand while two friends watch the steps|ఇద్దరు స్నేహితులు దశలను గమనిస్తుండగా కాగితం ఆధారం మడుస్తున్న విద్యార్థి
`),
  '04': lines(`
Two students pause beside a noticeboard in a school corridor|పాఠశాల నడవలో ప్రకటనల పలక పక్కన ఆగిన ఇద్దరు విద్యార్థులు
Nila and a friend look for a box near a nearly empty shelf|దాదాపు ఖాళీగా ఉన్న అర దగ్గర పెట్టె కోసం చూస్తున్న నీలా, ఆమె స్నేహితురాలు
Rafi and Kiran talk beside the seats of a school bus|పాఠశాల బస్సులో సీట్ల దగ్గర మాట్లాడుకుంటున్న రఫీ, కిరణ్
Two students draw a sequence of connected steps on a sheet of paper|కాగితంపై ఒకదానితో ఒకటి అనుసంధానమైన దశలను గీస్తున్న ఇద్దరు విద్యార్థులు
A student pauses with her notebook open before responding|స్పందించే ముందు పుస్తకం తెరిచి ఆలోచిస్తున్న విద్యార్థిని
`),
  '05': lines(`
Three students discuss how to sort books at a donation table|విరాళాల బల్ల దగ్గర పుస్తకాలను ఎలా వేరు చేయాలో చర్చిస్తున్న ముగ్గురు విద్యార్థులు
Asha and a fellow volunteer check stacks of books against their count|పుస్తకాల కట్టలను తమ లెక్కతో పోల్చి చూస్తున్న ఆశ, తోటి కార్యకర్త
Sai and a friend discuss two commitments by a basketball court|ఆట మైదానం దగ్గర రెండు బాధ్యతల గురించి మాట్లాడుతున్న సాయి, స్నేహితురాలు
Two students discuss how to divide supplies for a community event|సామూహిక కార్యక్రమానికి సామగ్రిని ఎలా పంచాలో చర్చిస్తున్న ఇద్దరు విద్యార్థులు
A student considers how to fit sport and a household task into her plans|ఆటకూ ఇంటి పనికీ తన ప్రణాళికలో ఎలా చోటివ్వాలో ఆలోచిస్తున్న విద్యార్థిని
`),
  '06': lines(`
Two students test a small tower by placing a wooden block on top|చిన్న గోపురం పైభాగంలో చెక్క ముక్క పెట్టి పరీక్షిస్తున్న ఇద్దరు విద్యార్థులు
Tara and Dev compare a small spare piece with a joint in their bridge model|వంతెన నమూనాలోని అతుకుతో మిగిలిన చిన్న ముక్కను పోల్చుతున్న తార, దేవ్
Maya and her instructor look closely at where a handle joins a clay cup|మట్టి కప్పును పిడి కలిసే చోటును దగ్గరగా చూస్తున్న మాయ, ఆమె బోధకురాలు
Students record what happens when they test a tower with a small wooden block|చిన్న చెక్క ముక్కతో గోపురాన్ని పరీక్షించినప్పుడు ఏం జరిగిందో నమోదు చేస్తున్న విద్యార్థులు
Four students compare towers built with different supports|వేర్వేరు ఆధారాలతో చేసిన గోపురాలను పోల్చుతున్న నలుగురు విద్యార్థులు
`),
};

export function batchBImages(number) {
  const assets = ['', '-story-1', '-story-2', '-practice', '-concept'].map((role, index) => ({
    file: 'personality/chapter-' + number + role + '-3d',
    alt: descriptions[number][index],
  }));
  const [image, firstStory, secondStory, practice, concept] = assets;
  return { image, illustrations: { stories: [firstStory, secondStory], practice, concept } };
}

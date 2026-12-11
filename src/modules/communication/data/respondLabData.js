const bi = (en, te) => ({ en, te });

export const RESPOND_CATEGORIES = [
  { id: 'criticism', en: 'Criticism', te: 'విమర్శ' },
  { id: 'compliments', en: 'Compliments', te: 'ప్రశంసలు' },
  { id: 'disagreements', en: 'Disagreements', te: 'అభిప్రాయ భేదాలు' },
  { id: 'anger', en: 'Anger', te: 'కోపం' },
  { id: 'rejection', en: 'Rejection', te: 'తిరస్కరణ' },
  { id: 'misunderstandings', en: 'Misunderstandings', te: 'అపార్థాలు' },
  { id: 'requests', en: 'Requests', te: 'అభ్యర్థనలు' },
  { id: 'difficult-questions', en: 'Difficult questions', te: 'క్లిష్టమైన ప్రశ్నలు' },
  { id: 'uncomfortable', en: 'Uncomfortable conversations', te: 'అసౌకర్య సంభాషణలు' },
  { id: 'professional', en: 'Professional communication', te: 'వృత్తిపరమైన సంభాషణ' },
];

const prompt = (id, categoryId, titleEn, titleTe, promptEn, promptTe, guideEn, guideTe, replies) => ({
  id,
  categoryId,
  title: bi(titleEn, titleTe),
  incoming: bi(promptEn, promptTe),
  guidance: bi(guideEn, guideTe),
  samples: replies.map(([styleEn, styleTe, textEn, textTe, noteEn, noteTe], idx) => ({
    id: `${id}-s${idx + 1}`,
    style: bi(styleEn, styleTe),
    text: bi(textEn, textTe),
    why: bi(noteEn, noteTe),
  })),
});

export const RESPOND_PROMPTS = [
  prompt(
    'resp-01', 'criticism',
    'Harsh Work Review', 'కఠినమైన పని విమర్శ',
    '"This summary looks rushed and messy — why did you even hand it in like this?"',
    '"ఈ సారాంశం చాలా తొందరగా, అస్తవ్యస్తంగా ఉంది — అసలు ఇలా ఎలా ఇచ్చావు?"',
    'Separate useful fix details from sharp tone. Ask one clarifying question calmly.',
    'కఠిన స్వరం నుండి ఉపయోగపడే సవరణను వేరు చేసి ప్రశాంతంగా ఒక స్పష్టత ప్రశ్న అడగండి.',
    [
      ['Calm Clarification', 'ప్రశాంత స్పష్టత', 'I want this summary to be clear and useful. Which exact section felt rushed so I can fix it first?', 'ఈ నివేదిక స్పష్టంగా ఉండాలని నేనూ కోరుకుంటున్నాను. ముఖ్యంగా ఏ భాగం తొందరగా అనిపించిందో చెబితే ముందు దానిని సరిచేస్తాను.', 'Invites exact actionable edits without fighting.', 'గొడవ లేకుండా అసలు మార్చాల్సిన భాగాన్ని తెలుసుకుంటుంది.'],
      ['Balanced Appreciation', 'సమతుల్య స్వీకరణ', 'Thank you for checking it directly. Let us list two changes needed before final review.', 'నేరుగా చూసి చెప్పినందుకు ధన్యవాదాలు. తుది సమీక్ష ముందు మార్చాల్సిన రెండు అంశాలు రాసుకుందాం.', 'Keeps dignity steady while moving toward solutions.', 'ఆత్మగౌరవాన్ని నిలుపుతూ పరిష్కారం వైపు నడిపిస్తుంది.'],
    ]
  ),
  prompt(
    'resp-02', 'criticism',
    'Public Family Teasing Over Mistakes', 'కుటుంబ సభ్యుల ముందు పొరపాటుపై ఎగతాళి',
    '"You always forget basic kitchen tasks — why can’t you focus once?"',
    '"నువ్వు ఎప్పుడూ వంటగది పనులు మరచిపోతావు — ఒక్కసారి కూడా శ్రద్ధ పెట్టలేవా?"',
    'Stay grounded on the single present mistake rather than arguing about the word "always".',
    '"ఎప్పుడూ" అనే పదంపై వాదించకుండా ప్రస్తుత చిన్న పొరపాటును మాత్రమే హుందాగా సరిచేసుకోండి.',
    [
      ['Composed Ownership', 'ప్రశాంత బాధ్యత', 'You are right that I forgot turning the stove off promptly. Setting an alarm now so it stays covered.', 'ఈసారి స్టవ్ కట్టేయడం మరచిపోవడం నా తప్పే. ఇకపై అలా జరగకుండా వెంటనే అలారం పెట్టుకుంటున్నాను.', 'Takes calm responsibility without shrinking or snapping.', 'వంగిపోకుండా, విసుక్కోకుండా తప్పును సరిచేస్తుంది.'],
      ['Gentle Boundary', 'మృదువైన హద్దు', 'I missed that item today, and I care about keeping things neat. Let us solve today first peacefully.', 'ఈరోజు ఆ పని తప్పిపోయింది, కానీ ఇంటి క్రమం నాకూ ముఖ్యమే. ముందు ఈరోజు పనిని ప్రశాంతంగా పూర్తిచేద్దాం.', 'Shifts heat out of broad personal labels.', 'వ్యక్తిగత ముద్రల నుండి దృష్టిని పనిపైకి మళ్ళిస్తుంది.'],
    ]
  ),
  prompt(
    'resp-03', 'compliments',
    'Warm Praise After Helping', 'సహాయం చేసిన తర్వాత హృదయపూర్వక ప్రశంస',
    '"Your calm explanation saved our whole study team today — you explained that better than anyone!"',
    '"ఈరోజు నీ ప్రశాంత వివరణ మా బృందాన్ని కాపాడింది — అందరికంటే చక్కగా అర్థమయ్యేలా చెప్పావు!"',
    'Accept praise warmly with simple thanks and share credit briefly if teammates helped.',
    'అతి వినయంతో తీసిపారేయకుండా చిరునవ్వుతో కృతజ్ఞత చెప్పి, సహచరుల భాగస్వామ్యాన్ని గుర్తుచేయండి.',
    [
      ['Gracious Acceptance', 'హుందా స్వీకరణ', 'Thank you kindly for saying that — it feels wonderful hearing those steps clicked for everyone.', 'ఆ మాట చెప్పినందుకు చాలా ధన్యవాదాలు — అందరికీ విషయాలు స్పష్టంగా అర్థమైనందుకు నాకూ ఎంతో ఆనందంగా ఉంది.', 'Honors the giver and lets warmth land cleanly.', 'ప్రశంసించిన వారి మనసును గౌరవిస్తూ ఆనందాన్ని స్వీకరిస్తుంది.'],
      ['Shared Credit', 'బృందానికి పంచిన ప్రశంస', 'Glad that example helped! Everyone asking honest questions made the session flow easily.', 'ఆ ఉదాహరణ ఉపయోగపడినందుకు సంతోషం! అందరూ మంచి ప్రశ్నలు అడగడం వల్లే వివరణ సులువైంది.', 'Accepts warmth graciously while uplifting the group.', 'ప్రశంసను స్వీకరిస్తూనే బృందాన్ని పైకి ఎత్తుతుంది.'],
    ]
  ),
  prompt(
    'resp-04', 'compliments',
    'Compliment on Effort Despite Flaws', 'చిన్న లోపాలున్నా కృషికి ప్రశంస',
    '"Your first poster layout looks really neat and clear!"',
    '"నీ మొదటి పోస్టర్ అమరిక చాలా శుభ్రంగా, స్పష్టంగా ఉంది!"',
    'Avoid pointing out every tiny mistake you see when someone simply appreciates your effort.',
    'ఎదుటివారు మనస్ఫూర్తిగా మెచ్చుకున్నప్పుడు మీరు చూసిన చిన్న లోపాలన్నీ వెంటనే ఎత్తిచూపకండి.',
    [
      ['Simple Warm Thanks', 'సరళ ఆత్మీయ కృతజ్ఞత', 'Thank you so much! I enjoyed arranging those colors and clarity together.', 'చాలా ధన్యవాదాలు! రంగులు మరియు అమరిక స్పష్టంగా ఉండేలా ఎంతో ఆనందంగా చేశాను.', 'Warmly receives goodwill without self-criticism.', 'స్వీయ విమర్శ లేకుండా ఆప్యాయతను స్వీకరిస్తుంది.'],
      ['Curious Follow-up', 'ఆసక్తికర తదుపరి మాట', 'Thank you! Glad it reads clearly — which heading stood out strongest to you?', 'ధన్యవాదాలు! స్పష్టంగా కనిపించినందుకు సంతోషం — మీకు ఏ శీర్షిక ఎక్కువ నచ్చింది?', 'Turns compliments into natural constructive dialogue.', 'ప్రశంసను సహజ సంభాషణగా మారుస్తుంది.'],
    ]
  ),
  prompt(
    'resp-05', 'disagreements',
    'Study Method Clash', 'చదువు లేదా పని విధానంలో భేదం',
    '"Memorizing whole pages overnight works way better than wasting time drawing concept summaries!"',
    '"సంక్షిప్త పటాలు వేసి సమయం వృధా చేసుకోవడం కంటే రాత్రంతా పేజీలు బట్టీ పట్టడమే మేలు!"',
    'Respect their style first, then present your view as personal experience without mockery.',
    'ముందు వారి పద్ధతిని గౌరవించి, ఆపై ఎగతాళి లేకుండా మీ అనుభవాన్ని మృదువుగా చెప్పండి.',
    [
      ['Respectful Difference', 'గౌరవపూర్వక భేదం', 'Quick recall works well for short facts. For me, summary cards help retain answers calmer next morning.', 'చిన్న విషయాలకు త్వరిత గుర్తు బాగా పనిచేస్తుంది. నాకు మాత్రం సారాంశ పటాలు ఉదయం ప్రశాంతంగా గుర్తుండడానికి సాయం చేస్తాయి.', 'Acknowledges validity without surrendering your clarity.', 'వారి మాటను తక్కువ చేయకుండా మీ పద్ధతిని నిలబెడుతుంది.'],
      ['Blend Both Ideas', 'రెండింటి సమ్మేళనం', 'Good point on speed. What if we test key formulas quickly after one short mind summary?', 'వేగం గురించి మంచి మాటే చెప్పారు. ఒక చిన్న రూపరేఖ తర్వాత ముఖ్య సూత్రాలను త్వరగా పరీక్షించుకుందామా?', 'Turns binary conflict into cooperative testing.', 'రెండు వైపులా ఉండే గొడవను సహకార ప్రయోగంగా మారుస్తుంది.'],
    ]
  ),
  prompt(
    'resp-06', 'disagreements',
    'Family Spending Debate', 'కుటుంబ ఖర్చుపై అభిప్రాయ భేదం',
    '"We should book the expensive hall right away before anyone thinks we cut corners."',
    '"ఖర్చు తగ్గించామనుకోకుండా ఉండాలంటే ఖచ్చితంగా ఆ ఖరీదైన హాలునే ఇప్పుడే బుక్ చేయాలి."',
    'Validate pride and care first, then share shared comfort and long-term balance calmly.',
    'ముందు వారి ఆత్మీయ గౌరవ భావాన్ని గుర్తించి, ఆపై అందరి సౌకర్యం-బడ్జెట్ గురించి ప్రశాంతంగా మాట్లాడండి.',
    [
      ['Honor Intent First', 'ఉద్దేశాన్ని ముందు గౌరవించడం', 'I love how warmly you want guests welcomed. A neat medium hall leaves budget cleanly for warmer food.', 'అతిథులను ఎంతో గౌరవంగా ఆహ్వానించాలనే మీ ప్రేమ నాకు నచ్చింది. మధ్యస్థ హాలు తీసుకుంటే మంచి భోజనానికీ ఇబ్బంది ఉండదు కదా?', 'Preserves respect while introducing practical balance.', 'పెద్దరికాన్ని గౌరవిస్తూ ఆచరణ సమతుల్యతను చూపుతుంది.'],
      ['Invite Shared Priority', 'ఉమ్మడి ప్రాధాన్యత చూడడం', 'Greeting everyone well matters to me too. Shall we compare two venues side by side gently?', 'అందరికీ మంచి స్వాగతం ఇవ్వాలనేది నా కోరికా అదే. రెండు వేదికలను పక్కపక్కన పెట్టి కలిసి చూద్దామా?', 'Lowers defensiveness with shared comparison.', 'రక్షణాత్మక వైఖరిని తగ్గించి ఉమ్మడి ఆలోచనను తెస్తుంది.'],
    ]
  ),
  prompt(
    'resp-07', 'anger',
    'Friend Raising Voice Over Delays', 'ఆలస్యం వల్ల కోపంతో అరుస్తున్న మిత్రుడు',
    '"Do you even care about other people’s clocks?! Waiting twenty minutes outside in dust is ridiculous!"',
    '"ఇతరుల సమయం అంటే నీకు విలువే లేదా?! ఇరవై నిమిషాల నుండి దుమ్ములో నిలబెట్టడం ఎంత దారుణం!"',
    'Acknowledge their real inconvenience immediately without matching shouting decibels.',
    'తిరిగి అరవకుండా వారి నిజమైన అసౌకర్యాన్ని తక్షణమే గుర్తించి మృదువుగా మాట్లాడండి.',
    [
      ['De-escalation + Ownership', 'శాంతింపజేసి బాధ్యత తీసుకోవడం', 'Waiting twenty minutes outside in dust is truly frustrating. My delay was unfair to you — I am sorry.', 'ఇరవై నిమిషాలు దుమ్ములో ఎదురుచూడడం నిజంగా ఎంతో చిరాకు కలిగిస్తుంది. నా ఆలస్యం మీ సమయానికి న్యాయం చేయలేదు — క్షమించండి.', 'Genuine calm ownership disarms anger swiftly.', 'నిజాయతీ బాధ్యత కోపాన్ని క్షణంలో తగ్గిస్తుంది.'],
      ['Pause Boundary if Abusive', 'మాట శృతి మించితే విరామం', 'I hear how upset my delay made you. I want to hear you calmly once our voices stay even.', 'ఆలస్యం వల్ల మీకు ఎంత బాధ కలిగిందో అర్థమైంది. మన స్వరాలు ప్రశాంతంగా ఉన్నప్పుడే కలిసి మాట్లాడుకుందాం.', 'Protects dignity while staying honest about delay.', 'ఆలస్యాన్ని ఒప్పుకుంటూనే మర్యాద హద్దును కాపాడుతుంది.'],
    ]
  ),
  prompt(
    'resp-08', 'anger',
    'Self-Control When Frustrated Inside', 'లోపల తీవ్ర కోపం వచ్చినప్పుడు నియంత్రణ',
    '"Wait why are you moving my notebooks again?! Nobody touched your desk!"',
    '"నా పుస్తకాలు మళ్ళీ ఎందుకు కదిపావు?! నీ బల్లని ఎవరూ ముట్టుకోలేదుగా!"',
    'Take one slow exhale before answering so you explain the reason instead of trading heat.',
    'బదులు చెప్పేముందు ఒక్క నెమ్మది శ్వాస తీసుకొని, వేడిని పెంచకుండా అసలు కారణాన్ని చెప్పండి.',
    [
      ['Cool Factual Voice', 'చల్లని వాస్తవ స్వరం', 'I moved the stack onto the shelf briefly because water spilled near the edge — happy to set them right beside you.', 'బల్ల అంచున నీళ్ళు పడడంతో పుస్తకాలు తడవకుండా అల్మారాలో పెట్టాను — ఇప్పుడే మళ్ళీ మీ పక్కన పెడతాను.', 'Clear intent cools accidental hostility in seconds.', 'సరైన కారణం చెప్పడం అపోహ కోపాన్ని క్షణంలో పోగొడుతుంది.'],
      ['Brief Breathing Pause', 'చిన్న శ్వాస విరామం', 'Let me take ten calm seconds first — I moved them to clean tea drops, not to disturb your setup.', 'ఒక్క క్షణం ఆగి చెబుతున్నాను — నీ బల్లను కలపడానికి కాదు, టీ చుక్కలు తుడవడానికి మాత్రమే తీశాను.', 'Models composed self-regulation aloud cleanly.', 'స్వీయ నియంత్రణను ప్రశాంతంగా చూపుతుంది.'],
    ]
  ),
  prompt(
    'resp-09', 'rejection',
    'Idea Not Selected by Team', 'మీ ఆలోచనను బృందం ఎంచుకోకపోవడం',
    '"Your poster idea looks creative, yet the committee picked Priya’s simpler chart for printing."',
    '"నీ పోస్టర్ ఆలోచన బాగుంది, కానీ ముద్రణకు కమిటీ ప్రియ వేసిన సరళ పటాన్ని ఎంచుకుంది."',
    'Separate creative idea evaluation from your worth as a contributor; stay curious cleanly.',
    'ఆలోచన ఎంపిక కాకపోవడం వ్యక్తిగత తిరస్కరణ కాదు—నిలకడగా ఉంటూ తదుపరి సహకారంపై దృష్టి పెట్టండి.',
    [
      ['Graceful Growth Pivot', 'హుందాగా ముందుకు సాగడం', 'Priya’s chart is genuinely crisp for quick reading. Happy to help polish labels so the whole banner shines.', 'తొందరగా చదవడానికి ప్రియ పటం నిజంగా స్పష్టంగా ఉంది. పోస్టర్ మరింత అందంగా రావడానికి నేను లేబుళ్ళు సర్దడంలో సాయం చేస్తాను.', 'Mature poise builds deep leadership reputation.', 'పరిపక్వత నాయకత్వ గౌరవాన్ని అపారంగా పెంచుతుంది.'],
      ['Neutral Learning Check', 'నేర్చుకునే ప్రశ్న', 'Understood smoothly. What made Priya’s chart clearer for first-time readers so I keep that in mind?', 'సరే అర్థమైంది. కొత్త పాఠకులకు ప్రియ పటం సులువుగా కనిపించడానికి ఏ అంశం ఎక్కువ సహాయపడిందో చెబుతారా?', 'Turns disappointment into quiet craft growth.', 'నిరాశను నేర్చుకునే అవకాశంగా మారుస్తుంది.'],
    ]
  ),
  prompt(
    'resp-10', 'rejection',
    'Peer Declining Your Plan', 'మీరు వేసిన ప్రణాళికకు మిత్రుడు కుదరదని చెప్పడం',
    '"Thanks for inviting me Saturday afternoon, though I have to skip and rest at home."',
    '"శనివారం మధ్యాహ్నం ఆహ్వానించినందుకు ధన్యవాదాలు, కానీ నేను రావడం కుదరదు—ఇంట్లో విశ్రాంతి తీసుకోవాలి."',
    'Accept personal boundaries gracefully without making others feel guilty for saying no.',
    'ఇతరుల "కుదరదు" అనే మాటను అపరాధ భావం పెట్టకుండా చిరునవ్వుతో గౌరవించండి.',
    [
      ['Warm Pressure-Free Reply', 'ఒత్తిడి లేని ఆప్యాయ బదులు', 'No worries at all — get solid rest this weekend, and we will catch up over tea another day!', 'ఏం పర్వాలేదు మిత్రమా — వారాంతంలో హాయిగా విశ్రాంతి తీసుకో, మళ్ళీ తీరికగా ఉన్నప్పుడు టీ కలుద్దాం!', 'Makes friends feel safe and appreciated around you.', 'మీ వద్ద స్వేచ్ఛగా నిజం చెప్పవచ్చనే నమ్మకాన్ని ఇస్తుంది.'],
      ['Easy Future Option', 'సులువైన మరో అవకాశం', 'Rest well! Just text whenever fresh next week and we can grab quick study coffee.', 'చక్కగా విశ్రాంతి తీసుకో! వచ్చే వారం తీరికైనప్పుడు ఒక మెసేజ్ పెట్టు, అప్పుడు కలుద్దాం.', 'Zero guilt plus warm open door.', 'అపరాధ భావం లేని ఆహ్లాద బంధాన్ని నిలుపుతుంది.'],
    ]
  ),
  prompt(
    'resp-11', 'misunderstandings',
    'Short Text Misread as Rude', 'చిన్న సందేశాన్ని కఠినంగా అపార్థం చేసుకోవడం',
    '"Okay whatever you decide — clearly my timing messed up your whole chat anyway."',
    '"సరే నీ ఇష్టం — నా సమయం వల్లే నీ పనులన్నీ పాడయ్యాయని బాగానే చెప్పావు."',
    'Clarify positive intent promptly and offer a warm 1-minute voice call rather than debating texts.',
    'వెంటనే మంచి ఉద్దేశాన్ని స్పష్టం చేసి, అక్షర వాదన బదులు చిన్న మాటలాడే అవకాశం అడగండి.',
    [
      ['Gentle Voice Bridge', 'మృదువైన మాటల వారధి', 'Oh wait — my hurried text sounded curt! I truly value your help. Can we talk one calm minute?', 'అయ్యో — హడావిడిలో నా మెసేజ్ కఠినంగా కనిపించిందేమో! నీ సహాయం నాకు చాలా విలువైనది. ఒక్క నిమిషం ఫోన్లో మాట్లాడుకుందామా?', 'Clears written distortion before hurt deepens.', 'రాత అపోహ పెద్దది కాకముందే తొలగిస్తుంది.'],
      ['Clear Warm Reassurance', 'స్పష్ట ఆత్మీయ భరోసా', 'No trouble caused at all — I typed too fast between buses. Your suggestions actually helped clean our slides.', 'నీ వల్ల ఏ ఇబ్బందీ కలగలేదు — బస్సు ఎక్కుతూ తొందరగా టైప్ చేశాను అంతే. నీ సూచనలు నిజంగా ఎంతో సహాయపడ్డాయి.', 'Direct reassurance melts quiet wounded guesses.', 'అపోహతో కలిగిన బాధను వెంటనే కరిగిస్తుంది.'],
    ]
  ),
  prompt(
    'resp-12', 'misunderstandings',
    'Two Relatives Heard Different Versions', 'ఇద్దరు బంధువులకు వేర్వేరుగా వినిపించిన మాట',
    '"Aunt said you told her the ceremony starts at nine instead of eleven!"',
    '"పెళ్ళి పదకొండింటికి కాకుండా తొమ్మిదింటికే మొదలవుతుందని నువ్వే చెప్పావని అత్తయ్య అంటోంది!"',
    'Skip defensive blame ("She heard wrong!") and lock accurate facts gently for everyone.',
    '"ఆమె తప్పు విన్నారు!" అని అనకుండా, అందరికీ స్పష్టమైన సమయాన్ని మృదువుగా ఒకచోట చేర్చండి.',
    [
      ['Fact Alignment Without Blame', 'నింద లేకుండా వాస్తవం కలపడం', 'Good that we caught the mix-up early! Pooja starts 9:00 and lunch gathers 11:00 — let me message everyone together cleanly.', 'సమయానికే ఈ గందరగోళం గుర్తించడం మంచిదైంది! పూజ తొమ్మిదింటికి, విందు పదకొండింటికి — అందరికీ కలిపి స్పష్టంగా పంపిస్తాను.', 'Solves confusion gracefully protecting everyone’s pride.', 'ఎవరి గౌరవమూ దెబ్బతినకుండా సమన్వయం చేస్తుంది.'],
      ['Warm Check-In', 'ఆప్యాయ సరిచూపు', 'That easily happens across phone calls. Let me call Aunt kindly now so she arrives fresh without rushing.', 'ఫోన్ మాటల్లో ఇలాంటి తికమక సహజమే. అత్తయ్య కంగారుపడకుండా ఇప్పుడే ప్రేమగా కాల్ చేసి స్పష్టం చేస్తాను.', 'Prioritizes smooth care over proving blame.', 'తప్పు ఎవరిదనే వాదన కంటే పెద్దల సౌకర్యానికి ప్రాధాన్యత ఇస్తుంది.'],
    ]
  ),
  prompt(
    'resp-13', 'requests',
    'Urgent Unplanned Work Ask', 'హఠాత్తుగా అదనపు పని సహాయం అడగడం',
    '"Can you stay two extra hours finishing my slide notes right now before you leave?"',
    '"నువ్వు వెళ్ళేముందు నా స్లైడ్ నోట్సు కూడా పూర్తి చేయడానికి మరో రెండు గంటలు ఉండగలవా?"',
    'Be honest about your real limit while offering any small realistic bridge if comfortable.',
    'మీ నిజమైన సమయ పరిమితిని నిజాయతీగా చెబుతూనే, వీలైనంత చిన్న ప్రత్యామ్నాయ సహాయం చూపండి.',
    [
      ['Clear Limit + Small Help', 'స్పష్ట పరిమితి + చిన్న సహాయం', 'I have family duties waiting at home at six, so I cannot stay two hours. I can spare ten minutes right now mapping your three headers cleanly.', 'ఆరింటికి ఇంట్లో ముఖ్య బాధ్యతలు ఉండడంతో రెండు గంటలు ఉండలేను. కానీ ఇప్పుడే పది నిమిషాల్లో నీ మూడు ముఖ్య శీర్షికలను సిద్ధం చేసి వెళ్తాను.', 'Protects personal time while still showing team care.', 'మీ సమయాన్ని కాపాడుకుంటూనే స్నేహ సహకారం ఇస్తుంది.'],
      ['Polite Plain Refusal', 'మర్యాదపూర్వక స్పష్ట నిరాకరణ', 'My bus leaves sharply at 5:30 today, so I am unable to stay extra tonight — happy to glance at your outline tomorrow at nine.', 'నా బస్సు 5:30 కి బయలుదేరుతుంది కాబట్టి ఈరోజు ఉండడం కుదరదు — కావాలంటే రేపు ఉదయం తొమ్మిదింటికి చూస్తాను.', 'Respectful clarity without apologetic guilt.', 'అపరాధ భావం లేకుండా మర్యాదగా నిరాకరిస్తుంది.'],
    ]
  ),
  prompt(
    'resp-14', 'requests',
    'Making a Fair Request Without Commanding', 'ఆజ్ఞాపించకుండా మర్యాదగా సహాయం కోరడం',
    'You need a busy classmate to return borrowed lab tools cleanly before evening verification.',
    'సాయంత్రం తనిఖీ ముందు బిజీగా ఉన్న సహచరుడి వద్ద ఉన్న ల్యాబ్ పరికరాలు మర్యాదగా తిరిగి తీసుకోవాలి.',
    'Lead with context and time window rather than abrupt orders.',
    'కఠిన ఆదేశం కాకుండా కారణం మరియు సమయాన్ని కలిపి మర్యాదగా అడగండి.',
    [
      ['Context + Specific Time', 'కారణం + ఖచ్చిత సమయం', 'Hey Ravi, lab counts close at 4:30 today. Could you drop the voltmeter on table two before 4:15 so we clear checks easily?', 'రవి, ఈరోజు 4:30 కి ల్యాబ్ లెక్కలు చూస్తారు. సులువుగా పూర్తికావడానికి నాలుగు పావు లోపు వోల్ట్‌మీటర్‌ను రెండో బల్లపై పెట్టగలవా?', 'Friendly, concrete, and effortless to act on.', 'స్నేహపూర్వకంగా ఉంటూ స్పష్టమైన పనిని చూపుతుంది.'],
      ['Helpful Offer Option', 'సహాయకర ప్రత్యామ్నాయం', 'If your afternoon class runs long near four, text me and I can swing past to collect the kit on my way down!', 'నాలుగింటికి నీ క్లాసు ఆలస్యమైతే నాకు మెసేజ్ పెట్టు, కిందికి వెళ్తూ నేనే వచ్చి తీసుకుంటాను!', 'Builds easy cooperation under tight schedules.', 'సమయ ఒత్తిడిలో కూడా సులువైన సహకారాన్ని ఇస్తుంది.'],
    ]
  ),
  prompt(
    'resp-15', 'difficult-questions',
    'Nosey Personal Salary or Marks Question', 'వ్యక్తిగత జీతం లేదా మార్కులపై ఇబ్బందికర ప్రశ్న',
    '"So tell everyone honestly — what exact salary package or percentage did you get this time?!"',
    '"నిజం చెప్పు — ఈసారి నీకు ఎంత జీతం లేదా సరిగ్గా ఎన్ని మార్కులు వచ్చాయి?!"',
    'Protect personal privacy with warm smiling composure — you never owe every detail on demand.',
    'చిరునవ్వుతో ప్రశాంతంగా వ్యక్తిగత గోప్యతను కాపాడుకోండి — ప్రతి వ్యక్తిగత వివరం అందరికీ చెప్పనవసరం లేదు.',
    [
      ['Warm Redirect', 'చిరునవ్వుతో విషయ మార్పు', 'Enough to stay grateful and keep growing nicely! More importantly, how has your own preparation been going lately?', 'కృతజ్ఞతతో నేర్చుకుంటూ ముందుకు సాగడానికి సరిపడా బాగానే వచ్చింది! సరే గానీ, ఈ మధ్య నీ చదువు ఎలా సాగుతోంది?', 'Graciously sets boundary while keeping room cheerful.', 'నొప్పించకుండా హద్దు ఉంచి మాటను సాఫీగా మార్చుతుంది.'],
      ['Polite Private Line', 'మర్యాదపూర్వక గోప్య సమాధానం', 'I usually keep exact numbers private, though I learned a great deal through the process — glad to share study tips anytime!', 'సాధారణంగా నేను ఖచ్చిత సంఖ్యలను వ్యక్తిగతంగా ఉంచుతాను, కానీ ఆ అనుభవంలో చాలా నేర్చుకున్నాను — చదువు మెలకువలు ఎప్పుడైనా పంచుకుంటాను!', 'Firm dignity without awkward defensiveness.', 'ఆత్మవిశ్వాసంతో వ్యక్తిగత హద్దును నిలుపుతుంది.'],
    ]
  ),
  prompt(
    'resp-16', 'difficult-questions',
    'Unexpected Question You Truly Do Not Know', 'నిజంగా తెలియని క్లిష్ట ప్రశ్న వచ్చినప్పుడు',
    '"Wait explain exactly how this regional policy impacts next year’s municipal tax brackets!"',
    '"వచ్చే ఏడాది పట్టణ పన్ను శ్రేణులపై ఈ ప్రాంతీయ నియమం సరిగ్గా ఎలా ప్రభావం చూపుతుందో చెప్పు!"',
    'Never guess or bluff facts. State clearly what you know and how you will verify the rest.',
    'ఊహించి అబద్ధాలు చెప్పకండి. తెలిసినంత స్పష్టంగా చెప్పి, తెలియని దాన్ని ఎక్కడ సరిచూస్తారో చెప్పండి.',
    [
      ['Honest Boundary + Next Step', 'నిజాయతీ హద్దు + తదుపరి అడుగు', 'Honestly, I have not studied next year’s municipal brackets yet so I will not guess. I can check the official notice after this session and message you.', 'నిజం చెప్పాలంటే వచ్చే ఏడాది పన్ను శ్రేణుల వివరాలు నేను ఇంకా చదవలేదు కాబట్టి ఊహించి చెప్పలేను. సమావేశం తర్వాత అధికారిక నోటీసు చూసి మీకు పంపిస్తాను.', 'Earns deep credibility for intellectual honesty.', 'నిజాయతీపై అపార నమ్మకాన్ని నిర్మిస్తుంది.'],
      ['Partial Fact Clarity', 'తెలిసినంత వరకు స్పష్టత', 'I know the general fee cap stays steady, though exact brackets need checking carefully with the office chart.', 'సాధారణ పరిమితి స్థిరంగా ఉంటుందని తెలుసు కానీ ఖచ్చిత శ్రేణులు కార్యాలయ పట్టికలో చూసి నిర్ధారించుకోవాలి.', 'Protects listeners from confident misinformation.', 'తప్పుడు సమాచారం నుండి వినేవారిని కాపాడుతుంది.'],
    ]
  ),
  prompt(
    'resp-17', 'uncomfortable',
    'Money Borrowed Weeks Ago', 'వారాల క్రితం అప్పుగా ఇచ్చిన డబ్బు గుర్తుచేయడం',
    'A friendly classmate borrowed ₹500 three weeks back and seems to have completely forgotten.',
    'ఒక మిత్రుడు మూడు వారాల క్రితం తీసుకున్న ఐదు వందల రూపాయలను పూర్తిగా మరచిపోయినట్టు ఉన్నాడు.',
    'Keep tone casual, non-accusing, and concrete with an easy return option.',
    'నిందారోపణ లేకుండా సహజంగా, స్పష్టమైన తిరిగి చెల్లించే మార్గంతో గుర్తుచేయండి.',
    [
      ['Light Practical Reminder', 'తేలికైన సున్నిత గుర్తు', 'Hey Ananya! Just checking in kindly — I am wrapping monthly notebook expenses tonight. Could you send back the ₹500 when convenient before Friday?', 'అనన్య! నెలవారీ ఖర్చులు రాసుకుంటున్నాను — వీలైతే శుక్రవారం లోపు ఆ ఐదు వందలు పంపగలవా?', 'Makes repayment clean without shaming embarrassment.', 'సిగ్గు కలిగించకుండా సులువుగా గుర్తుచేస్తుంది.'],
      ['Low-Pressure Option', 'ఒత్తిడి లేని మార్గం', 'No rush today if tight — just wanted to put a quick reminder about the book money from last month whenever free this week.', 'ఈరోజు ఇబ్బంది ఉంటే కంగారు లేదు — ఈ వారంలో వీలైనప్పుడు గత నెల పుస్తకాల డబ్బు గుర్తుపెట్టుకుంటావని చిన్న మాట.', 'Preserves friendship warmth over small sums.', 'చిన్న మొత్తాల వద్ద స్నేహ ఆత్మీయతను కాపాడుతుంది.'],
    ]
  ),
  prompt(
    'resp-18', 'uncomfortable',
    'Interrupting Repeated Gossip Kindly', 'పక్కవారి గురించి చాడీలు ఆపడం',
    '"Come closer — let me tell you why Ravi acted so strange with seniors yesterday haha!"',
    '"దగ్గరికి రా — నిన్న రవి సీనియర్లతో ఎందుకు వింతగా ప్రవర్తించాడో చెబుతా!"',
    'Step smoothly away from gossip without lecturing or humiliating the speaker.',
    'ఉపన్యాసాలు ఇచ్చి అవమానించకుండా సున్నితంగా ఆ సంభాషణ నుండి పక్కకు మళ్ళించండి.',
    [
      ['Gentle Positive Pivot', 'మృదువైన సానుకూల మార్పు', 'I usually avoid talking through someone’s private day when they are not around — by the way, did tomorrow’s lab schedule get posted yet?', 'ఎవరైనా లేని సమయంలో వారి వ్యక్తిగత విషయాలు మాట్లాడకుండా ఉండాలని నా ఆలోచన — అటుంచి రేపటి ల్యాబ్ టైమ్‌టేబుల్ వచ్చిందా?', 'Clean dignity boundary plus immediate smooth redirect.', 'నైతిక హద్దును ఉంచి సంభాషణను సులువుగా మార్చుతుంది.'],
      ['Neutral Exit Step', 'తటస్థ విరమణ', 'Honestly, I prefer letting Ravi explain his own things if he wants. Heading over to grab water before class!', 'నిజం చెప్పాలంటే రవి విషయాలు తానే చెప్పుకుంటే బాగుంటుంది. క్లాస్ ముందు మంచినీళ్ళు తాగి వస్తాను!', 'Refuses gossip calmly with zero moral superiority.', 'అహంకారం లేకుండా ప్రశాంతంగా పక్కకు జరుగుతుంది.'],
    ]
  ),
  prompt(
    'resp-19', 'professional',
    'Spotting Your Own Mistake After Sending', 'మెయిల్ లేదా నివేదిక పంపాక తప్పు గుర్తించడం',
    'Ten minutes after emailing schedule charts to your coordinator, you spot a wrong date row.',
    'సమన్వయకర్తకు సమయ పట్టిక పంపిన పది నిమిషాల తర్వాత అందులో తారీఖు తప్పు కనిపించింది.',
    'Follow up promptly in one concise message owning the fix cleanly without dramatic panic.',
    'భయపడకుండా, సాకులు వెతకకుండా సరిదిద్దిన సమాచారాన్ని క్లుప్తంగా వెంటనే పంపండి.',
    [
      ['Clean Fast Correction', 'త్వరిత స్పష్ట సవరణ', 'Quick update: please use this corrected chart — row four now shows Friday, April 18 instead of 17. Apologies for the extra message.', 'త్వరిత సవరణ: దయచేసి సరిదిద్దిన ఈ పట్టికను చూడండి — నాలుగో వరుసలో ఏప్రిల్ 17 బదులు శుక్రవారం 18 గా మార్చాము. అదనపు సందేశానికి క్షమించండి.', 'Prompt tidy ownership builds instant workplace trust.', 'వేగవంతమైన బాధ్యత పని స్థలంలో నమ్మకాన్ని పెంచుతుంది.'],
      ['Subject-Line Clarity', 'శీర్షికలో స్పష్టత', 'Sending updated version v2 with verified dates highlighted neatly at top so you do not have to hunt differences.', 'తేడాలు వెతకాల్సిన అవసరం లేకుండా పైభాగంలోనే సరైన తారీఖులు గుర్తుపెట్టి కొత్త ఫైలు పంపుతున్నాను.', 'Respects busy readers with effortless scan clarity.', 'చదివేవారి సమయాన్ని ఆదా చేస్తుంది.'],
    ]
  ),
  prompt(
    'resp-20', 'professional',
    'Clarifying Vague Task Instructions', 'అస్పష్ట పని సూచనలకు స్పష్టత తీసుకోవడం',
    '"Prepare a quick brief for the community meeting — make sure it covers everything important cleanly!"',
    '"సమాజ సమావేశం కోసం త్వరగా ఒక నివేదిక సిద్ధం చెయి — ముఖ్యమైనవన్నీ అందులో బాగా ఉండాలి!"',
    'Confirm audience, length, and top two priorities upfront before investing hours blindly.',
    'గంటల తరబడి పని చేసేముందే ఎవరి కోసం, ఎంత నిడివి, ఏ రెండు ముఖ్య అంశాలు కావాలి అని ముందు అడగండి.',
    [
      ['Smart Upfront Check', 'ముందస్తు స్పష్టత ప్రశ్న', 'Glad to prepare that smoothly. Should this be a crisp one-page note for parents focusing mainly on timings and transport?', 'సంతోషంగా సిద్ధం చేస్తాను. ఇది తల్లిదండ్రుల కోసం సమయం, రవాణా వివరాలతో ఒక పేజీ సంక్షిప్త నోటులా ఉంటే సరిపోతుందా?', 'Prevents wasted rewrites cleanly.', 'అనవసర పునఃరచనను ముందే నివారిస్తుంది.'],
      ['Deadline Alignment', 'గడువు నిర్ధారణ', 'Got it — would sharing an initial draft by Thursday four leave enough time for your edits?', 'అర్థమైంది — గురువారం నాలుగింటికి మొదటి నమూనా చూపిస్తే మీ సవరణలకు సమయం సరిపోతుందా?', 'Proactive timing alignment shows steady reliability.', 'ముందస్తు సమయ సమన్వయం విశ్వసనీయతను చూపుతుంది.'],
    ]
  ),
];

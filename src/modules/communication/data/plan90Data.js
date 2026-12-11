const bi = (en, te) => ({ en, te });

export const PLAN_90_PHASES = [
  { id: 1, start: 1, end: 15, title: bi('Phase 1 · Clarity & Calm Foundations (Days 1–15)', 'దశ 1 · స్పష్టత మరియు ప్రశాంత పునాదులు (రోజులు 1–15)') },
  { id: 2, start: 16, end: 30, title: bi('Phase 2 · Active Listening & Presence (Days 16–30)', 'దశ 2 · శ్రద్ధగా వినడం & పూర్తి హాజరు (రోజులు 16–30)') },
  { id: 3, start: 31, end: 45, title: bi('Phase 3 · Warm Everyday Connection (Days 31–45)', 'దశ 3 · ఆత్మీయ రోజువారీ అనుబంధం (రోజులు 31–45)') },
  { id: 4, start: 46, end: 60, title: bi('Phase 4 · Emotion & Respectful Boundaries (Days 46–60)', 'దశ 4 · భావోద్వేగ నియంత్రణ & గౌరవ హద్దులు (రోజులు 46–60)') },
  { id: 5, start: 61, end: 75, title: bi('Phase 5 · Persuasion, Conflict & Stories (Days 61–75)', 'దశ 5 · సమన్వయం, ఘర్షణ పరిష్కారం & కథనం (రోజులు 61–75)') },
  { id: 6, start: 76, end: 90, title: bi('Phase 6 · Leadership & Lifelong Style (Days 76–90)', 'దశ 6 · నాయకత్వం & మీ స్వంత సంభాషణ శైలి (రోజులు 76–90)') },
];

const DAILY_SEEDS = [
  // Phase 1: Days 1-15
  ['Name Before Asking', 'అడిగే ముందు పేరుతో పలకరించడం', 'Greet one family member or peer by name and smile before stating your request.', 'ఏదైనా అడిగే ముందు కుటుంబ సభ్యుడిని లేదా మిత్రుడిని పేరుతో చిరునవ్వుతో పలకరించండి.'],
  ['The 3-Second Breath Pause', 'మాట ముందు మూడు సెకన్ల శ్వాస విరామం', 'Wait three calm seconds before replying to one unexpected comment or text today.', 'అనుకోని మాట లేదా సందేశం వచ్చినప్పుడు వెంటనే బదులివ్వకుండా మూడు సెకన్లు ఆగి స్పందించండి.'],
  ['Add Helpful Context', 'సందర్భాన్ని జత చేసి చెప్పడం', 'Include the "why" in one short sentence whenever assigning or requesting a small favor.', 'చిన్న సహాయం అడిగేటప్పుడు "ఎందుకు" అనే విషయాన్ని ఒక చిన్న వాక్యంలో కలిపి చెప్పండి.'],
  ['Trim One Ramble', 'అనవసర మాటలు తగ్గించడం', 'State an everyday update in under three crisp sentences without extra detours.', 'ఈరోజు ఒక సమాచారాన్ని పక్క కథలు లేకుండా మూడు సూటి వాక్యాల్లో చెప్పి చూడండి.'],
  ['Steady Uncrossed Posture', 'వదులైన బహిరంగ భంగిమ', 'Keep hands relaxed and shoulders open during one two-minute conversation.', 'రెండు నిమిషాల సంభాషణలో చేతులు కట్టకుండా వదులైన భంగిమలో నిలబడండి.'],
  ['Eye Contact Greeting', 'కళ్ళలోకి చూసి పలకరించడం', 'Lift your eyes from every screen when thanking a shopkeeper, guard, or relative.', 'షాపు వద్ద లేదా ఇంట్లో కృతజ్ఞత చెప్పేటప్పుడు ఫోన్ నుండి కళ్ళు ఎత్తి ముఖం చూసి మాట్లాడండి.'],
  ['Clear Time & Place', 'ఖచ్చిత సమయం, స్థలం చెప్పడం', 'Confirm exact clock time and clear landmark in one appointment or meetup text.', 'కలిసే సందేశంలో ఖచ్చిత సమయం మరియు స్పష్టమైన గుర్తును తప్పక రాయండి.'],
  ['Drop One Sarcastic Joke', 'వ్యంగ్య హాస్యాన్ని ఆపడం', 'Pause and replace one teasing joke that might sting someone with genuine warmth.', 'ఎవరినైనా చిన్నగా నొప్పించే వ్యంగ్య మాటను ఆపి ఆప్యాయ మాటతో మార్చండి.'],
  ['Plain Everyday Words', 'సరళమైన రోజువారీ పదాలు', 'Explain a confusing concept or rule cleanly using simple kitchen-table language.', 'క్లిష్టమైన విషయాన్ని పెద్ద పదాలు లేకుండా ఇంట్లో అందరికీ అర్థమయ్యేలా చెప్పండి.'],
  ['Even Calm Volume', 'సమతుల్య స్వర స్థాయి', 'Notice if rushing makes your voice sharp, and lower speed ten percent intentionally.', 'హడావిడిలో స్వరం కఠినమవుతుంటే గమనించి వేగాన్ని కొద్దిగా తగ్గించి మాట్లాడండి.'],
  ['Sincere Specific Thanks', 'నిర్దిష్టమైన హృదయపూర్వక కృతజ్ఞత', 'Name the exact small help someone gave you instead of dropping an automatic thank you.', 'ఊరికే "థాంక్స్" అనకుండా వారు చేసిన నిర్దిష్ట సహాయాన్ని గుర్తుచేసి కృతజ్ఞత చెప్పండి.'],
  ['Zero Self-Belittling Humor', 'మిమ్మల్ని మీరే తక్కువ చేసుకోకుండా ఉండడం', 'Spot one habit of calling yourself silly before trying new work and skip it today.', 'కొత్త పని చేసే ముందు మిమ్మల్ని మీరే తక్కువ చేసుకునే మాటను ఈరోజు వదిలేయండి.'],
  ['Screen Face-Down Listen', 'ఫోన్ ముఖం కిందికి పెట్టి వినడం', 'Turn your phone upside down for five whole minutes while someone close shares their day.', 'దగ్గరివారు తమ రోజు గురించి చెబుతున్నప్పుడు ఐదు నిమిషాలు ఫోన్ కిందికి పెట్టి వినండి.'],
  ['Honest Check Before Sending', 'పంపే ముందు స్వరం సరిచూసుకోవడం', 'Re-read one busy message aloud softly before hitting send to make sure tone sounds polite.', 'బిజీలో ఒక సందేశం పంపేముందు పైకి చదివి స్వరం మర్యాదగా ఉందో లేదో చూడండి.'],
  ['Week-Two Reflection', 'రెండు వారాల ప్రశాంత సమీక్ష', 'Look back gently on which one habit felt easiest across Days 1–14.', '1 నుండి 14 రోజుల్లో ఏ చిన్న అలవాటు మీకు సహజంగా కుదిరిందో మనసులో గుర్తుచేసుకోండి.'],

  // Phase 2: Days 16-30
  ['Listen Without Interrupting', 'మధ్యలో ఆపకుండా వినడం', 'Let someone finish their full thought plus one full silent second before answering.', 'ఎదుటివారి మాట పూర్తిగా అయిపోయిన తర్వాత ఒక సెకను ఆగేదాకా మాట్లాడకండి.'],
  ['Name Emotion Before Advice', 'సలహాకు ముందు భావాన్ని గుర్తించడం', 'Reflect how a tired friend feels ("Sounds exhausting!") before sharing any tip.', 'సలహా చెప్పేముందే అలసిన మిత్రుడి భావాన్ని ("చాలా అలసటగా ఉంది కదూ!") అని పలకరించండి.'],
  ['Open Curious Question', 'ఆసక్తికర బహిరంగ ప్రశ్న', 'Ask one "What" or "How" question today instead of a quick yes-or-no check.', 'అవును-కాదు ప్రశ్న బదులు "ఎలా" లేదా "ఏమిటి" అనే ఒక ఆసక్తికర ప్రశ్న వేయండి.'],
  ['Fair Summary Check', 'వినబడిన దాన్ని సరిచూసుకోవడం', 'Summarize complex plans back briefly ("Wait — Thursday four at West Gate, correct?") to prevent drift.', 'ముఖ్య ప్రణాళికను "గురువారం నాలుగింటికి పడమర గేటు — సరిపోతుందా?" అని తిరిగి సరిచూసుకోండి.'],
  ['Observe Silence Gently', 'నిశ్శబ్ద సంకేతాలను గమనించడం', 'Notice if one quiet friend pulled back mid-chatter and invite them comfortably.', 'మాటల మధ్య ఎవరైనా నిశ్శబ్దంగా వెనక్కి తగ్గితే ఆప్యాయంగా వారిని పలకరించండి.'],
  ['No Mind-Reading Assumptions', 'ఊహించుకోకుండా అడగడం', 'Replace one tense guess ("Clearly they stayed mad!") with a calm neutral check-in.', '"వారికి కోపం వచ్చిందేమో!" అని ఊహించే బదులు ప్రశాంతంగా అడిగి స్పష్టత తీసుకోండి.'],
  ['Step Closer Instead of Shouting', 'అరవకుండా దగ్గరికి వెళ్ళడం', 'Walk into the room instead of calling loudly across hallways or kitchens.', 'గది అవతలి నుండి అరవకుండా దగ్గరికి వెళ్ళి మృదువుగా మాట్లాడండి.'],
  ['Verify Voice Over Cold Text', 'చల్లని అక్షరాల బదులు మాట', 'Switch a confusing 6-text thread into one quick two-minute friendly voice call.', 'అపార్థం పెరుగుతున్న టెక్స్ట్ చాట్‌ను రెండు నిమిషాల ఆత్మీయ ఫోన్ మాటతో తేల్చండి.'],
  ['Teach Without Taking Controls', 'చేతులు లాక్కోకుండా నేర్పించడం', 'Guide an elder or learner verbally letting their own hands tap every button patiently.', 'పెద్దవారికి ఫోన్ లేదా పని నేర్పేటప్పుడు మీరే నొక్కేయకుండా ఓపికగా వారికి చూపించండి.'],
  ['Tailor Words for Listeners', 'వినేవారికి తగినట్టు మాట మలచడం', 'Adjust examples simply so both a younger sibling and grandparent enjoy your story.', 'చిన్నపిల్లలకూ పెద్దవారికి ఇద్దరికీ అర్థమయ్యేలా సులభ ఉదాహరణలతో చెప్పండి.'],
  ['Clean Verbal Directions', 'స్పష్ట దశలవారీ దారి సూచనలు', 'Use two unforgettable visual landmarks when guiding anyone through turns.', 'ఎవరికైనా దారి చెప్పేటప్పుడు కంటికి కనిపించే రెండు స్పష్ట గుర్తులతో చెప్పండి.'],
  ['Drop "I Told You So"', '"నేను ముందే చెప్పాగా" అనకుండా ఉండడం', 'Skip smug hindsight comments when someone makes a small slip; help steady the next step.', 'ఎవరైనా చిన్న పొరపాటు చేసినప్పుడు ఎత్తిపొడుపు మాటలు మాని తదుపరి సాయం అందించండి.'],
  ['Respect Busy Clocks', 'అవతలివారి సమయాన్ని గౌరవించడం', 'Ask "Do you have two calm minutes right now?" before jumping into long details.', 'పెద్ద విషయం చెప్పేముందు "ఇప్పుడు రెండు నిమిషాలు ఖాళీ ఉందా?" అని ముందుగా అడగండి.'],
  ['Receive Praise Without Shrinking', 'ప్రశంసను తగ్గించుకోకుండా స్వీకరించడం', 'Say clear warm "Thank you!" when complimented instead of brushing effort aside.', 'ఎవరైనా మెచ్చుకున్నప్పుడు "అబ్బే ఏం లేదు" అనకుండా చిరునవ్వుతో "ధన్యవాదాలు!" అనండి.'],
  ['Month-One Halfway Pause', 'మొదటి నెల ముగింపు ఆత్మపరిశీలన', 'Write three lines noting how calmer listening shifted your daily conversations.', 'శ్రద్ధగా వినడం వల్ల మీ రోజువారీ మాటల్లో వచ్చిన మార్పును మూడు లైన్లలో గుర్తుచేసుకోండి.'],

  // Phase 3: Days 31-45
  ['Enter Circles Through Listening', 'వినడం ద్వారా బృందంలో కలవడం', 'Join a group conversation by listening ten seconds first and echoing their current topic.', 'కొత్త బృందంలో చేరేముందు పది సెకన్లు విని, వారు మాట్లాడుతున్న అంశంపైనే చిన్న మాట కలపండి.'],
  ['Include Someone at Edges', 'మూలన ఉన్నవారిని కలుపుకోవడం', 'Draw one quiet shy peer into a shared task or warm circle by name.', 'బిడియంతో అంచున ఉన్న సహచరుడిని పేరుతో పిలిచి చిన్న పనిలో కలుపుకోండి.'],
  ['Gentle Shared-Space Opener', 'పరిసరాల గురించి తేలిక పలకరింపు', 'Break quiet elevator or waiting-room ice using safe friendly local observations.', 'నిశ్శబ్ద సమయాల్లో వ్యక్తిగత ప్రశ్నలు లేకుండా వాతావరణం గురించి తేలిక మాట కలపండి.'],
  ['Respect Elder Intent First', 'పెద్దల ప్రేమను ముందు గుర్తించడం', 'Validate a senior’s caring heart aloud before gently proposing a safer plan.', 'పెద్దవారి సూచనలోని జాగ్రత్తను ముందు మెచ్చుకొని, ఆపై మృదువుగా మీ ఆలోచన చెప్పండి.'],
  ['Low-Pressure Invitation', 'ఒత్తిడి లేని ఆత్మీయ ఆహ్వానం', 'Offer clear time plus easy exit comfort ("Happy if free, zero pressure!") when inviting.', 'ఆహ్వానించేటప్పుడు స్పష్టమైన సమయంతో పాటు ఇబ్బంది లేని స్వేచ్ఛను ఇవ్వండి.'],
  ['Non-Blaming Observation', 'నింద లేని వాస్తవ ప్రస్తావన', 'Describe a household glitch purely using Observation + Impact + Request without labels.', 'సమస్య చెప్పేటప్పుడు వ్యక్తిని నిందించకుండా జరిగిన వాస్తవాన్ని మృదువుగా చెప్పండి.'],
  ['Sit Beside Grief Quietly', 'బాధ పక్కన నిశ్శబ్ద తోడు', 'Resist quick "At least…" silver linings and validate hard disappointment first.', '"అంతా మంచికే" అని తొందరపడకుండా ముందు వారి బాధను నిజాయతీగా వినండి.'],
  ['Excuse-Free 24-Hour Repair', 'సాకులు లేని 24 గంటల సవరణ', 'Offer one direct honest apology within a day if stress made your tone sharp.', 'ఒత్తిడిలో ఎవరితోనైనా కఠినంగా మాట్లాడితే 24 గంటల్లోపే సాకులు లేకుండా క్షమాపణ చెప్పండి.'],
  ['Honest Calendar Boundaries', 'నిజాయతీ సమయ సమాచారం', 'State real schedule limits clearly upfront instead of saying yes only to cancel late.', 'కుదరని సమయానికి మొహమాటంతో సరే అనకుండా ముందే నిజాయతీగా చెప్పండి.'],
  ['30-Second Distant Warm Ping', 'దూరపు మిత్రునికి చిన్న పలకరింపు', 'Send a brief guilt-free audio memory or warm check-in to an old friend far away.', 'చాలా కాలంగా మాట్లాడని మిత్రునికి అపరాధ భావం పెట్టకుండా చిన్న ఆత్మీయ సందేశం పంపండి.'],
  ['Praise One Effort Privately', 'ఒకరి కృషిని ప్రైవేట్‌గా మెచ్చుకోవడం', 'Send a sincere message celebrating a quiet helper whose daily work goes unnoticed.', 'ఎవరూ గమనించని నిశ్శబ్ద సహాయకుడి కృషిని మనస్ఫూర్తిగా అభినందించండి.'],
  ['Normalize Anxiety Gently', 'భయాన్ని సహజమని ఓదార్చడం', 'Calm a nervous learner by sharing how natural pre-start jitters feel for everyone.', 'కొత్త పని ముందు భయపడేవారికి ఆ తడబాటు ప్రతి ఒక్కరికీ సహజమేనని ధైర్యం చెప్పండి.'],
  ['Remember One Personal Detail', 'ఒక చిన్న వ్యక్తిగత వివరాన్ని గుర్తుంచుకోవడం', 'Follow up kindly on someone’s sibling exam, clinic visit, or plant recovery they mentioned.', 'గతంలో వారు చెప్పిన కుటుంబ ఆరోగ్యం లేదా పరీక్ష గురించి ఆప్యాయంగా అడగండి.'],
  ['No-Gossip Gentle Pivot', 'చాడీల నుండి సున్నితంగా తప్పుకోవడం', 'Redirect backstage gossip cleanly onto present facts or daily helpful tasks.', 'పక్కవారి గురించిన అనవసర చాడీల మాటలను నొప్పించకుండా పని వైపు మళ్ళించండి.'],
  ['Day-45 Social Check-In', 'నలభై ఐదో రోజు అనుబంధ సమీక్ష', 'Review which daily habit made friendships or home rooms feel warmer this fortnight.', 'ఈ పక్షం రోజుల్లో ఏ అలవాటు ఇంటి లేదా స్నేహ వాతావరణాన్ని చల్లబరిచిందో గుర్తుచేసుకోండి.'],

  // Phase 4: Days 46-60
  ['Catch Physical Heat Cues', 'కోపపు శరీర సంకేతాలను పట్టడం', 'Spot tight jaw or warm cheeks early and slow breathing down before first words leave.', 'గొంతు లేదా ఛాతీలో వేడి పెరుగుతున్నప్పుడే మొదటి మాట రాకముందు ఊపిరి నెమ్మది చేయండి.'],
  ['Firm Honest Plain "No"', 'అబద్ధాలు లేని స్పష్ట "కుదరదు"', 'Say a polite direct no without inventing fake headaches or busy family excuses.', 'కల్పిత అబద్ధపు సాకులు లేకుండా మర్యాదగా, స్పష్టంగా "కుదరదు" అని చెప్పండి.'],
  ['Named Return Clock Time-Out', 'తిరిగి వచ్చే సమయం చెప్పి విరామం', 'Practice stepping away from heated talk with an exact return time rather than slamming doors.', 'కోపం ఎక్కువైనప్పుడు తలుపులు బాదకుండా ఫలానా సమయానికి వచ్చి మాట్లాడుదామని విరామం తీసుకోండి.'],
  ['Hold Ground Gently Twice', 'మృదువుగా అదే మాటపై నిలబడడం', 'Repeat a clear boundary twice politely (broken-record) if someone pushes playfully.', 'ఎవరైనా పట్టుబట్టినా కోపం లేకుండా మీ నిర్ణయాన్ని మళ్ళీ ప్రశాంతంగా చెప్పండి.'],
  ['Decode Vague Criticism', 'అస్పష్ట విమర్శకు స్పష్టత అడగడం', 'Ask "Which exact piece would help most to refine?" instead of defending bruised pride.', 'కఠిన విమర్శ వచ్చినప్పుడు ప్రతిదాడి చేయకుండా "ఏ భాగం మారిస్తే బాగుంటుంది?" అని అడగండి.'],
  ['Praise Publicly, Coach Privately', 'నలుగురిలో ప్రశంస, ప్రైవేట్‌గా సవరణ', 'Keep corrections one-on-one and low-voiced while sharing credit loudly in front of rooms.', 'అందరి ముందు సహచరుడిని ప్రశంసించి, చిన్న సవరణను పక్కకు తీసుకెళ్ళి మృదువుగా చెప్పండి.'],
  ['Study Window Reunion Plan', 'చదువు సమయానికి ప్రేమపూర్వక ప్రణాళిక', 'Pair clear focus boundaries at home with an enthusiastic promise to join family afterward.', 'చదువుకునే గంటలు స్పష్టంగా చెప్తూనే, ఆ తర్వాత కుటుంబంతో కలిసే సమయాన్ని ఆనందంగా చెప్పండి.'],
  ['Let Fake Guilt Hooks Slide', 'అపరాధపు ఉచ్చులకు లొంగకపోవడం', 'Hold an ethical boundary firmly when manipulative peers murmur "Real friends would cheat!"', 'తప్పు పని చేయమని ఎవరైనా భావోద్వేగ ఒత్తిడి పెట్టినా ప్రశాంతంగా విలువలపై నిలబడండి.'],
  ['Replace "You" Accusations With "I"', '"నీవు" నిందల బదులు "నాకు" మాటలు', 'Express hurt feelings starting with "I felt worried when…" rather than attacking labels.', '"నీవు ఎప్పుడూ..." అనే బదులు "అది జరిగినప్పుడు నాకు ఆందోళన కలిగింది" అని చెప్పండి.'],
  ['Separate Work Flaw From Self-Worth', 'పని లోపాన్ని వ్యక్తిగత విలువ నుండి వేరు చేయడం', 'Notice draft edits neutrally as step two of learning rather than proof you fail.', 'నివేదికలో తప్పును మీ అసమర్థతగా కాకుండా కేవలం నేర్చుకునే దశగా చూడండి.'],
  ['Protect Calm Digital Silence', 'రాత్రి వేళ ప్రశాంత సందేశ హద్దు', 'Wait until calm morning hours to reply clearly to non-urgent stressful messages.', 'అత్యవసరం కాని ఒత్తిడి సందేశాలకు రాత్రివేళ తొందరపడకుండా ఉదయం ప్రశాంతంగా జవాబు ఇవ్వండి.'],
  ['Fair Non-Defensive Listening', 'రక్షణాత్మకత లేకుండా వినడం', 'Listen to a tough complaint from a peer right through to its end without cutting in once.', 'ఎదుటివారి ఫిర్యాదును ఒక్కసారి కూడా మధ్యలో అడ్డుకోకుండా పూర్తిగా వినండి.'],
  ['Speak Truth With Warm Softness', 'నిజాన్ని కఠినం లేకుండా మృదువుగా చెప్పడం', 'Deliver honest feedback without sugarcoating lies AND without stinging sarcasm.', 'అబద్ధం చెప్పకుండా, గాయపరచకుండా మృదువైన నిజాయతీతో అభిప్రాయాన్ని చెప్పండి.'],
  ['Decline Unpaid Overload Politely', 'అధిక భారాన్ని మర్యాదగా నిరాకరించడం', 'Negotiate realistic priority order ("Can finish A by four — B moves to morning?") calmly.', 'అన్ని పనులు ఒకేసారి అడిగితే ఏది ముందు చేయాలో ప్రశాంతంగా ప్రాధాన్యత అడగండి.'],
  ['Two-Month Emotional Poise Audit', 'రెండు నెలల భావోద్వేగ నియంత్రణ సమీక్ష', 'Celebrate one situation you handled steadily this week that used to spark instant heat.', 'గతంలో వెంటనే కోపం తెప్పించే సందర్భాన్ని ఈ వారం ఎంత ప్రశాంతంగా దాటారో గమనించండి.'],

  // Phase 5: Days 61-75
  ['Pass Carl Rogers Fair Summary', 'ఎదుటివారి వాదనను వారే మెచ్చేలా వివరించడం', 'Restate the other person’s point until they nod sincerely BEFORE presenting your view.', 'మీ అభిప్రాయం చెప్పేముందు అవతలివారి ఆలోచనను వారే అవునని తల ఊపేలా ముందు వివరించండి.'],
  ['Spot Hidden Shared Interests', 'డిమాండ్ల కింద ఉన్న ఉమ్మడి అవసరాలు చూడడం', 'Ask calmly what safety, rest, or clarity need hides behind someone’s stubborn rule.', 'మొండి డిమాండ్ వెనుక ఉన్న నిజమైన భయాన్నీ అవసరాన్నీ అడిగి తెలుసుకోండి.'],
  ['Put Problems Between Sides', 'సమస్యను మధ్యలో పెట్టి కలిసి చూడడం', 'Move physically beside teammates inspecting facts jointly instead of pointing across tables.', 'ఎదురెదురుగా నిందించుకోకుండా పక్కపక్కనే కూర్చొని ఉమ్మడి ఆధారాలను కలిసి చూడండి.'],
  ['Open Stories Mid-Action', 'కథను నేరుగా మలుపుతో మొదలుపెట్టడం', 'Cut long travel backstories and open a real memory straight inside the turning scene.', 'సుదీర్ఘ ముందుమాట వదిలేసి కథను సరిగ్గా కీలక సంఘటనతోనే ఆసక్తిగా మొదలుపెట్టండి.'],
  ['Add One Sensory Detail', 'ఒక స్పష్ట ఇంద్రియ దృశ్యాన్ని చేర్చడం', 'Paint color, sound, or pace briefly so listeners visualize your 60-second memory.', 'చిన్న కథలో కళ్ళకు కట్టేలా ఒక రంగు లేదా శబ్ద దృశ్యాన్ని చేర్చి చెప్పండి.'],
  ['Share Authentic Flawed Lessons', 'నిజ జీవిత పొరపాటు పాఠాన్ని పంచుకోవడం', 'Encourage nervous beginners with one true story of stumbling before steadying.', 'భయపడే కొత్తవారికి మీరు కూడా మొదట్లో ఎలా తడబడి నేర్చుకున్నారో చిన్న కథ చెప్పండి.'],
  ['Two-Option Helpful Escalation', 'రెండు పరిష్కారాలతో సమస్యను చెప్పడం', 'Present unexpected setbacks alongside two thoughtful practical options ready to pick.', 'ఏదైనా ఆటంకం ఎదురైతే కేవలం ఫిర్యాదు చేయకుండా రెండు సులభ ప్రత్యామ్నాయాలతో చెప్పండి.'],
  ['Honor Confidentiality Strictly', 'నమ్మకంగా చెప్పిన రహస్యాన్ని కాపాడడం', 'Guard private worries trusted peers shared with you cleanly across every friend circle.', 'ఒకరు నమ్మకంతో చెప్పిన వ్యక్తిగత విషయాన్ని ఏ గుంపులోనూ బయటపెట్టకుండా కాపాడండి.'],
  ['Calm Question on Ambiguity', 'అస్పష్ట ఆదేశంపై ముందే స్పష్టత అడగడం', 'Confirm scope, length, and deadline in one concise check before starting multi-hour tasks.', 'పెద్ద పని మొదలుపెట్టే ముందే పరిధి, గడువును ఒక చిన్న ప్రశ్నతో నిర్ధారించుకోండి.'],
  ['Practice 1-Minute Interview Frame', 'ఒక నిమిషపు ఇంటర్వ్యూ క్రమాన్ని సాధన చేయడం', 'Rehearse Situation -> Action -> Result cleanly out loud for one personal challenge.', 'సందర్భం -> మీరు చేసిన పని -> ఫలితం క్రమంలో ఒక్క నిమిషం స్పష్టంగా మాట్లాడండి.'],
  ['Give Gracious Group Credit', 'బృంద విజయాలను సహచరులతో పంచుకోవడం', 'Spotlight silent behind-the-scenes contributors by name inside team updates.', 'బృంద సమావేశంలో వెనుక నుండి కష్టపడిన సహచరుల పేరు ప్రస్తావించి గౌరవించండి.'],
  ['Invite Sidelined Voices in Debates', 'చర్చలో నిశ్శబ్ద సహచరులకు అవకాశం ఇవ్వడం', 'Create breathing room in lively talks inviting quiet thinkers cleanly before deciding.', 'బిగ్గరగా సాగే చర్చలో ప్రశాంత ఆలోచనాపరుల మాటలను గౌరవంగా ఆహ్వానించండి.'],
  ['Shut Interruptions Calmly', 'మధ్యలో ఆపేవారిని హుందాగా ఆపడం', 'Practice holding space smoothly ("Finishing this thought in eight calm seconds!") with smiles.', 'మాట మధ్యలో ఎవరైనా దూరితే కోపం లేకుండా "ఎనిమిది సెకన్లలో ముగిస్తాను" అని కొనసాగండి.'],
  ['Zero-Bluff Honest Unknowns', 'తెలియని విషయాన్ని నిజాయతీగా ఒప్పుకోవడం', 'Answer one tricky question honestly ("Let me verify exact numbers rather than guessing!").', 'తెలియని ప్రశ్నకు అబద్ధం ఆడకుండా "సరిచూసుకొని ఖచ్చితంగా చెబుతాను" అనడం సాధన చేయండి.'],
  ['Day-75 Mastery Check-In', 'డెబ్బై ఐదో రోజు నైపుణ్య సమీక్ష', 'Record one short 60-second audio story on growth you noticed over ten steady weeks.', 'పది వారాల్లో మీరు గమనించిన మార్పుపై 60 సెకన్ల చిన్న ఆడియో కథను రికార్డ్ చేసి చూడండి.'],

  // Phase 6: Days 76-90
  ['Executive First-Line Clarity', 'మొదటి వాక్యంలోనే అసలు విషయం', 'Put requested decision and timing in line one of an important work or study note.', 'ముఖ్యమైన సందేశంలో మొదటి వాక్యంలోనే ఏ నిర్ణయం, ఎప్పటిలోపు కావాలో స్పష్టంగా పెట్టండి.'],
  ['Proactive Early Warning Notice', 'సమస్యను పరిష్కారంతో ముందే చెప్పడం', 'Flag potential schedule delays as early as spotted along with one realistic backup.', 'ఆలస్యం అనిపించిన వెంటనే దాన్ని దాచకుండా ఒక తాత్కాలిక పరిష్కారంతో ముందే తెలియజేయండి.'],
  ['Live 60-Second Self-Introduction', 'సహజ అరవై సెకన్ల స్వీయ పరిచయం', 'Refine your Present -> Real Action -> Team Purpose intro without memorized clichés.', 'బట్టీ పదాలు లేకుండా వర్తమానం -> నిజ పని -> లక్ష్యం క్రమంలో మీ పరిచయాన్ని మెరుగుపరచండి.'],
  ['Turn Gaps Into Honest Assets', 'విరామాన్ని శక్తిగా చూపడం', 'Articulate life responsibilities, steady patience, and self-learning clearly and proudly.', 'జీవిత విరామాలు లేదా బాధ్యతల నుండి నేర్చుకున్న ఓర్పును, నైపుణ్యాన్ని గౌరవంగా చెప్పడం చూడండి.'],
  ['Thoughtful Closing Questions', 'చివరిలో ఆలోచనాత్మక ప్రశ్నలు', 'Draft three genuine mission-focused closing questions ready for mentors or interviews.', 'ఇంటర్వ్యూ లేదా గురువులతో సమావేశం చివరలో అడగడానికి మూడు ఆలోచనాత్మక ప్రశ్నలు రాయండి.'],
  ['Use Calm 4-Second Pause Recovery', 'నాలుగు సెకన్ల ప్రశాంత విరామంతో కోలుకోవడం', 'Embrace a calm three-second water or breath silence during practice without rushing fillers.', 'మాట తడబడినప్పుడు "ఉమ్..." అనకుండా మూడు సెకన్ల ప్రశాంత మౌనం వహించడం సాధన చేయండి.'],
  ['Speak Without Slide Dependence', 'స్లైడ్లు లేకున్నా స్పష్టంగా వివరించడం', 'Explain a two-minute topic clearly using one simple home analogy instead of screens.', 'తెర సహాయం లేకుండానే ఇంటి పోలికతో ఒక విషయాన్ని రెండు నిమిషాలు స్పష్టంగా వివరించండి.'],
  ['Delegate Outcome With Trust', 'నమ్మకంతో బాధ్యత అప్పగించడం', 'Share Intent + Finished Goal + Check-In Timing clearly instead of controlling small steps.', 'ఉద్దేశం + తుది లక్ష్యం + సమీక్ష సమయం చెప్పి సహచరుడికి పని చేసే స్వేచ్ఛను ఇవ్వండి.'],
  ['Write One Gratitude Letter', 'కృతజ్ఞతతో ఒక ఆత్మీయ సందేశం రాయడం', 'Send an honest heartfelt appreciation note to a teacher, mentor, or patient family supporter.', 'మీకు సహాయం చేసిన గురువుకు లేదా కుటుంబ సభ్యునికి హృదయపూర్వక కృతజ్ఞతా లేఖ పంపండి.'],
  ['Notice Your Personal Drift Cue', 'మీ అలసట ఒత్తిడి సంకేతాన్ని పట్టడం', 'Spot tired-evening triggers early (hunger, rushing) before they harden your voice tone.', 'ఆకలి లేదా అలసట వల్ల మీ స్వరం ఎప్పుడు కఠినమవుతుందో ఐదు సెకన్ల ముందే గుర్తించండి.'],
  ['Protect Gentle Self-Respect', 'మృదువైన ఆత్మగౌరవాన్ని నిలుపుకోవడం', 'Celebrate real courage in everyday small truth-telling rather than seeking spotless perfection.', 'తప్పులు లేని నటన కంటే రోజువారీ నిజాయతీ, మర్యాదలో ఉన్న నిజమైన ధైర్యాన్ని గౌరవించండి.'],
  ['Adapt Without Becoming Fake', 'నకిలీ లేకుండా సందర్భానికి మారడం', 'Match formal, friendly, or elder rooms warmly while keeping your honest core character intact.', 'సభకు, ఇంటికి తగ్గట్టుగా మీ స్వరం మారినా అసలు నిజాయతీ మాత్రం ఎల్లప్పుడూ స్థిరంగా ఉంచండి.'],
  ['Teach One Helpful Habit Forward', 'ఒక మంచి అలవాటును పంచుకోవడం', 'Share one practical listening or pause trick naturally with a younger learner or peer.', 'మీకు బాగా ఉపయోగపడిన ఒక వినడం లేదా ఆగే మెలకువను చిన్నవారితో ప్రేమగా పంచుకోండి.'],
  ['Design Your Personal Manifesto', 'మీ స్వంత సంభాషణ సూత్రాలు రాసుకోవడం', 'Write your top three enduring values (Truth, Respect, Calm Clarity) in your journal.', 'మీ జీవితానికి మార్గదర్శకంగా నిలిచే మూడు ముఖ్య సంభాషణ విలువలను డైరీలో రాసుకోండి.'],
  ['Day-90 Celebration & Ongoing Path', 'తొంభైవ రోజు వేడుక & నిరంతర ప్రయాణం', 'Review your 90-day growth gently: communication is never finished performance — it is lifelong care.', 'మీ 90 రోజుల ప్రయాణాన్ని సంతోషంగా చూసుకోండి: సంభాషణ ప్రదర్శన కాదు, జీవితాంతం సాగే ఆత్మీయ శ్రద్ధ.'],
];

export const PLAN_90_DAYS = DAILY_SEEDS.map(([titleEn, titleTe, actionEn, actionTe], idx) => {
  const day = idx + 1;
  const phase = PLAN_90_PHASES.find(p => day >= p.start && day <= p.end)?.id ?? 1;
  return {
    day,
    phase,
    title: bi(titleEn, titleTe),
    action: bi(actionEn, actionTe),
  };
});

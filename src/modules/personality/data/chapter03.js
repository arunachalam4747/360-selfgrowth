import { lines, paragraphs, situations, stories, exercises, questions, blocks } from './lessonText.js';

export default {
  minutes: 18,
  introduction: paragraphs(`
Priya knows exactly which classroom supplies are running low. Her group trusts her to arrange materials before a project begins. When visitors come to the school library, she takes too long to explain the return table and sometimes points to the wrong shelf. Both observations matter. Her ability to organize is something she can use today. Giving directions is a separate skill she can practise. Neither observation describes all of Priya, and both can help her make a better decision about her next task.|తరగతిలో ఏ సామగ్రి తగ్గిందో ప్రియకు స్పష్టంగా తెలుసు. పని మొదలుపెట్టేముందు వస్తువులను అమర్చే బాధ్యతను బృందం ఆమెకు నమ్మకంగా ఇస్తుంది. బడి గ్రంథాలయానికి సందర్శకులు వస్తే పుస్తకాలు తిరిగిచ్చే చోటు చెప్పడానికి ఆమెకు ఎక్కువ సమయం పడుతుంది. కొన్నిసార్లు వేరే అరను చూపిస్తుంది. రెండు గమనికలూ ముఖ్యమే. వస్తువులను క్రమంగా అమర్చడం ఆమె ఇప్పుడు ఉపయోగించగల బలం. దారి చెప్పడం విడిగా సాధన చేయగల నైపుణ్యం. ఒక్క గమనికతోనూ ప్రియ గురించి అంతా తెలియదు. తర్వాతి పని ఎంచుకోవడానికి రెండూ తోడ్పడతాయి.
Start with an ordinary activity. Look for a result that helped you or someone else and name what you did to make it possible. Then look for one part that repeatedly slows the work, causes confusion, or makes you depend on help you would like to need less often. This gives you two useful things to work with: a strength to apply deliberately and an improvement small enough to test without having to change everything at once.|ఒక సాధారణ పనితో మొదలుపెట్టండి. మీకో ఇతరులకో ఉపయోగపడిన ఫలితాన్ని చూసి అది రావడానికి మీరు చేసిన పని చెప్పండి. తర్వాత పని తరచూ నెమ్మదించే భాగం, గందరగోళం వచ్చే చోటు లేదా మీరు ప్రతిసారీ సహాయంపై ఆధారపడే దశను చూడండి. దీంతో ఉద్దేశపూర్వకంగా వాడగల ఒక బలం, అన్నీ ఒకేసారి మార్చకుండా పరీక్షించగల ఒక చిన్న మార్పు దొరుకుతాయి.
`),
  objectives: lines(`
Identify a strength using observed actions and results.|గమనించిన పనులు, ఫలితాలతో మీ బలాన్ని గుర్తించడం.
Choose one concrete area for improvement and a suitable way to practise it.|మెరుగుపరచుకోవాల్సిన ఒక నిర్దిష్ట అంశాన్ని, దానికి సరైన సాధనను ఎంచుకోవడం.
Review progress by looking at comparable attempts and useful feedback.|పోల్చుకోగల ప్రయత్నాలు, ఉపయోగపడే సూచనలతో ప్రగతిని సమీక్షించడం.
`),
  definition: lines(`A strength is a skill or recurring way of working that helps you achieve a useful result in a specific context. An area for improvement is a part of a task you can develop through practice, a change in conditions, or support.|ఒక నిర్దిష్ట సందర్భంలో ఉపయోగపడే ఫలితం సాధించేందుకు తోడ్పడే నైపుణ్యం లేదా తరచూ పనిచేసే తీరును బలం అంటాం. సాధనతోనో, పరిస్థితి మార్చుకుంటేనో, సహాయం తీసుకుంటేనో మెరుగుపరచుకోగల పనిభాగం అభివృద్ధి చేసుకోవాల్సిన అంశం.`)[0],
  explanation: paragraphs(`
Separate an interest, a strength and a value. You may enjoy drawing, prepare diagrams other people can follow, and care about including learners who have just joined a class. The first describes what you like, the second what your diagrams currently help people do, and the third why the work matters to you. They often overlap. Sometimes a learner enjoys a new activity before they are good at it. Sometimes they can do a job reliably and would prefer to spend their spare time elsewhere. Keep these descriptions separate when you decide where to put your effort.|ఆసక్తి, బలం, విలువను విడిగా చూడండి. మీకు బొమ్మలు గీయడం నచ్చవచ్చు. ఇతరులు అర్థం చేసుకోగల పటాలు సిద్ధం చేయగలరు. తరగతికి కొత్తగా వచ్చినవారూ నేర్చుకోవాలని కోరుకోవచ్చు. మొదటిది మీకు నచ్చిన పని. రెండోది మీ పటాలతో ఇతరులు చేయగలిగినది. మూడోది ఆ పని మీకు ఎందుకు ముఖ్యమో చెబుతుంది. కొన్నిసార్లు ఇవి కలుస్తాయి. కొత్త పని ఇంకా బాగా రాకపోయినా అది నచ్చవచ్చు. ఒక పని నమ్మదగినట్టుగా చేయగలిగినా ఖాళీ సమయం మరో పనికి ఇవ్వాలనిపించవచ్చు. శ్రమను ఎక్కడ పెట్టాలో తేల్చుకునేటప్పుడు ఈ తేడాలను గుర్తుంచుకోండి.
Use evidence you can inspect. “I am good with people” is broad. “At the last two events, I noticed who was waiting and told them where to line up” describes an action, a setting and an effect that can be checked. Ask someone there what changed when you helped. They might say that people stopped bunching up by the doorway. They might also point out that the announcement still excluded people who could not hear it. Both details help you decide what to keep and what to improve.|తనిఖీ చేయగల ఆధారాన్ని వాడండి. “మనుషులతో నాకు బాగా కలిసిపోతుంది” అనే మాట విస్తృతంగా ఉంది. “గత రెండు కార్యక్రమాల్లో వేచి ఉన్నవారిని గమనించి ఎక్కడ వరుసలో నిలవాలో చెప్పాను” అంటే పని, చోటు, తనిఖీ చేయగల ఫలితం తెలుస్తాయి. మీరు తోడ్పడినప్పుడు ఏం మారిందో అక్కడున్న వ్యక్తిని అడగండి. ద్వారం దగ్గర గుమిగూడటం తగ్గిందనవచ్చు. మాట వినిపించని వారికి ప్రకటన ఇంకా అందలేదనీ చెప్పవచ్చు. ఏది కొనసాగించాలో, ఏది మెరుగుపరచాలో రెండు వివరాలూ తేల్చడానికి తోడ్పడతాయి.
Look for more than one example under reasonably similar conditions. A friend who remembers one excellent performance may offer kind encouragement, but the result could have depended on easy material or extra preparation. An isolated mistake can be equally misleading. Compare your work when you had similar time, instructions and access to resources. Then notice where the conditions are different. This keeps each conclusion proportionate to the evidence. It also helps you recognize a strength that is becoming reliable in one environment before expecting it to appear everywhere.|కొంతవరకు ఒకే పరిస్థితుల్లో జరిగిన ఒకటికంటే ఎక్కువ ఉదాహరణలు చూడండి. ఒక్క మంచి ప్రయత్నం గుర్తున్న స్నేహితుడు ప్రోత్సహించవచ్చు. కానీ సులభమైన పని లేదా అదనపు సిద్ధత వల్ల ఆ ఫలితం వచ్చి ఉండవచ్చు. ఒక పొరపాటు కూడా తప్పుదారి పట్టించవచ్చు. దగ్గర దగ్గరగా సమయం, సూచనలు, వనరులు ఉన్నప్పటి పనులను పోల్చండి. తర్వాత పరిస్థితులు ఎక్కడ మారాయో చూడండి. దొరికిన ఆధారానికి తగ్గ నిర్ణయం తీసుకోవడానికి ఇది తోడ్పడుతుంది. ఒక చోట నమ్మదగినట్టుగా పెరుగుతున్న బలాన్ని గుర్తించవచ్చు. అది అన్ని చోట్లా వెంటనే కనిపించాలని ఆశించాల్సిన అవసరం ఉండదు.
An improvement goal works best at the level of an observable action. “Improve at music” could refer to rhythm, listening, starting on time, or reading notes. If your practice group enters at different times, choose a clearer count before the first beat. With a partner, try the same short start twice, once with the old cue and once with the new one. Ask when the others knew to begin. The answer tells you more about the practice than trying another full song and rating the entire performance.|మెరుగుపడే లక్ష్యం కనిపించే పనిగా ఉంటే ఉపయోగపడుతుంది. “సంగీతంలో మెరుగుపడాలి” అనేది లయ, వినడం, ఒకే సమయంలో మొదలు పెట్టడం లేదా స్వరాలు చదవడం ఏదైనా కావచ్చు. బృందం ఒక్కొక్కరు ఒక్కో సమయంలో మొదలుపెడితే మొదటి తాళానికి ముందు స్పష్టమైన లెక్కను ఎంచుకోండి. తోటి వ్యక్తితో అదే చిన్న ప్రారంభాన్ని రెండుసార్లు చేయండి. ఒకసారి పాత సూచనతో, మరోసారి కొత్త సూచనతో చేయండి. ఎప్పుడు మొదలుపెట్టాలో మిగతావారికి ఎప్పుడు అర్థమైందో అడగండి. పాట మొత్తాన్ని మళ్లీ చేసి తీర్పు చెప్పడం కంటే దానితో సాధన గురించి ఎక్కువ తెలుస్తుంది.
A strength can carry part of a new skill. If you prepare written checklists well but find a spoken explanation difficult, use the checklist to decide the first sentence and three important details. Practise with a listener who can ask a question. If you are good at asking questions but miss details in written work, ask a reader which instruction was confusing and compare it with what you wrote. In both cases an existing skill reduces the number of new things you must learn at the same time.|కొత్త నైపుణ్యంలో ఒక భాగానికి పాత బలం తోడ్పడుతుంది. జాబితాలు బాగా రాయగలిగి నోటితో వివరించడం కష్టంగా ఉంటే మొదటి వాక్యం, మూడు ముఖ్య వివరాలను జాబితాతో ఎంచుకోండి. ప్రశ్న అడగగల వ్యక్తితో సాధన చేయండి. ప్రశ్నలు బాగా అడుగుతారు కానీ రాసిన పనిలో వివరాలు తప్పిపోతే ఏ సూచన అర్థం కాలేదో చదివినవారిని అడిగి మీరు రాసినదానితో పోల్చండి. రెండు సందర్భాల్లోనూ ఒకేసారి నేర్చుకోవాల్సిన కొత్త పనుల సంఖ్యను ఇప్పటికే ఉన్న నైపుణ్యం తగ్గిస్తుంది.
When you compare two people, check whether they had the same opportunities to learn. A teammate who has rehearsed a task for a year may look quick next to someone who first tried on Tuesday. Different access to material or transport can shape what practice is possible. Ask what both people need to do for the group now, then choose a next step based on your own starting point. Sometimes that means learning from the teammate. Sometimes it means asking the group to provide tools or a quieter place to work.|ఇద్దరిని పోల్చేటప్పుడు నేర్చుకునే అవకాశాలు ఇద్దరికీ ఒకేలా ఉన్నాయో చూడండి. ఏడాది సాధన చేసిన తోటి వ్యక్తి, మంగళవారం తొలిసారి ప్రయత్నించిన వ్యక్తి కంటే వేగంగా కనిపించవచ్చు. సామగ్రి లేదా ప్రయాణ సౌకర్యంలో తేడా వల్ల సాధనకు వీలు మారుతుంది. ఇప్పుడు బృందానికి ఇద్దరి నుంచి ఏం కావాలో అడిగి, మీ ప్రారంభ స్థితికి సరిపోయే అడుగు ఎంచుకోండి. కొన్నిసార్లు తోటి వ్యక్తి నుంచి నేర్చుకోవచ్చు. కొన్నిసార్లు పనిముట్లు లేదా ప్రశాంతమైన చోటు ఇవ్వమని బృందాన్ని అడగాలి.
Learning to ask for feedback is a skill of its own. Find someone who saw the attempt and can refer to a specific part. Ask “Which part of the explanation made you stop and look again?” or “Could you find the second shelf without asking?” A question gives them permission to speak plainly about the task. Use the reply to pick one change. If two people disagree, find out under which conditions each saw the work. The usefulness of feedback comes from what you can check and apply.|సూచన అడగడం కూడా ఒక నైపుణ్యం. ప్రయత్నాన్ని చూసిన, ఒక నిర్దిష్ట భాగాన్ని చెప్పగల వ్యక్తిని అడగండి. “నా వివరణలో ఏ భాగం దగ్గర ఆగి మళ్లీ చూడాల్సి వచ్చింది?” లేదా “అడగకుండా రెండో అరను కనుక్కోగలిగారా?” అని అడగండి. ఆ ప్రశ్న వల్ల పని గురించి స్పష్టంగా చెప్పడానికి వారికి అవకాశం లభిస్తుంది. జవాబుతో ఒక మార్పు ఎంచుకోండి. ఇద్దరి అభిప్రాయం వేరైతే ఒక్కొక్కరు ఏ పరిస్థితిలో చూశారో తెలుసుకోండి. తనిఖీ చేసి వాడగల భాగమే సూచనను ఉపయోగకరంగా చేస్తుంది.
Choose a result that matters to the people doing the work. A faster handover can feel efficient to you, but the next person may miss three details they need. A more useful goal is for the next person to explain the first two steps unaided. If you practise giving directions, check whether a visitor can actually find the shelf. If you practise organizing, check whether the people who use the materials can put them back. Good evidence comes from how well the skill serves the task.|పని చేసేవారికి ఉపయోగపడే ఫలితం ఎంచుకోండి. పని త్వరగా అప్పగిస్తే మీకు సమయం ఆదా అయినట్టు అనిపించవచ్చు. తర్వాత తీసుకునే వారికి అవసరమైన మూడు వివరాలు మాత్రం తప్పిపోవచ్చు. సహాయం లేకుండా వారు మొదటి రెండు దశలు చెప్పగలగడం మెరుగైన లక్ష్యం. దారి చెప్పడం సాధన చేస్తే సందర్శకుడికి నిజంగా అర దొరికిందా చూడండి. వస్తువులు అమర్చడం సాధన చేస్తే వాటిని వాడినవారు తిరిగి వాటి చోటే పెట్టగలిగారా చూడండి. నైపుణ్యం పనికి ఎలా ఉపయోగపడిందో చూసినప్పుడు మంచి ఆధారం దొరుకుతుంది.
Review a skill after enough practice to get useful information. Before starting, choose two or three low-pressure opportunities and a date to review them. Keep only a short note about the conditions, the change and what happened. If progress is not visible, ask whether you have been practising the right part, whether the task is too large, and whether another person can demonstrate one step. You can change the target, seek more support, or decide that another skill deserves your attention first.|ఉపయోగపడే సమాచారం దొరికేంత సాధన తర్వాత సమీక్షించండి. మొదలుపెట్టేముందు ఒత్తిడి తక్కువగా ఉండే రెండు మూడు అవకాశాలు, వాటిని పరిశీలించే తేదీ ఎంచుకోండి. పరిస్థితి, చేసిన మార్పు, వచ్చిన ఫలితం గురించి చిన్న గమనిక ఉంచండి. ప్రగతి కనిపించకపోతే సరైన భాగాన్ని సాధన చేస్తున్నారా, పని మరీ పెద్దదా, ఒక దశను ఎవరైనా చేసి చూపగలరా అడగండి. లక్ష్యాన్ని మార్చుకోవచ్చు. తోడ్పాటు అడగవచ్చు. మరో నైపుణ్యానికి ముందు సమయం ఇవ్వడం సరైనదని తేల్చుకోవచ్చు.
`),
  psychology: paragraphs(`
Albert Bandura used the term self-efficacy for a person’s judgment about their ability to carry out a particular action. Believing you can explain one set of instructions is more specific than feeling confident in every situation. An understandable demonstration and manageable attempts give you information about what is possible under current conditions. Use confidence to decide how much support you need for a first try. Use actual results to decide what you have learned. The routines in this chapter are personal learning tools with no scoring of your personality.|ఒక నిర్దిష్ట పనిని చేయగలమా అన్న వ్యక్తి అంచనాను ఆల్బర్ట్ బాండురా కార్యసామర్థ్య నమ్మకంగా వివరించారు. “ఈ సూచనలను వివరించగలను” అనేది అన్ని పరిస్థితుల్లో ధైర్యంగా అనిపించడం కంటే నిర్దిష్టమైనది. అర్థమయ్యే ప్రదర్శన, చేయగల చిన్న ప్రయత్నాలు ఇప్పటి పరిస్థితుల్లో ఏది సాధ్యమో తెలియజేస్తాయి. తొలి ప్రయత్నానికి ఎంత తోడ్పాటు కావాలో నిర్ణయించడానికి మీ నమ్మకాన్ని చూడండి. ఏం నేర్చుకున్నారో నిర్ణయించడానికి జరిగిన ఫలితాన్ని వాడండి. ఈ అధ్యాయంలోని పద్ధతులు వ్యక్తిగత అభ్యాసం కోసం. వీటితో వ్యక్తిత్వానికి మార్కులు వేయరు.
`),
  source: { href: 'https://openstax.org/books/psychology-2e/pages/11-4-learning-approaches', en: 'OpenStax psychology · Self-efficacy and learning', te: 'మనస్తత్వశాస్త్ర పాఠ్యగ్రంథం · పని చేయగలమనే నమ్మకం, అభ్యాసం' },
  importance: paragraphs(`
At school you can volunteer for a role you can carry out while asking for a partner on a new part. At home you can use what you already know to learn one unfamiliar part of a chore. In a group you can state what you can deliver and what you still need to practise. This makes commitments clearer. It also distributes learning more fairly, because the same person need not take every difficult role while the others watch.|బడిలో చేయగల పాత్రకు ముందుకొచ్చి కొత్త భాగానికి తోడు అడగవచ్చు. ఇంట్లో ఇప్పటికే తెలిసిన పనితో సంబంధం ఉన్న ఒక కొత్త దశ నేర్చుకోవచ్చు. బృందంలో చేయగలదీ ఇంకా సాధన కావాల్సినదీ చెప్పవచ్చు. దీంతో బాధ్యతలు స్పష్టమవుతాయి. కష్టమైన పనులన్నీ ఎప్పుడూ ఒక్కరే చేసి మిగతావారు చూస్తూ ఉండకుండా, నేర్చుకునే అవకాశం అందరికీ పంచవచ్చు.
At school, strengths can be easiest to notice when a group has a concrete problem. Suppose four people are collecting information for a display. One student keeps track of where each fact came from. Another notices which question a reader will ask next. A third brings a quiet classmate into the discussion. The group might only thank the person who presented the finished display unless it asks which actions made the result possible. Naming all three actions gives people more ways to contribute the next time.|పాఠశాలలో బృందం ముందు ఒక నిర్దిష్ట సమస్య ఉన్నప్పుడు బలాలు సులభంగా కనిపించవచ్చు. నలుగురు ప్రదర్శనకు సమాచారం సేకరిస్తున్నారని అనుకోండి. ఒక్కో విషయం ఎక్కడి నుంచి వచ్చిందో ఒకరు నమోదు చేస్తారు. చదివేవారికి తర్వాత ఏ సందేహం వస్తుందో ఇంకొకరు ఊహిస్తారు. మౌనంగా ఉన్న విద్యార్థిని మూడో వ్యక్తి చర్చలోకి ఆహ్వానిస్తారు. ఏ పనుల వల్ల ఫలితం వచ్చిందో చూడకపోతే చివర్లో ప్రదర్శన ఇచ్చిన వ్యక్తికే బృందం ధన్యవాదాలు చెప్పవచ్చు. మూడు పనులనూ స్పష్టంగా చెబితే తర్వాతిసారి అందరికీ తోడ్పడే మార్గాలు పెరుగుతాయి.
Strengths can also guide the order in which you learn. If you remember a job better by drawing it, use a drawing to get started with a new routine. After a few tries, check whether you can explain the routine aloud to someone else. Drawing has served as support for the new skill. If the job requires giving directions aloud, keep a short speaking practice in the plan. A familiar strength can open the task while the less familiar part receives time and feedback of its own.|ఏ క్రమంలో నేర్చుకోవాలో నిర్ణయించడానికీ బలాలు పనికొస్తాయి. పని బొమ్మగా గీస్తే బాగా గుర్తుంటే కొత్త పనిని బొమ్మతో మొదలుపెట్టండి. కొన్ని ప్రయత్నాల తర్వాత ఇంకొకరికి మాటల్లో వివరించగలరో చూడండి. కొత్త నైపుణ్యానికి బొమ్మ తోడ్పడింది. పని మాటల్లో దారి చెప్పడమైతే కొద్దిసేపు మాట్లాడే సాధన ప్రణాళికలో పెట్టండి. తెలిసిన బలంతో పని మొదలవుతుంది. అంతగా అలవాటు లేని భాగానికి ప్రత్యేకంగా సమయం, సూచన దొరుకుతాయి.
`),
  difficulties: lines(`
Vague praise can make it hard to identify the useful part. Ask what you did and who it helped.|అస్పష్టమైన పొగడ్త వల్ల ఉపయోగపడిన భాగం దొరకకపోవచ్చు. ఏం చేశారు, ఎవరికి తోడ్పడిందో అడగండి.
A comparison may hide unequal time or tools. Identify the conditions before rating an attempt.|పోలికలో సమయం, పనిముట్లలో ఉన్న తేడా కనిపించకపోవచ్చు. ప్రయత్నానికి తీర్పు ముందు పరిస్థితులు తెలుసుకోండి.
Too many goals can hide early progress. Choose a single adjustment you can repeat.|ఎక్కువ లక్ష్యాలతో తొలి మార్పు కనిపించకపోవచ్చు. మళ్లీ చేయగల ఒక మార్పును ఎంచుకోండి.
`),
  method: blocks(`
Collect a useful example|ఉపయోగపడిన ఉదాహరణను తీసుకోండి
Record an action, its conditions and its effect on the task or another person.|ఒక పని, దానికి ఉన్న పరిస్థితులు, పని లేదా ఇతరులపై దాని ప్రభావం రాయండి.

Choose one narrow target|ఒక నిర్దిష్ట లక్ష్యం ఎంచుకోండి
Locate the first part that becomes unclear or difficult. Describe what a useful attempt would look like.|మొదట ఎక్కడ అర్థం కాదో, కష్టం వస్తుందో గుర్తించండి. ఉపయోగపడే ప్రయత్నం ఎలా ఉంటుందో చెప్పండి.

Apply a strength and ask for support|ఒక బలాన్ని వాడి తోడ్పాటు అడగండి
Borrow a familiar skill for the new task. Ask for a demonstration or a specific observation from someone present.|కొత్త పనికి పరిచయమైన నైపుణ్యాన్ని జోడించండి. అక్కడున్న వ్యక్తిని ఒక దశ చేసి చూపమని లేదా ఒక గమనిక చెప్పమని అడగండి.

Compare similar attempts|పోల్చుకోగల ప్రయత్నాలు చూడండి
Record the result of a few comparable attempts. Keep the change that helped, or choose a more precise next step.|పోల్చుకోగల కొన్ని ప్రయత్నాల ఫలితం రాయండి. ఉపయోగపడిన మార్పు కొనసాగించండి లేదా ఇంకా నిర్దిష్టమైన అడుగు ఎంచుకోండి.
`),
  examples: situations(`
The return shelf|పుస్తకాలు తిరిగిచ్చే అర
Priya keeps the library return table tidy. Several visitors ask which shelf to use.|ప్రియ గ్రంథాలయ బల్లను క్రమంగా ఉంచుతుంది. ఏ అరలో పుస్తకం పెట్టాలో చాలామంది అడుగుతున్నారు.
The arrangement works for regular helpers but newcomers need an instruction.|పాత కార్యకర్తలకు అమరిక తెలుసు. కొత్తవారికి సూచన కావాలి.
Move every shelf and hope people work it out.|అన్ని అరలూ మార్చి, ఎవరికివారే తెలుసుకుంటారని ఆశించడం.
Keep the sorted table and deliver one short direction with a clear landmark.|అమరిక అలాగే ఉంచి, స్పష్టమైన గుర్తుతో ఒక్క చిన్న సూచన చెప్పడం.
Ask a helper to stay near the entrance during the first rush.|మొదటి రద్దీ సమయంలో ద్వారం దగ్గర ఉండమని తోటి కార్యకర్తను అడగడం.
Her organizing skill remains useful, and one direction addresses the observed difficulty.|అమర్చే బలం అలాగే ఉపయోగపడుతుంది. ఒక సూచనతో కనిపించిన ఇబ్బందిని పరిష్కరించవచ్చు.
Watch where a new visitor looks first.|కొత్తవారు ముందుగా ఎక్కడ చూస్తారో గమనించండి.
Give the direction and see which shelf they find.|దారి చెప్పి వారు ఏ అరను కనుగొంటారో చూడండి.
Start with what visitors actually need to do.|సందర్శకులు నిజంగా చేయాల్సిన పని నుంచి మొదలుపెట్టండి.
What evidence would tell Priya the direction worked?|దారి చెప్పడం ఉపయోగపడిందని ప్రియకు ఎలా తెలుస్తుంది?

Beginning the song|పాట మొదలుపెట్టడం
Imran holds the beat once the group starts, but the first notes do not line up.|బృందం మొదలుపెట్టాక ఇమ్రాన్ లయ నిలుపుతాడు. కానీ తొలి స్వరాలు కలవడం లేదు.
The entrance cue is unclear.|ఎప్పుడు మొదలుపెట్టాలో సూచన స్పష్టంగా లేదు.
Repeat the whole song louder.|పాట మొత్తాన్ని ఇంకా గట్టిగా మళ్లీ చేయడం.
Practise just the first few beats with a shared count.|అందరికీ ఒకే లెక్కతో తొలి తాళాలనే సాధన చేయడం.
Have a peer give a visible signal while Imran keeps the rhythm.|ఇమ్రాన్ లయ ఉంచుతుండగా తోటి విద్యార్థి కనిపించే సంకేతం ఇవ్వడం.
The group can improve the start while keeping a steady beat afterward.|తర్వాతి లయ అలాగే ఉంచి బృందం ప్రారంభాన్ని మెరుగుపరచుకోవచ్చు.
Agree which beat everyone will enter on.|ఏ తాళానికి అందరూ మొదలుపెట్టాలో తేల్చుకోండి.
Repeat only the entrance and check the timing.|ప్రారంభాన్ని మాత్రమే చేసి సమయం సరిపడిందో చూడండి.
Practise the point that causes the difficulty.|ఇబ్బంది వచ్చే చోటునే సాధన చేయండి.
Who can tell whether the signal was clear?|సంకేతం స్పష్టంగా ఉందో ఎవరు చెప్పగలరు?

Sketching a route|దారిని గీయడం
Manu enjoys maps, but his club sketch misses one turning near the gate.|మనుకు పటాలు నచ్చుతాయి. బృందానికి గీసిన బొమ్మలో ద్వారం దగ్గరి ఒక మలుపు లేదు.
A newcomer cannot rely on landmarks they have never seen.|కొత్తవారు తాము ఎప్పుడూ చూడని గుర్తులపై ఆధారపడలేరు.
Use bright colors to cover the missing route.|తప్పిపోయిన దారిని ప్రకాశమైన రంగులతో కప్పేయడం.
Walk the route and add the first turn with its landmark.|దారిలో నడిచి మొదటి మలుపు, దాని గుర్తు జోడించడం.
Give someone the sketch and see where they stop.|ఒకరికి బొమ్మ ఇచ్చి ఎక్కడ ఆగుతారో చూడడం.
The goal is a usable map, and a walk shows what the drawing omitted.|వాడగల పటం లక్ష్యం. నడిచి చూస్తే బొమ్మలో తప్పినది తెలుస్తుంది.
Mark where a visitor starts.|సందర్శకుడు మొదలుపెట్టే చోటు గుర్తించండి.
Check the route with someone unfamiliar with it.|దారి తెలియని వ్యక్తితో పటాన్ని చూసుకోండి.
A strength becomes more useful when you test who can use its result.|ఫలితాన్ని ఎవరు వాడగలరో పరీక్షిస్తే బలం మరింత ఉపయోగపడుతుంది.
What would make the map clearer without adding more detail everywhere?|అన్ని చోట్ల వివరాలు పెంచకుండా పటాన్ని ఎలా స్పష్టంగా చేయవచ్చు?

Finding a place to work|పని చేసే చోటు వెతకడం
Anu writes clearly at home but repeatedly loses her place at a crowded club table.|అను ఇంట్లో స్పష్టంగా రాస్తుంది. రద్దీ బృంద బల్ల దగ్గర వరుస తప్పుతుంది.
The setting changes how easy it is to concentrate.|పరిస్థితితో ఏకాగ్రతతో ఉండగల వీలు మారుతోంది.
Decide writing is a weakness in every place.|అన్ని చోట్లా రాయడం తన బలహీనత అని తేల్చడం.
Prepare an outline in a quieter place then discuss it at the table.|ప్రశాంతమైన చోట తొలి రూపురేఖ సిద్ధం చేసి బల్ల దగ్గర చర్చించడం.
Ask for ten minutes at the less crowded end of the room.|గదిలో రద్దీ తక్కువగా ఉన్న వైపు పది నిమిషాలు పని చేయవచ్చా అని అడగడం.
The adjustment tests the effect of the setting before changing the writing method.|రాసే పద్ధతిని మార్చేముందు పరిస్థితి ప్రభావాన్ని పరీక్షించవచ్చు.
Compare one similar task at each place.|ఒక్కో చోట ఒకే రకమైన పనిని పోల్చండి.
Keep one condition that makes drafting easier.|రాయడం సులభం చేసే ఒక పరిస్థితిని ఉంచుకోండి.
Access can matter as much as skill.|నైపుణ్యంతో పాటు అందుబాటు కూడా ముఖ్యం.
Which part of the setting could you change first?|పరిస్థితిలో ఏ భాగాన్ని ముందు మార్చగలరు?

A promise to help|సహాయం చేస్తానన్న మాట
Sumi can explain a worksheet well and agrees to check every page for three classmates.|సుమి పనిపత్రాన్ని బాగా వివరించగలదు. ముగ్గురు విద్యార్థుల అన్ని పేజీలూ చూస్తానంది.
She has time to explain the first difficult question together, but she cannot read every attempt.|ముగ్గురికీ మొదటి కష్టమైన ప్రశ్న చెప్పగలదు. అందరి ప్రయత్నాలూ చదివే సమయం లేదు.
Agree silently and return nothing by the deadline.|మాటిచ్చి గడువుకు ఏదీ తిరిగి ఇవ్వకపోవడం.
Offer one shared explanation and agree when it finishes.|ఒక ఉమ్మడి వివరణ ఇచ్చి అది ఎప్పుడు ముగుస్తుందో చెప్పడం.
Ask a helper whether they can review the remaining pages.|మిగిలిన పేజీలు చూడగలరా అని తోడ్పడే వ్యక్తిని అడగడం.
She applies her strength at a scale that lets everyone make plans.|అందరూ పథకం వేసుకోగల పరిమాణంలో తన బలాన్ని వాడుతుంది.
Name the part you can finish well.|బాగా పూర్తి చేయగల భాగం చెప్పండి.
Say what will still need attention.|ఇంకా ఏ భాగం చూడాల్సి ఉంటుందో చెప్పండి.
Using a strength includes setting a workable limit.|చేయగల హద్దు పెట్టుకోవడం బలాన్ని ఉపయోగించడంలో భాగమే.
What would make Sumi’s offer easy to use?|సుమి ఇచ్చే సహాయం ఉపయోగించుకోవడం ఎలా సులభమవుతుంది?

Sharing a new tool|కొత్త పనిముట్టును నేర్చుకోవడం
Kabir understands how a model should fit together but has never used its measuring guide.|నమూనాలో భాగాలు ఎలా కలవాలో కబీర్‌కు తెలుసు. కొలిచే పద్ధతి మాత్రం వాడలేదు.
Unfamiliar instructions are slowing one step.|కొత్త సూచనలతో ఒక దశ ఆలస్యమవుతోంది.
Pretend to know the tool and risk cutting the wrong piece.|పనిముట్టు తెలిసినట్టు చేసి తప్పు ముక్క కోయడం.
Have a supervisor show the measuring step on a scrap piece.|మిగిలిన ముక్కపై కొలిచే దశను చూపమని పర్యవేక్షకుణ్ని అడగడం.
Ask a partner to check the mark before a supervised cut.|పర్యవేక్షణతో కోయడానికి ముందు గుర్తు చూసి చెప్పమని తోటి వ్యక్తిని అడగడం.
The unfamiliar part is isolated while his understanding of the model is retained.|నమూనాపై అవగాహన అలాగే ఉండి, కొత్త దశను విడిగా నేర్చుకోగలడు.
Compare the marked length with the guide.|గుర్తుపెట్టిన పొడవును కొలత సూచనతో పోల్చండి.
Practise marking safely before finishing the model.|నమూనా పూర్తిచేసేముందు సురక్షితంగా గుర్తుపెట్టడం సాధన చేయండి.
Specific support protects the task and the learner.|నిర్దిష్ట సహాయం పనికీ విద్యార్థికీ తోడ్పడుతుంది.
Which part does Kabir already understand?|కబీర్‌కు ఇప్పటికే ఏ భాగం అర్థమైంది?

What a comment means|సూచనలో అర్థం ఏమిటి?
Someone tells Fatima she is creative after seeing a collage. Fatima wants to understand what helped.|బొమ్మల అమరిక చూసి ఒకరు ఫాతిమాకు సృజనాత్మకత ఉందన్నారు. ఏది ఉపయోగపడిందో ఆమెకు తెలియాలి.
The praise does not identify an action she can repeat.|పొగడ్తతో మళ్లీ చేయగల పని తెలియదు.
Choose the exact same layout for every task.|అన్ని పనులకూ అదే అమరిక తీసుకోవడం.
Ask which part helped the viewer follow the idea.|ఆలోచన అర్థం కావడానికి ఏ భాగం ఉపయోగపడిందో అడగడం.
Show two drafts and ask where the message is clearer.|రెండు ముసాయిదాలు చూపి ఎక్కడ విషయం స్పష్టంగా ఉందో అడగడం.
The answer may identify a useful technique, such as grouping images by idea.|బొమ్మలను భావం బట్టి పక్కపక్కన పెట్టడం వంటి పద్ధతి పనికొచ్చిందని తెలియవచ్చు.
Ask the person what they saw.|ఏం గమనించారో ఆ వ్యక్తిని అడగండి.
Try that specific technique in another project.|అదే నిర్దిష్ట పద్ధతిని మరో పనిలో ప్రయత్నించండి.
Turn praise into evidence you can use.|పొగడ్తను వాడగల ఆధారంగా మార్చుకోండి.
How can praise guide practice without becoming a label?|ముద్ర వేయకుండా పొగడ్త ఎలా సాధనకు దారి చూపుతుంది?

The kitchen timer|వంటలో సమయం చూసుకోవడం
Dev remembers which ingredients go together but forgets to check when the second batch is done.|దేవ్‌కు ఏ పదార్థాలు కలపాలో గుర్తుంటుంది. రెండోసారి పెట్టినవి ఎప్పటికి సిద్ధమవుతాయో చూడడం మర్చిపోతాడు.
The task needs a visible reminder while he sets the table.|బల్ల సర్దుతుండగా కనిపించే గుర్తు కావాలి.
Depend on remembering while doing another task.|మరో పని చేస్తూ గుర్తుంటుందని ఆధారపడటం.
Use a timer approved by the adult who is supervising.|వంటను చూసుకుంటున్న పెద్దవారు ఒప్పుకున్న సమయ సూచిక వాడడం.
Ask the adult to handle the timing while he prepares plates.|తాను పళ్లాలు పెడుతుండగా సమయం చూడమని పెద్దవారిని అడగడం.
The reminder deals with overlapping tasks while he keeps using his knowledge of ingredients.|పదార్థాలపై తన అవగాహన వాడుతూనే ఒకేసారి పనులు రావడం వల్ల వచ్చే సమస్యను గుర్తు తగ్గిస్తుంది.
Notice when you switch away from the task.|పని నుంచి దృష్టి ఎప్పుడు మారుతుందో గమనించండి.
Agree a reminder or partner for that moment.|ఆ సమయానికి గుర్తు లేదా తోడు ఎంచుకోండి.
A support can turn knowledge into dependable action.|తోడ్పాటుతో తెలిసినది నమ్మదగిన పనిగా మారుతుంది.
Which part should stay with the supervising adult?|పర్యవేక్షించే పెద్దవారు ఏ భాగం చూసుకోవాలి?

The missed handoff|అందని పని అప్పగింత
Nisha puts files in order. A teammate opens the folder and uses yesterday’s version.|నిషా దస్త్రాలను వరుసలో పెట్టింది. తోటి వ్యక్తి సంచి తెరిచి నిన్నటి ప్రతిని వాడారు.
Ordering files did not establish which copy to use.|వరుసలో పెట్టినా ఏ ప్రతిని వాడాలో తెలియలేదు.
Sort the files again without speaking about versions.|ప్రతుల గురించి చెప్పకుండా మళ్లీ దస్త్రాలు సర్దడం.
Agree on a visible name for the current version and say it at handover.|తాజా ప్రతికి కనిపించే పేరు పెట్టి పని అప్పగించేటప్పుడు చెప్పడం.
Move older copies to a separate folder and check what the teammate sees.|పాత ప్రతులు వేరే చోటు పెట్టి తోటి వ్యక్తికి ఏది కనిపిస్తుందో చూడడం.
The change tests the exact source of confusion and keeps the original organization skill.|మార్పు గందరగోళానికి కారణమైన నిర్దిష్ట అంశాన్ని పరీక్షిస్తుంది. అమర్చే బలమూ అలాగే ఉంటుంది.
Ask the teammate what they looked for first.|వారు మొదట దేనికోసం చూశారో అడగండి.
Make the current version easy to recognize.|తాజా ప్రతిని సులభంగా గుర్తించేలా చేయండి.
A good handover is measured by what the other person can use.|మరో వ్యక్తి ఏది సరిగ్గా వాడగలరో దానితో పని అప్పగింతను కొలవండి.
What would you check after the next handover?|తర్వాతి అప్పగింత తర్వాత ఏం చూసుకుంటారు?

Choosing a role at an event|కార్యక్రమంలో పాత్ర ఎంచుకోవడం
Latha enjoys drawing and also wants to learn how to welcome visitors.|లతకు బొమ్మలు గీయడం ఇష్టం. సందర్శకులను పలకరించడం నేర్చుకోవాలనుకుంటోంది.
She can prepare the signs but wants a manageable part at the entrance.|సూచనల బొమ్మలు తయారుచేయగలదు. ద్వారం దగ్గర చేయగల చిన్న పని కావాలి.
Give up drawing and run the entire entrance alone.|గీయడం వదిలి ద్వారం మొత్తాన్ని ఒంటరిగా చూసుకోవడం.
Prepare the signs and greet one visitor with an experienced partner nearby.|సూచనలు సిద్ధం చేసి అనుభవం ఉన్న తోటి వ్యక్తి దగ్గరుండగా ఒక సందర్శకుడిని పలకరించడం.
Watch the partner greet a visitor and try later if she chooses.|తోటి వ్యక్తి పలకరించడం చూసి తాను కోరుకుంటే తర్వాత ప్రయత్నించడం.
Latha contributes now while taking a supported first step on a new skill.|లత ఇప్పుడు బృందానికి తోడ్పడుతూ కొత్త నైపుణ్యంలో సహాయంతో మొదటి అడుగు వేస్తుంది.
Agree where the partner can step in.|ఎక్కడ తోటి వ్యక్తి తోడ్పడాలో తేల్చుకోండి.
Try one greeting and review how it went.|ఒక పలకరింపు చేసి ఎలా జరిగిందో చూసుకోండి.
Choose a role that makes room to contribute and learn.|తోడ్పడటానికీ నేర్చుకోవడానికీ చోటుండే పాత్రను ఎంచుకోండి.
How would Latha know she is ready for another turn?|మరోసారి ప్రయత్నించడానికి సిద్ధమని లత ఎలా తెలుసుకుంటుంది?
`),
  stories: stories(`
The New Return Shelf|కొత్తగా పెట్టిన తిరిగిచ్చే అర
Use what you already do well to make one unfamiliar task easier to practise.|ఇప్పటికే బాగా చేయగల పనితో ఒక కొత్త పనిని సాధన చేయడం సులభం చేసుకోండి.
Which part of Priya’s organizing skill helped visitors find the correct shelf?|ప్రియ అమరికలో ఏ భాగం వల్ల సందర్శకులకు సరైన అర దొరికింది?
On Tuesday afternoons, Priya helped at the library desk. She liked the moment when a mixed pile of returned books became three clean stacks. Larger books went in the low tray, loose magazines went in a basket, and the rest went on the side table. Regular helpers knew the arrangement. During an open afternoon, a visitor put two large books on the high shelf and waited for instructions. Priya pointed down the aisle and said, “Over there, past the other books.” Two more people followed the first visitor. By closing time the high shelf held books that belonged in all three places.|మంగళవారం మధ్యాహ్నం ప్రియ గ్రంథాలయ బల్ల దగ్గర సహాయం చేసేది. తిరిగిచ్చిన పుస్తకాల కలగాపులగాన్ని మూడు చక్కటి గుట్టలుగా చేయడం ఆమెకు నచ్చేది. పెద్ద పుస్తకాలు కింది తొట్టెలో, విడి పత్రికలు బుట్టలో, మిగిలినవి పక్క బల్లపై ఉంచేది. రోజూ పనిచేసేవారికి అమరిక తెలుసు. సందర్శకులకు తెరిచిన ఒక రోజు ఒకరు రెండు పెద్ద పుస్తకాలు పై అరలో పెట్టి సూచన కోసం ఆగారు. ప్రియ దారి చూపి “ఇతర పుస్తకాలు దాటి అటు పెట్టండి” అంది. ఇంకో ఇద్దరు మొదటి వ్యక్తినే అనుసరించారు. మూసే సమయానికి మూడు చోట్ల ఉండాల్సిన పుస్తకాలు పై అరలో పడ్డాయి.
Priya told her friend Venu that she was probably bad at helping visitors. Venu had watched her find a missing book for a younger child that morning. He asked what was different with these visitors. Priya said she knew where the books belonged and did not know what people could see as they came through the doors. The two walked to the entrance and looked around. The low tray was invisible behind the desk, and the side table had nothing that distinguished it from the reading area. Priya drew the entrance and made one small change to her directions.|సందర్శకులకు సహాయం చేయడం తనకు చేతకాదేమోనని ప్రియ స్నేహితుడు వేణుతో చెప్పింది. అదే ఉదయం చిన్న పిల్లాడికి కనబడని పుస్తకం వెతికి ఇచ్చినట్టు వేణు చూశాడు. ఈ సందర్శకుల దగ్గర తేడా ఏమిటని అడిగాడు. పుస్తకాలు ఎక్కడుండాలో తనకు తెలుసనీ, ద్వారం నుంచి వచ్చేవారికి ఏది కనిపిస్తుందో తెలియదనీ ప్రియ అంది. ఇద్దరూ ద్వారం వరకు వెళ్లి చూశారు. బల్ల వెనక కింది తొట్టె కనబడలేదు. పక్క బల్లకీ చదివే చోటుకీ తేడా తెలియలేదు. ప్రియ ద్వారం బొమ్మ గీసి దారి చెప్పే మాటలో చిన్న మార్పు చేసింది.
The next afternoon she tried, “Please leave large books in the tray beside this desk,” and moved the tray into view. A visitor paused but found it. Another came from a different entrance and still needed help. Priya asked which landmark he had noticed first and learned that he had walked straight to the reading table. She moved a small return guide closer to that second door. At the end of the session, she checked the trays with Venu and found only one misplaced book. They kept the revised instruction and decided to watch again on Friday.|మరుసటి మధ్యాహ్నం “పెద్ద పుస్తకాలు ఈ బల్ల పక్కన తొట్టెలో ఉంచండి” అని చెప్పింది. తొట్టెను కనిపించేలా జరిపింది. ఒక సందర్శకుడు కాసేపు ఆగి తొట్టెను కనుగొన్నాడు. వేరే ద్వారం నుంచి వచ్చిన మరొకరికి ఇంకా సహాయం కావాలి. ఏ గుర్తు మొదట కనిపించిందో ప్రియ అడిగింది. అతను నేరుగా చదివే బల్ల దగ్గరకు వెళ్లాడని తెలిసింది. పుస్తకాలు తిరిగిచ్చే చిన్న సూచనను రెండో ద్వారానికి దగ్గరగా పెట్టింది. చివరికి వేణుతో తొట్టెలు చూసింది. ఒక్క పుస్తకమే తప్పుగా ఉంది. కొత్త సూచనను ఉంచి శుక్రవారం మళ్లీ గమనించాలని నిర్ణయించారు.
Priya still liked sorting and took a little longer when a visitor asked an unexpected question. She could now explain a routine return without getting lost in details. She kept a small card near the desk for new helpers. It described why the tray was visible and what to check if people followed the wrong route. The return desk worked better because a familiar ability had given her a place to start and one practical weakness had become a task she could test.|ప్రియకు అమరిక పని ఇంకా నచ్చుతూనే ఉంది. ఊహించని ప్రశ్న వస్తే కాస్త సమయం పట్టేది. కానీ సాధారణంగా పుస్తకం తిరిగిచ్చే పద్ధతిని వివరాల్లో తడబడకుండా చెప్పగలిగింది. కొత్త కార్యకర్తల కోసం బల్ల దగ్గర చిన్న చీటీ పెట్టింది. తొట్టె కనిపించేలా ఎందుకు ఉంచారో, తప్పు దారిలో వస్తే ఏం చూడాలో అందులో ఉంది. పరిచయమైన బలం మొదలు పెట్టే చోటు ఇచ్చింది. ఒక ఇబ్బంది పరీక్షించగల పనిగా మారింది. అందువల్ల పుస్తకాల బల్ల మెరుగ్గా పనిచేసింది.

Four Beats to Begin|మొదటి నాలుగు తాళాలు
Find the part that needs practice and use a partner to check whether your adjustment works.|సాధన కావాల్సిన భాగాన్ని గుర్తించి మార్పు ఉపయోగపడిందో తోటి వ్యక్తితో చూసుకోండి.
How did Imran separate the problem at the beginning from the part he already did well?|తొలి ఇబ్బందిని తాను ఇప్పటికే బాగా చేసే భాగం నుంచి ఇమ్రాన్ ఎలా వేరు చేశాడు?
Imran had practised his hand drum in the hall at home. Once a song started, he could keep a steady rhythm while he heard other people play their parts. At his school group’s first rehearsal, the teacher asked him to tell the others when to begin. He lifted his hand, waited a moment, and played. The singing came in late. A second time he lifted his hand higher and played even louder. One player started early and another never started. Imran looked away from the group. He had expected his strongest skill to be enough.|ఇమ్రాన్ ఇంట్లో వసారాలో చేతి మద్దెల సాధన చేశాడు. పాట మొదలయ్యాక ఇతరులు వారి భాగాలు చేస్తుండగా లయను నిలుపుకోగలిగేవాడు. బడి బృందం తొలి సాధనలో ఎప్పుడు మొదలుపెట్టాలో మిగతావారికి చెప్పమని ఉపాధ్యాయుడు అడిగారు. చేయి ఎత్తి కాసేపు ఆగి వాయించాడు. పాట ఆలస్యంగా మొదలైంది. రెండోసారి చేయి ఇంకా పైకి ఎత్తి గట్టిగా వాయించాడు. ఒకరు ముందే మొదలుపెట్టారు. ఇంకొకరు మొదలే పెట్టలేదు. ఇమ్రాన్ బృందం వైపు చూడటం ఆపాడు. తన బలమైన నైపుణ్యమే సరిపోతుందని అనుకున్నాడు.
His classmate Mariam asked to practise just the opening with him during the break. Rather than tell him he had poor rhythm, she said she had seen a raised hand but could not tell when it meant they should come in. Imran played the middle of the song for her. They both kept time. Then Mariam showed him a steady four-beat count with a small movement of her hand. Imran counted aloud. Mariam entered on the intended beat and told him the first and second directions had felt quite different.|విరామంలో మొదటి భాగాన్ని మాత్రమే కలిసి సాధన చేద్దామని తోటి విద్యార్థిని మరియం అడిగింది. లయ రాదని అనకుండా చేయి ఎత్తడం కనిపించిందనీ, అది ఎప్పుడు మొదలుపెట్టమనే సూచనో తెలియలేదనీ చెప్పింది. ఇమ్రాన్ పాట మధ్య భాగం వాయించాడు. ఇద్దరికీ లయ సరిపోయింది. తర్వాత మరియం తన చేతిని చిన్నగా కదిలిస్తూ నాలుగు తాళాల లెక్క చూపించింది. ఇమ్రాన్ నోటితో లెక్క చెప్పాడు. మరియం నిర్ణయించిన తాళానికి మొదలుపెట్టి రెండు సంకేతాల మధ్య స్పష్టమైన తేడా ఉందని చెప్పింది.
They tested the change with two more players. One could hear the count clearly but the other was watching the sheet music and missed the motion. Imran moved where both could see him and said which beat they were waiting for before the count began. This time all four started together. At the next rehearsal, the larger group still needed another attempt because someone was adjusting a chair. Imran paused until everyone looked ready and then used the same count. The first notes finally landed together and he could return his attention to the beat.|మరో ఇద్దరితో మార్పు పరీక్షించారు. ఒకరికి లెక్క వినబడింది. ఇంకొకరు స్వరాల కాగితం చూస్తూ కదలికను గమనించలేదు. ఇద్దరికీ కనిపించే చోటుకు ఇమ్రాన్ కదిలాడు. లెక్కకు ముందే ఏ తాళానికి మొదలుపెట్టాలో చెప్పాడు. నలుగురూ కలిసి మొదలుపెట్టారు. మరుసటి సాధనలో ఒకరు కుర్చీ సర్దుతుండటంతో పెద్ద బృందానికి మరో ప్రయత్నం పట్టింది. అందరూ సిద్ధపడేదాకా ఇమ్రాన్ ఆగి అదే లెక్క వాడాడు. తొలి స్వరాలు కలిసి వచ్చాయి. అతను మళ్లీ తన లయపై దృష్టి పెట్టగలిగాడు.
After rehearsal he wrote two lines in his notebook. “I can keep a steady beat. I need to practise giving people a clear start in different rooms.” When the group later rehearsed in the courtyard, the spoken count was harder to hear. Mariam helped him adapt the visual cue. The new setting added one challenge, and the clear description of what he already knew helped him choose where to work next.|సాధన అయ్యాక పుస్తకంలో రెండు వాక్యాలు రాసుకున్నాడు. “నేను లయను నిలపగలను. వేర్వేరు చోట్ల అందరికీ స్పష్టమైన ప్రారంభం ఇవ్వడం సాధన చేయాలి.” ప్రాంగణంలో సాధన చేసినప్పుడు నోటితో ఇచ్చిన లెక్క వినడం కష్టమైంది. కనిపించే సూచనను మార్చుకోవడానికి మరియం తోడ్పడింది. కొత్త చోటు ఒక ఇబ్బందిని జోడించింది. అప్పటికే తాను చేయగలిగినది స్పష్టంగా రాసుకోవడంతో తర్వాత ఏ భాగాన్ని సాధన చేయాలో ఎంచుకోగలిగాడు.
`),
  mistakes: blocks(`
Counting what you like as proof of your current skill|నచ్చిన పనినే సామర్థ్యానికి ఆధారంగా తీసుకోవడం
Keep the interest and look for an action that produced a result.|ఆసక్తిని ఉంచుకుని ఫలితం ఇచ్చిన పని ఏదో చూడండి.

Changing several things at once|ఒకేసారి ఎన్నో మార్పులు చేయడం
Keep the task comparable while testing one change you can observe.|గమనించగల ఒక్క మార్పు చేస్తూ పనిని పోల్చుకోగలిగేలా ఉంచండి.

Treating a hard start as a prediction|తొలి ఇబ్బందితో ఫలితం ముందే తేల్చడం
Check the first step, ask for help and review a later attempt.|మొదటి దశ చూడండి. సహాయం అడిగి తర్వాతి ప్రయత్నాన్ని పరిశీలించండి.
`),
  exercises: exercises(`
Collect two examples|రెండు ఉదాహరణలు తీసుకోండి
Name a strength from repeated evidence.|పలుమార్లు చూసిన ఆధారంతో బలం గుర్తించడం.
Use two ordinary tasks from this month.|ఈ నెలలో చేసిన రెండు సాధారణ పనులు తీసుకోండి.
Write the action that helped in each task.|ఒక్కో పనిలో ఉపయోగపడిన చర్య రాయండి.
Write who benefited and how you could check it.|ఎవరికి ఉపయోగపడిందో, ఎలా చూసుకోగలరో రాయండి.
Two teammates found their materials quickly after I sorted them by task.|పని బట్టి సామగ్రి అమర్చాక ఇద్దరు తోటి వ్యక్తులు త్వరగా వస్తువులు కనుగొన్నారు.
Which conditions were similar?|ఏ పరిస్థితులు ఒకేలా ఉన్నాయి?

Choose a narrow practice goal|ఒక చిన్న సాధన లక్ష్యం ఎంచుకోండి
Translate a broad label into an action.|విస్తృత మాటను ఒక నిర్దిష్ట పనిగా మార్చడం.
Choose a task you wish to do more reliably.|మరింత నమ్మదగినట్టు చేయాలనుకున్న పని ఎంచుకోండి.
Circle the first point that becomes difficult.|మొదట కష్టం వచ్చే దశను గుర్తించండి.
Write a sign that would show a useful attempt.|ఉపయోగపడిన ప్రయత్నాన్ని చూపే సూచన రాయండి.
The group starts together when I give a four-beat count.|నాలుగు తాళాలు లెక్కపెడితే బృందం కలిసి మొదలుపెడుతుంది.
What can you observe without rating yourself?|మీకు తీర్పు ఇవ్వకుండా ఏది గమనించగలరు?

Try a familiar way of starting|పరిచయమైన పద్ధతితో మొదలు పెట్టండి
Use an existing strength on an unfamiliar task.|కొత్త పనికి ఇప్పటికే ఉన్న బలాన్ని వాడడం.
Choose a short task with a new part.|కొత్త భాగం ఉన్న చిన్న పని ఎంచుకోండి.
Name a skill you can borrow from another setting.|మరో సందర్భం నుంచి తీసుకోగల నైపుణ్యం చెప్పండి.
Use it before asking for help with the new part.|కొత్త భాగానికి సహాయం అడగేముందు ఆ నైపుణ్యం వాడండి.
A short outline helps me explain a model aloud.|చిన్న రూపురేఖతో నమూనాను మాటల్లో వివరించగలను.
Which part still needs support?|ఇంకా ఏ భాగానికి తోడ్పాటు కావాలి?

Ask what the listener did|వినేవారు ఏం చేశారో అడగండి
Learn whether an explanation was useful.|వివరణ ఉపయోగపడిందో తెలుసుకోవడం.
Use directions to a familiar place.|పరిచయమైన చోటుకు దారి చెప్పండి.
Ask a listener where they turned first.|వినేవారు మొదట ఎక్కడ తిరిగారో అడగండి.
Change just the unclear instruction and try once more.|అర్థం కాని సూచననే మార్చి మరోసారి ప్రయత్నించండి.
Turn at the blue door rather than going over there.|“అటు వెళ్లండి” అన్న బదులు నీలి ద్వారం దగ్గర తిరగండి.
How did the revised instruction change their action?|కొత్త సూచనతో వారు చేసిన పని ఎలా మారింది?

Compare fair conditions|సరిపోయే పరిస్థితులను పోల్చండి
Separate skill from different opportunities.|నైపుణ్యాన్ని వేర్వేరు అవకాశాల నుంచి విడదీయడం.
Compare two recent drafts or rehearsals.|రెండు ఇటీవలి ముసాయిదాలు లేదా సాధనలు పోల్చండి.
Write the time, tools and instructions available for each.|ఒక్కోసారి ఉన్న సమయం, పనిముట్లు, సూచనలు రాయండి.
Decide whether the attempts can support the same conclusion.|రెండు ప్రయత్నాలతో ఒకే నిర్ణయం తీసుకోవచ్చో చూడండి.
I had a quiet table for the first draft and a crowded one for the second.|తొలి ముసాయిదాకు ప్రశాంతమైన బల్ల ఉంది. రెండోదానికి రద్దీ ఉంది.
What would make the next comparison useful?|తర్వాతి పోలిక ఉపయోగపడాలంటే ఏం చేయాలి?

Practise only the first part|మొదటి భాగాన్ని మాత్రమే సాధన చేయండి
Reduce the size of a difficult task.|కష్టమైన పనిని చిన్నది చేయడం.
Choose a regular activity with a confusing first step.|మొదటి దశలో గందరగోళం వచ్చే సాధారణ పని ఎంచుకోండి.
Ask someone to show just the first step safely.|సురక్షితంగా మొదటి దశనే చూపమని అడగండి.
Repeat it twice before checking the next step.|తర్వాతి దశ చూసే ముందు దాన్ని రెండుసార్లు చేయండి.
Mark the fold before making the whole paper shape.|కాగితం బొమ్మ మొత్తానికి ముందు మడత గుర్తించండి.
Did a smaller practice change what you noticed?|చిన్న సాధనతో మీరు గమనించినది మారిందా?

Make a workable offer|చేయగల సహాయాన్ని చెప్పండి
Use a strength without taking over a whole task.|పని మొత్తాన్ని తీసుకోకుండా బలాన్ని వాడడం.
Pick a shared task someone has asked you to help with.|సహాయం అడిగిన ఉమ్మడి పని ఎంచుకోండి.
List the part you can finish and the time you have.|పూర్తి చేయగల భాగం, ఉన్న సమయం రాయండి.
Offer that part and check what still needs support.|ఆ భాగం చేస్తానని చెప్పి ఇంకెక్కడ సహాయం కావాలో చూడండి.
I can arrange the samples by noon, and I need someone to deliver them.|మధ్యాహ్నానికి నమూనాలు అమర్చగలను. వాటిని చేర్చడానికి ఒకరు కావాలి.
What makes the offer clear to the person receiving it?|సహాయం పొందేవారికి మీ మాట ఎలా స్పష్టంగా ఉంటుంది?

Turn praise into a practice clue|పొగడ్త నుంచి సాధనకు సూచన తీసుకోండి
Find the action behind a broad positive comment.|పెద్ద పొగడ్త వెనక ఉన్న నిర్దిష్ట చర్య తెలుసుకోవడం.
Recall a comment from someone who saw a recent task.|ఇటీవలి పని చూసిన వ్యక్తి మాట గుర్తుచేసుకోండి.
Ask which detail was useful to them.|ఏ వివరంతో తోడ్పాటు దొరికిందో అడగండి.
Try that detail on another low-stakes task.|మరో చిన్న పనిలో అదే వివరాన్ని ప్రయత్నించండి.
The wide spacing made the diagram easier to follow.|ఖాళీ ఎక్కువగా ఉండటంతో పటం అర్థం చేసుకోవడం సులభమైంది.
What can you carry over without copying everything?|మొత్తం నకలు చేయకుండానే ఏది తీసుకెళ్లగలరు?

Test one adjustment|ఒక మార్పును పరీక్షించండి
Check whether a specific change helps.|నిర్దిష్ట మార్పు తోడ్పడిందో చూడడం.
Use a safe repeatable task such as explaining a process.|ఒక పద్ధతి వివరించడం వంటి సురక్షితంగా మళ్లీ చేయగల పని తీసుకోండి.
Keep the goal, listener and materials the same where possible.|వీలైనంత వరకు లక్ష్యం, వినేవారు, సామగ్రి ఒకేలా ఉంచండి.
Change one step and compare what happened.|ఒక దశ మార్చి ఫలితాన్ని పోల్చండి.
I added one pause. My partner could repeat the two steps.|ఒక విరామం ఇచ్చాను. తోటి వ్యక్తి రెండు దశలూ తిరిగి చెప్పగలిగారు.
What might still explain part of the difference?|తేడాలో కొంత భాగానికి ఇంకా ఏ కారణం ఉండవచ్చు?

Review your next week|వచ్చే వారాన్ని సమీక్షించండి
Keep what works and choose where to spend time next.|తోడ్పడినది ఉంచుకుని తర్వాత సమయం ఎక్కడ పెట్టాలో ఎంచుకోవడం.
Review two or three attempts in one skill.|ఒక నైపుణ్యంలో రెండు మూడు ప్రయత్నాలు చూడండి.
Mark one useful result and one remaining difficulty.|ఒక ఉపయోగకర ఫలితం, ఇంకా ఉన్న ఒక ఇబ్బంది గుర్తించండి.
Decide whether to repeat, seek support, or change the target.|మళ్లీ చేయాలా, తోడు అడగాలా, లక్ష్యం మార్చాలా నిర్ణయించండి.
I can give the directions in a quiet room. Next I will try when people are moving around.|ప్రశాంత గదిలో దారి చెప్పగలను. తర్వాత జనం తిరుగుతున్నప్పుడు ప్రయత్నిస్తాను.
What evidence will you look for next time?|మరోసారి ఏ ఆధారం కోసం చూస్తారు?
`),
  decision: {
    id: 'practice-station',
    title: lines(`Choose a role for the next open afternoon|తర్వాతి సందర్శన రోజుకు పాత్ర ఎంచుకోండి`)[0],
    scene: lines(`You can arrange materials well and want to learn to guide visitors. The event starts in an hour and another volunteer offers to work with you.|సామగ్రి బాగా అమర్చగలరు. సందర్శకులకు దారి చెప్పడం నేర్చుకోవాలి. కార్యక్రమం గంటలో మొదలవుతుంది. మరో కార్యకర్త మీతో పని చేస్తానన్నారు.`)[0],
    choices: blocks(`
Arrange supplies and practise one greeting with the volunteer|సామగ్రి అమర్చి, తోటి కార్యకర్తతో ఒక పలకరింపు సాధన చేయండి
You use a reliable strength while making the unfamiliar step manageable. Decide in advance how the other person can step in when a visitor has a difficult question.|నమ్మదగిన బలం వాడుతూనే కొత్త అడుగును సులభం చేస్తారు. కష్టమైన ప్రశ్న వస్తే తోటి వ్యక్తి ఎలా సహాయం చేయాలో ముందే తేల్చుకోండి.

Observe the volunteer until the first rush passes|మొదటి రద్దీ తగ్గేదాకా తోటి కార్యకర్తను గమనించండి
Watching can show which questions actually come up. Ask to take one suitable turn later if you want to test what you observed.|చూడడం వల్ల నిజంగా ఏ ప్రశ్నలు వస్తాయో తెలుస్తుంది. గమనించినదాన్ని పరీక్షించాలంటే తర్వాత కుదిరే ఒక వంతు అడగండి.

Write a short route guide and ask a visitor to test it|చిన్న దారి సూచన రాసి సందర్శకుడిని పరీక్షించమని అడగండి
This tests whether your instructions work. Check whether visitors can read it and keep a person available for a question.|మీ సూచనలు పనిచేస్తాయో పరీక్షించవచ్చు. సందర్శకులు చదవగలరో చూసి, సందేహం అడగడానికి ఒకరిని అందుబాటులో ఉంచండి.
`),
  },
  application: lines(`
Before a task, name one strength you can apply and one unfamiliar part.|పనికి ముందు వాడగల ఒక బలం, ఒక కొత్త భాగం చెప్పుకోండి.
Practise that part once under manageable conditions and ask for a specific observation.|సులభమైన పరిస్థితిలో ఆ భాగం ఒకసారి చేసి, నిర్దిష్ట గమనిక అడగండి.
Compare the result with another attempt and choose what to adjust.|మరో ప్రయత్నంతో ఫలితం పోల్చి ఏది మార్చాలో ఎంచుకోండి.
`),
  reflection: lines(`
Which strength can you describe using two ordinary examples?|రెండు సాధారణ ఉదాహరణలతో ఏ బలాన్ని వివరించగలరు?
Which part of a new skill is difficult for you right now?|ఇప్పుడు కొత్త నైపుణ్యంలో ఏ భాగం కష్టంగా ఉంది?
When did a change in the setting make useful work possible?|పరిస్థితి మారడంతో ఉపయోగపడే పని ఎప్పుడు చేయగలిగారు?
Who can describe one action they observed, without rating you as a person?|మీ గురించి తీర్పు ఇవ్వకుండా ఒక గమనించిన పని ఎవరు చెప్పగలరు?
What result will tell you whether your next adjustment helped?|తర్వాతి మార్పు ఉపయోగపడిందని ఏ ఫలితం చెబుతుంది?
`),
  quiz: questions(`
Which statement gives useful evidence of a current strength?|ఇప్పుడున్న బలానికి ఉపయోగపడే ఆధారం ఏది?
Two groups followed my diagrams without asking for the first step.|నా పటాలతో రెండు బృందాలు మొదటి అడుగు అడగకుండానే పనిచేశాయి.
I like drawing more than every other task.|మిగతా పనులన్నిటికంటే గీయడం నచ్చుతుంది.
A classmate called me talented once.|ఒకసారి తోటి విద్యార్థి నన్ను ప్రతిభగలవారన్నారు.
Observed results across occasions tell you what the skill currently makes possible.|పలు సందర్భాల్లో గమనించిన ఫలితాలతో నైపుణ్యం ఇప్పుడు ఏం చేయగలుగుతోందో తెలుస్తుంది.

You lose visitors at the first turning. Which target is most specific?|మొదటి మలుపు దగ్గర సందర్శకులకు దారి తెలియడం లేదు. నిర్దిష్ట లక్ష్యం ఏది?
Give one clear landmark so a new visitor finds the first turning.|కొత్తవారికి మొదటి మలుపు దొరికేలా ఒక స్పష్టమైన గుర్తు చెప్పడం.
Become perfect at communication.|సంభాషణలో అన్ని విధాలా పరిపూర్ణంగా ఉండడం.
Use more colorful paper everywhere.|అన్ని చోట్లా రంగుల కాగితం ఎక్కువగా వాడడం.
A specific action and observable result give you a useful test.|నిర్దిష్ట పని, కనిపించే ఫలితంతో ఉపయోగపడే పరీక్ష చేయవచ్చు.

You enjoy scoring a game but have never kept the official tally. What describes that accurately?|ఆటలో లెక్కించడం నచ్చుతుంది. అధికారిక లెక్క ఎప్పుడూ రాయలేదు. సరైన వివరణ ఏది?
You have an interest and a skill to test under guidance.|మీకు ఆసక్తి ఉంది. తోడ్పాటుతో పరీక్షించాల్సిన నైపుణ్యం ఉంది.
Your interest proves that you can do the full job alone.|ఆసక్తి ఉందంటే పని మొత్తం ఒంటరిగా చేయగలరు.
You must choose another activity entirely.|మొత్తం వేరే పనిని ఎంచుకోవాలి.
An interest can motivate a first attempt while practice shows current ability.|ఆసక్తితో మొదటి ప్రయత్నం చేయవచ్చు. ప్రస్తుత సామర్థ్యం సాధనతో తెలుస్తుంది.

You can keep the rhythm after a song begins. The group enters late. What should you practise first?|పాట మొదలయ్యాక మీరు లయను ఉంచగలరు. బృందం ఆలస్యంగా మొదలుపెడుతోంది. ముందు ఏది సాధన చేయాలి?
A clear count or visible signal for the entrance.|ప్రారంభానికి స్పష్టమైన లెక్క లేదా కనిపించే సంకేతం.
The whole song as loudly as possible.|పాట మొత్తాన్ని వీలైనంత గట్టిగా వాయించడం.
Only the section the group already plays together.|బృందం ఇప్పటికే కలిసి చేసే భాగాన్నే సాధన చేయడం.
Practise the part that causes the delay and keep the skill that already works.|ఆలస్యం కలిగించే భాగాన్ని సాధన చేసి, ఇప్పటికే పనిచేసే నైపుణ్యాన్ని వాడండి.

One report is better than another, but you had twice as much preparation time. What can you learn?|ఒక నివేదిక బాగా వచ్చింది. కానీ దానికి సిద్ధత సమయం రెండింతలు ఉంది. ఏం తెలుసుకోవచ్చు?
Preparation may have affected the result, so check a comparable attempt.|సిద్ధత ఫలితాన్ని మార్చి ఉండవచ్చు. పోల్చుకోగల ప్రయత్నం చూడాలి.
A better result proves a permanent increase in ability.|మెరుగైన ఫలితం సామర్థ్యం శాశ్వతంగా పెరిగిందని చూపిస్తుంది.
Time never affects how a report turns out.|నివేదికపై సమయం ప్రభావం చూపదు.
The comparison is more useful when relevant conditions are similar.|ముఖ్యమైన పరిస్థితులు దగ్గరగా ఉంటే పోలికతో ఎక్కువ తెలుస్తుంది.

A teammate says your outline is unclear. What do you ask?|మీ రూపురేఖ స్పష్టంగా లేదని తోటి వ్యక్తి అంటున్నారు. ఏం అడుగుతారు?
Which step was hard to find and what were you looking for?|ఏ దశ దొరకలేదు? దేనికోసం వెతికారు?
Do you think I have no ability?|నాకు సామర్థ్యం లేదని అనుకుంటున్నారా?
Can you rate my personality instead?|నా వ్యక్తిత్వానికి మార్కులు వేస్తారా?
Specific feedback lets you change something you can observe.|నిర్దిష్ట సూచనతో గమనించగల ఒక విషయం మార్చుకోవచ్చు.

You like organizing materials and want to practise speaking. Which action uses a strength?|సామగ్రి అమర్చడం నచ్చుతుంది. మాట్లాడటం సాధన చేయాలి. బలాన్ని వాడే పని ఏది?
Make a short checklist for a spoken explanation and try it with a partner.|మాటల్లో వివరణకు చిన్న జాబితా రాసి తోటి వ్యక్తితో ప్రయత్నించడం.
Give all the speaking to a partner every time.|ప్రతిసారీ మాట్లాడే పని మొత్తాన్ని తోటి వ్యక్తికే ఇవ్వడం.
Avoid arranging materials because it is already easy.|అమర్చడం సులభమని ఆ పనిని కూడా మానేయడం.
A familiar way to organize can support a less familiar way to share.|పరిచయమైన అమరిక తీరుతో కొత్తగా విషయం చెప్పడం సులభమవుతుంది.

Your first improvement attempt made little difference. What is useful next?|తొలి మార్పుతో ఎక్కువ తేడా రాలేదు. తర్వాత ఏది ఉపయోగపడుతుంది?
Check the first difficult step and ask for one demonstration.|మొదట కష్టమైన దశ చూసి ఒకసారి చేసి చూపమని అడగడం.
Repeat the same full attempt indefinitely.|అదే పూర్తి ప్రయత్నాన్ని ఆపకుండా మళ్లీ మళ్లీ చేయడం.
Decide that practice will never help you.|సాధన ఎప్పటికీ ఉపయోగపడదని తేల్చుకోవడం.
The result gives information about where to adjust the next attempt.|ఫలితంతో తర్వాతి ప్రయత్నం ఎక్కడ మార్చాలో తెలుస్తుంది.

You can check two sheets well, but someone asks you to check ten before lunch. What fits better?|రెండు పత్రాలు బాగా చూడగలరు. భోజనం ముందు పది చూడమన్నారు. ఏది సరైనది?
State which sheets you can check and the time you can finish.|ఏ పత్రాలు చూడగలరో, ఎప్పటికి పూర్తవుతాయో చెప్పడం.
Agree to everything to prove you are helpful.|తోడ్పడగలరని చూపించడానికి అన్నింటికీ ఒప్పుకోవడం.
Check all ten quickly even if key details are missed.|ముఖ్య వివరాలు తప్పినా పదింటినీ వేగంగా చూడడం.
A reliable offer uses your strength within the time available.|ఉన్న సమయానికి తగ్గ సహాయంతో మీ బలాన్ని నమ్మదగినట్టు వాడవచ్చు.

You gave directions twice. What is the most useful result to record?|రెండుసార్లు దారి చెప్పారు. ఏ ఫలితం రాయడం ఎక్కువ ఉపయోగం?
Whether the listeners found the right place and where any of them hesitated.|వినేవారికి సరైన చోటు దొరికిందా, ఎక్కడైనా ఆగారా అనేది.
How confident you looked from a distance.|దూరం నుంచి ఎంత ధైర్యంగా కనిపించారు అనేది.
Whether everybody complimented you.|అందరూ పొగిడారా అనేది.
The action you wanted to support gives a useful measure of progress.|మీరు తోడ్పడాలనుకున్న పనితో ప్రగతిని ఉపయోగకరంగా గుర్తించవచ్చు.
`),
  affirmations: lines(`
I can recognize strengths through actions I have observed.|గమనించిన పనులతో నా బలాలను గుర్తించగలను.
I can choose a small part of a skill to improve.|నైపుణ్యంలో మెరుగుపరచుకోవాల్సిన చిన్న భాగాన్ని ఎంచుకోగలను.
I can ask for help with a specific step.|ఒక నిర్దిష్ట దశకు సహాయం అడగగలను.
I can use a skill I already have to learn something new.|ఇప్పటికే ఉన్న నైపుణ్యంతో కొత్తది నేర్చుకోగలను.
I can compare attempts without ranking my worth.|నా విలువకు మార్కు వేయకుండా ప్రయత్నాలను పోల్చగలను.
`),
  challenge: lines(`Today, use one strength to help someone complete a task. Ask which action made a difference and record the result in a sentence.|ఈరోజు ఒక బలాన్ని ఉపయోగించి ఎవరికైనా పని పూర్తి చేసేందుకు తోడ్పడండి. ఏ చర్య వల్ల తేడా వచ్చిందో అడిగి ఒక్క వాక్యంలో రాయండి.`)[0],
  summary: paragraphs(`
Look at what you do, where you do it and what happens afterward. Name a strength by using several examples. Choose an improvement at the level of one action, apply an existing strength where possible and ask for feedback on the part that can change. Compare similar attempts, keep useful conditions and pick a next step that fits your time and resources.|మీరు చేసే పని, చేసే చోటు, తర్వాత జరిగేది గమనించండి. కొన్ని ఉదాహరణలతో మీ బలాన్ని చెప్పండి. మెరుగుపరచడానికి ఒక చర్య ఎంచుకోండి. వీలైతే పాత బలాన్ని వాడండి. మార్చగల భాగంపై నిర్దిష్ట సూచన అడగండి. పోల్చుకోగల ప్రయత్నాలను చూడండి. తోడ్పడే పరిస్థితులను ఉంచుకుని మీ సమయం, వనరులకు సరిపోయే తర్వాతి అడుగు ఎంచుకోండి.
`),
  related: [{ href: '/dashboard/modules/personalityDevelopment/chapter/pd-02', en: 'Self-awareness', te: 'స్వీయ అవగాహన' }],
};

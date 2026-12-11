import { conversations, examples, exercises, pairs, passage, passages, quiz, scenario, stories } from '../readingWorkshop.js';

export default {
  readingTimeMin: 19,
  objectives: passages(`
Decide what an exchange should make possible. | సంభాషణ వల్ల ఏది సాధ్యమవ్వాలో తేల్చడం.
Express a clear request and hear the other person's constraints. | స్పష్టమైన అభ్యర్థన చెప్పి అవతలివారి ఇబ్బందులు వినడం.
Check the result and revise the approach when needed. | ఫలితం చూసి అవసరమైనప్పుడు పద్ధతి మార్చడం.
`),
  introduction: passages(`
At the library, Asha asks a new helper to “sort this out quickly.” She means that returned books should be separated from the books waiting for labels. The helper works hard and makes a neat pile ordered by size. Asha's instruction sounded direct and the helper paid attention. Still, the pile cannot be used. A clearer request would make the purpose visible and give the helper a chance to ask what to do with a book that has no label. | గ్రంథాలయంలో “ఇది త్వరగా సర్దు” అని ఆశ కొత్త సహాయకుడికి చెప్పింది. తిరిగి వచ్చిన పుస్తకాలు, పేర్లు పెట్టాల్సిన పుస్తకాలు వేరు చేయాలని ఆమె ఉద్దేశం. సహాయకుడు శ్రద్ధగా పనిచేసి పరిమాణం ప్రకారం చక్కగా పేర్చాడు. ఆశ మాట సూటిగా అనిపించింది. సహాయకుడు విన్నాడు. అయినా ఆ కట్టను అలాగే వాడలేరు. స్పష్టమైన అభ్యర్థనతో పని ఉద్దేశం తెలుస్తుంది. పేరులేని పుస్తకాన్ని ఏం చేయాలో అడగడానికి అవకాశమూ ఉంటుంది.
Effectiveness is about what people can understand and do together, including their ability to disagree honestly. A polished speech can leave the audience unsure of what to do. A short conversation can help people agree on the next step or realise they need a different plan. This chapter teaches you to set the purpose, choose the useful details and check the real outcome. | సమర్థమైన సంభాషణలో మనుషులు ఏది అర్థం చేసుకోగలరు, ఏది కలిసి చేయగలరు, విభేదాన్ని నిజాయతీగా చెప్పగలరా అన్నది ముఖ్యం. అందంగా మాట్లాడినా తర్వాత ఏం చేయాలో వినేవారికి తెలియకపోవచ్చు. చిన్న సంభాషణతో తర్వాతి అడుగును ఒప్పుకోవచ్చు లేదా ఇంకో ఏర్పాటు అవసరమని తెలుసుకోవచ్చు. ఉద్దేశం తేల్చడం, అవసరమైన వివరాలు ఎంచుకోవడం, నిజమైన ఫలితం చూడడం ఈ పాఠంలో నేర్చుకుంటారు.
`),
  definition: passage(`Effective communication makes the intended meaning usable for the people involved. It combines a clear purpose, relevant information, respect for the other person's response and a way to check what the exchange achieved. | ప్రభావవంతమైన సంభాషణలో చెప్పాలనుకున్న భావం సంబంధమున్న వారికి ఉపయోగపడేలా చేరుతుంది. దానికి స్పష్టమైన ఉద్దేశం, అవసరమైన సమాచారం, ఎదుటివారి స్పందనకు గౌరవం, ఫలితాన్ని చూసే మార్గం అవసరం.`),
  explanation: passages(`
Begin with a practical outcome. “Give a better explanation” is hard to judge. “A visitor should be able to find the return desk on the first try” gives you something to test. Where a conversation concerns a feeling, the outcome may be that the other person gets a fair hearing and can state what they need. The purpose should describe what would make the exchange worthwhile, rather than requiring that the other person agree with you. | ఆచరణలో కనిపించే ఫలితంతో మొదలుపెట్టండి. “మంచి వివరణ ఇవ్వాలి” అనేది అంచనా వేయడం కష్టం. “సందర్శకుడికి తిరిగిచ్చే బల్ల మొదటి ప్రయత్నంలోనే దొరకాలి” అన్నది పరీక్షించవచ్చు. భావం గురించి మాట్లాడితే అవతలివారి మాట పూర్తిగా వినడం, వారికి కావాల్సింది చెప్పగలగడం ఫలితం కావచ్చు. సంభాషణతో ఏది సాధ్యమైతే ఉపయోగమో ఉద్దేశంలో చెప్పండి. ఎదుటివారు తప్పకుండా ఒప్పుకోవాలనే షరతు పెట్టవద్దు.
Put the main point where it is easy to find. A message about a venue change can start with the new room and time, then explain why it moved. A serious disagreement may need one sentence of context first, such as “I want us to agree on how we share the work.” Follow with a concrete detail and a request. Too much background can bury the action. Too little can leave people wondering why they were asked or how to respond. | ముఖ్యమైన మాట సులభంగా దొరికే చోట చెప్పండి. చోటు మారిన సందేశంలో కొత్త గది, సమయంతో మొదలుపెట్టి తర్వాత కారణం చెప్పవచ్చు. పెద్ద విభేదంలో “పని ఎలా పంచుకోవాలో మనం తేల్చుకోవాలి” అనే ఒక్క సందర్భ వాక్యం ముందు అవసరం కావచ్చు. తర్వాత నిర్దిష్ట వివరమూ, అభ్యర్థనా చెప్పండి. నేపథ్యం ఎక్కువైతే అసలు పని అందులో దాక్కుంటుంది. మరీ తక్కువైతే ఎందుకు అడిగారు, ఎలా స్పందించాలి అని సందేహం రావచ్చు.
Choose words based on what the other person has seen. A new volunteer may not know what a usual form or standard folder looks like. Point them to a labelled object, say what counts as finished, and let them ask about an exception. An experienced volunteer may need only the changed detail. Clarity includes respecting the person's knowledge. Repeating basic instructions to someone who already understands them can take time away from a real question. | అవతలివారు ఏది చూసారో బట్టి మాటలు ఎంచుకోండి. అలవాటైన పత్రం లేదా మామూలు దస్త్రం ఎలా ఉంటుందో కొత్త సహాయకుడికి తెలియకపోవచ్చు. పేరు ఉన్న వస్తువు చూపండి. ఏది పూర్తయిన పనిగా భావిస్తారో చెప్పండి. ప్రత్యేక పరిస్థితి గురించి అడగనివ్వండి. అనుభవం ఉన్నవారికి మారిన వివరమే సరిపోవచ్చు. స్పష్టత అంటే వారి పరిజ్ఞానాన్నీ గౌరవించడం. తెలిసిన వారికి ప్రాథమిక సూచనలు మళ్లీ చెబితే అసలు ప్రశ్నకు సమయం తగ్గుతుంది.
Make the request answerable. “Help more” gives the listener no way to know how much is needed. “Can you label the five boxes before lunch?” allows a real answer. They may say two boxes are possible because another task is due. That answer helps you adjust the plan. When refusal would be difficult because of age, role or pressure, ask what would make the request workable and give the person time or a private way to answer. | జవాబు చెప్పగలిగేలా అభ్యర్థన చేయండి. “ఇంకాస్త సాయం చేయి” అంటే ఎంత చేయాలో తెలియదు. “భోజనానికి ముందు ఐదు పెట్టెలకు పేర్లు పెట్టగలవా?” అంటే నిజమైన జవాబు చెప్పవచ్చు. ఇంకో గడువు ఉంది కాబట్టి రెండు పెట్టెలే కుదురుతాయని చెప్పవచ్చు. ఆ జవాబుతో ఏర్పాటు మార్చుకోవచ్చు. వయసు, పాత్ర, ఒత్తిడి వల్ల కుదరదని చెప్పడం కష్టమైతే ఏ మార్పుతో పని కుదురుతుందో అడగండి. జవాబుకు సమయం లేదా విడిగా చెప్పే వీలు ఇవ్వండి.
Close the exchange at the right level of detail. A casual invitation might need a simple yes or no. A handover might need who will act, when it is due and who can help if a part is missing. A message to an entire class should tell people what to do immediately and where to check changes. If someone repeats the plan incorrectly, review your wording before deciding that the person was not listening. Their answer shows you a place where the message can improve. | తగిన వివరంతో సంభాషణ ముగించండి. మామూలు ఆహ్వానానికి అవును, కాదు సరిపోవచ్చు. పని అప్పగింపులో ఎవరు చేస్తారు, ఎప్పటికి, లోటుంటే ఎవరు సాయం చేస్తారో కావచ్చు. తరగతి మొత్తానికి పంపే సందేశంలో వెంటనే ఏం చేయాలి, మార్పు ఎక్కడ చూడాలో ఉండాలి. వారు తప్పుగా తిరిగి చెబితే వినలేదని తీర్పు చెప్పేముందు మీ మాటను చూడండి. వారి జవాబుతో సందేశం మెరుగుపడాల్సిన చోటు తెలుస్తుంది.
Review what actually happened. If a person knew the time but the room was closed, the message may have been clear while the plan itself failed. If several people found the wrong room, check whether the sign or wording led them there. If a friend heard the request and declined it, their answer may be useful even though you hoped for yes. Review the part you can change and leave room for the other person's decision. | నిజంగా ఏం జరిగిందో చూడండి. సమయం తెలిసినా గది మూసుంటే సందేశం స్పష్టంగానే ఉండొచ్చు. ఏర్పాటు మాత్రం కుదరలేదు. చాలామంది తప్పు గదికి వెళ్లితే పలక లేదా మాట అటు పంపిందా చూడండి. అభ్యర్థన విని స్నేహితుడు కుదరదంటే, మీకు అవునని ఆశ ఉన్నా వారి జవాబు ఉపయోగకరమే. మీరు మార్చగల భాగాన్ని చూసుకుని, అవతలివారి నిర్ణయానికి చోటివ్వండి.
`),
  how: passage(`Define a visible outcome, state the main point and relevant details, then invite the other person's response. Agree on an action if one is needed. Check whether they could act and change the wording, timing or plan if their response shows a problem. | కనిపించే ఫలితం తేల్చండి. ముఖ్యమైన మాట, అవసరమైన వివరాలు చెప్పండి. అవతలివారి జవాబుకు చోటివ్వండి. పని అవసరమైతే ఒప్పుకోండి. వారు చేయగలిగారో చూడండి. ఇబ్బంది తెలిస్తే మాట, సమయం లేదా ఏర్పాటు మార్చండి.`),
  importance: passage(`A clear request saves effort in a group project. A fair hearing reduces the pressure to guess what a friend wants. An accurate handover prevents the next worker from repeating a completed job. In each case, the benefit comes from fitting the exchange to the people and the action, rather than simply speaking for longer. | స్పష్టమైన అభ్యర్థన బృంద పనిలో శ్రమ తగ్గిస్తుంది. శ్రద్ధగా వింటే స్నేహితుడికి ఏం కావాలో ఊహించాల్సిన ఒత్తిడి తగ్గుతుంది. కచ్చితమైన అప్పగింపుతో తర్వాతివారు అయిపోయిన పనిని మళ్లీ చేయరు. ప్రతి సందర్భంలో ఎక్కువసేపు మాట్లాడడం కన్నా, మనుషులకు పనికి సరిపోయే సంభాషణ వల్ల ప్రయోజనం వస్తుంది.`),
  psychology: passage(`The Clear Communication Index from the United States public health agency distinguishes a main message from a call to action. It was designed to assess public-facing materials, not every conversation. Its distinction is useful here: a person may understand what happened and still need to hear what to do. In a dialogue, add a chance to ask a question or raise a real constraint. | అమెరికా ప్రజారోగ్య సంస్థ స్పష్టమైన సమాచార తనిఖీలో ముఖ్య సందేశం, చేయాల్సిన పని వేరుగా చూస్తారు. అది ప్రజలకు ఇచ్చే సమాచారాన్ని పరిశీలించడానికి రూపొందింది. ప్రతి మాటకు కొలత కాదు. అయినా ఆ తేడా ఉపయోగపడుతుంది. జరిగినది అర్థమైనా ఏం చేయాలో ఇంకా చెప్పాల్సి రావచ్చు. నేరుగా మాట్లాడేటప్పుడు ప్రశ్న అడగడానికి లేదా నిజమైన ఇబ్బంది చెప్పడానికి అవకాశం ఇవ్వండి.`),
  source: { href: 'https://www.cdc.gov/ccindex/tool/how-to-use.html', en: 'Centers for Disease Control and Prevention · Clear Communication Index', te: 'అమెరికా వ్యాధి నియంత్రణ, నివారణ కేంద్రాలు · స్పష్టమైన సమాచారాన్ని తనిఖీ చేసే పద్ధతి' },
  difficulties: passages(`
A polished message can conceal an unclear request. | చక్కగా చెప్పిన మాటలోనూ అభ్యర్థన అస్పష్టంగా ఉండవచ్చు.
An answer given under pressure may conceal a real constraint. | ఒత్తిడిలో చెప్పిన జవాబుతో నిజమైన ఇబ్బంది బయటపడకపోవచ్చు.
An impractical plan can fail even when everybody understands the words. | మాట అందరికీ అర్థమైనా అమలు చేయలేని ఏర్పాటు విఫలం కావచ్చు.
`),
  examples: examples(`
Sorting the books | A new volunteer makes a tidy pile by size. | The task requires separating returns from unlabelled books. | Say that they should have known the usual way. | Name the two groups, show one book from each, and explain what to do when a label is missing. | A demonstration gives the person a usable rule and reduces the chance of guessing about exceptions. | Explain the standard for a finished job.
పుస్తకాలు సర్దడం | కొత్త సహాయకుడు పరిమాణం ప్రకారం చక్కగా పేర్చాడు. | తిరిగిచ్చినవి, పేర్లు పెట్టాల్సినవి వేరు చేయాలి. | మామూలు పద్ధతి ముందే తెలిసి ఉండాలని అనడం. | రెండు రకాలు చెప్పి ఒక్కోదాన్నుంచి ఒక పుస్తకం చూపండి. పేరు లేకపోతే ఏం చేయాలో చెప్పండి. | చేసి చూపితే పాటించగల నియమం తెలుస్తుంది. ప్రత్యేక పుస్తకం వస్తే ఊహించనవసరం తగ్గుతుంది. | పని అయిందని ఎలా తెలుసుకోవాలో చెప్పండి.

Arranging a ride | A parent and learner need to meet after a class that ends earlier today. | One has a meeting and cannot leave work immediately. | Say “Be there on time” and assume the usual location. | State the new time, ask what arrival is possible, and choose a safe place to wait. | The exchange separates the learner's need from an arrangement the parent can actually keep. | Ask what can be promised before settling a plan.
తీసుకెళ్లే ఏర్పాటు | ఈ రోజు తరగతి ముందే ముగుస్తుంది. ఇంట్లో వారు విద్యార్థిని కలవాలి. | ఒకరికి సమావేశం ఉంది. పని నుంచి వెంటనే బయలుదేరలేరు. | “సమయానికి రా” అని మామూలు చోటే అనుకోవడం. | కొత్త సమయం చెప్పి ఎప్పటికి రాగలరో అడిగి సురక్షితంగా ఆగే చోటు ఎంచుకోవడం. | విద్యార్థి అవసరం, ఇంట్లో వారు నిలబెట్టుకోగల ఏర్పాటు వేరుగా తెలుస్తాయి. | ప్రణాళికకు ముందు ఏ మాట నిజంగా ఇవ్వగలరో అడగండి.

The rushed proposal | In a project meeting a student presents six possible designs in a minute. | The team only needs to choose between using wood or card today. | Ask for general opinions on every design. | Say what must be decided now and give the cost and time for the two materials. | A narrower choice gives the team room to reason with the facts they need. | Match the amount of detail to the immediate decision.
తొందరలో ప్రతిపాదన | సమావేశంలో విద్యార్థి నిమిషంలో ఆరు నమూనాలు చూపించాడు. | ఈ రోజు చెక్కా అట్టా అనేదే తేలాలి. | ప్రతి నమూనాపై సాధారణ అభిప్రాయాలు అడగడం. | ఇప్పుడు తేల్చాల్సింది చెప్పి రెండు పదార్థాల ఖర్చు, సమయం ఇవ్వడం. | చిన్న ఎంపికతో అవసరమైన నిజాలు చూసి ఆలోచించవచ్చు. | ఇప్పటి నిర్ణయానికి సరిపోయేంత వివరమే ఇవ్వండి.

A private concern | A teammate stops coming to an early rehearsal. | You want to know whether a different time would help; the reason may be personal. | Ask in front of the whole group why they have stopped. | Ask privately whether the time still works and which times they can attend. | A practical question lets them help solve the issue without sharing details they want to keep. | Choose a channel that suits the sensitivity.
వ్యక్తిగత ఇబ్బంది | తోటి విద్యార్థి పొద్దున్న సాధనకు రావడం మానేశాడు. | వేరే సమయం పనికొస్తుందా అని తెలుసుకోవాలి. కారణం వ్యక్తిగతం కావచ్చు. | బృందం ముందే ఎందుకు రావడం లేదని అడగడం. | సమయం ఇంకా కుదురుతుందా, ఎప్పుడు రాగలరో విడిగా అడగడం. | కారణం గోప్యంగా ఉంచుకుంటూనే పరిష్కారానికి తోడ్పడగలరు. | విషయం వ్యక్తిగతమైతే తగిన మార్గం ఎంచుకోండి.

A missed figure | An interview panel asks how you helped reduce waste in a club. | You remember the action and outcome but not the exact total. | Guess a large figure to sound convincing. | Describe the change you made, what you observed, and say you would need the record for an exact figure. | Specific observations are useful even when a number cannot be confirmed. | Keep a clear boundary around what you know.
గుర్తులేని సంఖ్య | బృందంలో వృథా తగ్గించడానికి ఎలా తోడ్పడ్డారని ఎంపికలో అడిగారు. | పని, ఫలితం గుర్తున్నాయి. ఖచ్చితమైన మొత్తం గుర్తులేదు. | నమ్మేలా కనిపించేందుకు పెద్ద సంఖ్య ఊహించడం. | చేసిన మార్పు, చూసిన ఫలితం చెప్పి ఖచ్చితమైన సంఖ్యకు నమోదు చూడాలనడం. | సంఖ్య నిర్ధారణ కాకపోయినా నిర్దిష్ట గమనికలు ఉపయోగపడతాయి. | మీకు తెలిసిన దానికి స్పష్టమైన హద్దు ఉంచండి.

The unfinished repairs | Two colleagues exchange work at lunch. One has checked the frame but not tightened the last screw. | The next person needs to know whether setup can begin. | Say “it is almost done” and walk away. | Say what has been checked, what remains, and who will confirm when it is ready. | The next person can prepare materials without assuming the frame is ready to use. | Name the important open item during handover.
మిగిలిన పని | భోజనం వద్ద ఇద్దరు పని అప్పగించుకుంటారు. చట్రం చూశారు కానీ చివరి మర బిగించలేదు. | ఏర్పాటు మొదలుపెట్టవచ్చా అని తర్వాతివారికి తెలియాలి. | “దాదాపు అయింది” అని వెళ్లిపోవడం. | ఏది చూశారు, ఏది మిగిలింది, సిద్ధమయ్యాక ఎవరు నిర్ధారిస్తారో చెప్పడం. | చట్రం సిద్ధమని ఊహించకుండా తర్వాతివారు సామగ్రి సిద్ధం చేయగలరు. | అప్పగింపులో ముఖ్యమైన మిగిలిన పని చెప్పండి.

An unwanted solution | A friend says their day was tiring and wishes they had more time. | They may want company rather than a plan for their schedule. | List steps to improve their routine before hearing the problem. | Ask if they want you to listen or help think about one part. | Respecting the purpose keeps the conversation useful for the friend. | Match the response to the need they describe.
వద్దనుకున్న పరిష్కారం | రోజు అలసటగా ఉందని స్నేహితుడు అన్నాడు. ఇంకా సమయం ఉంటే బాగుండేదనుకున్నాడు. | సమయ పట్టిక కంటే తోడు కావచ్చు. | సమస్య వినకుండానే అలవాటు మార్చే దశలు చెప్పడం. | వినాలా, ఒక భాగం ఆలోచించడంలో సాయం కావాలా అని అడగడం. | ఉద్దేశాన్ని గౌరవిస్తే స్నేహితుడికి మాట ఉపయోగపడుతుంది. | వారు చెప్పే అవసరానికి స్పందన సరిపడాలి.

A deadline that cannot move | A teacher asks for work by Friday and a learner has only one evening to use the shared materials. | The requirement is clear but the learner cannot follow the same plan as classmates. | Say yes and hope the materials become available. | Ask which part can use ordinary materials or whether a supervised slot is available. | Understanding the requirement makes it possible to request an adjustment to the method. | Distinguish the goal from one way of reaching it.
మార్చలేని గడువు | శుక్రవారానికి పని ఇవ్వమన్నారు. అందరి సామగ్రి వాడడానికి విద్యార్థికి ఒక్క సాయంత్రమే ఉంది. | అవసరం స్పష్టం. తోటి విద్యార్థుల పద్ధతిలో చేయలేడు. | సరే అని సామగ్రి దొరుకుతుందని ఆశించడం. | సాధారణ వస్తువులతో ఏ భాగం చేయవచ్చో, పర్యవేక్షణలో సమయం దొరుకుతుందో అడగడం. | అవసరం అర్థమైతే పద్ధతి మార్చమని అడగవచ్చు. | లక్ష్యాన్ని దాన్ని చేరే ఒక దారి నుంచి వేరు చేయండి.

Directions to the interview | A notice says “report to our usual office at eight”. | First-time visitors do not know the building or where to ask for help. | Leave the line unchanged because staff understand it. | Add the building, entrance, room and a contact point for access questions. | A useful notice reflects what the intended reader already knows. | Read a notice from the reader's starting point.
ముఖాముఖికి దారి | “ఎనిమిదింటికి మామూలు కార్యాలయానికి రండి” అని ప్రకటనలో ఉంది. | తొలిసారి వచ్చేవారికి భవనం, సాయం ఎక్కడో తెలియదు. | సిబ్బందికి తెలుసు కాబట్టి అలాగే ఉంచడం. | భవనం, ప్రవేశం, గది, దారి ఇబ్బందైతే ఎవరిని అడగాలో చేర్చడం. | వాడాల్సిన వారికి ముందే ఏం తెలుసో ప్రకటన చూసుకుంటుంది. | చదివేవారి స్థానం నుంచి ప్రకటన చూడండి.

Two workable options | Friends decide when to buy materials and disagree about the time. | Both times could work, but different people will have to travel. | Keep arguing for your time until the others give in. | Find out who can travel at both times and agree on a fair division of the trip. | A practical agreement can preserve different preferences instead of turning them into a personal contest. | Compare effects instead of trying to win agreement.
కుదిరే రెండు ఎంపికలు | సామగ్రి కొనాల్సిన సమయంపై స్నేహితులకు అభిప్రాయం వేరు. | రెండు సమయాలూ కుదరవచ్చు. వెళ్లాల్సినవారు మాత్రం వేరు. | మిగతావారు ఒప్పుకునేవరకు మీ సమయంకోసం వాదించడం. | రెండు సమయాల్లో ఎవరు వెళ్లగలరో చూసి న్యాయంగా పని పంచుకోవడం. | భిన్న ఇష్టాలను పోటీగా మార్చకుండా కుదిరే ఏర్పాటు చేసుకోవచ్చు. | ఎవరు గెలిచారనే బదులు ప్రభావాలు పోల్చండి.
`),
  conversations: conversations(`
Two return piles | Asha explains what counts as sorted to a library volunteer. | A clear goal and a sample leave room for exceptions to surface. | Asha | Put returned books on this shelf and unlabelled books in the tray. | Karim | What if a returned book has no label? | Asha | Keep it in the tray. I will check its record before we shelve it. | Karim | I will start with these two and ask if I find another exception.
తిరిగి వచ్చిన రెండు కట్టలు | పనిని ఎలా సర్దితే పూర్తవుతుందో ఆశ వివరిస్తోంది. | నిర్దిష్ట లక్ష్యం, నమూనాతో ప్రత్యేక పరిస్థితి బయటపడుతుంది. | ఆశ | తిరిగిచ్చిన పుస్తకాలు ఈ అరలో, పేరులేనివి పళ్లెంలో పెట్టండి. | కరీం | తిరిగిచ్చిన పుస్తకానికి పేరే లేకపోతే? | ఆశ | పళ్లెంలో ఉంచండి. అరలో పెట్టేముందు నమోదు చూస్తాను. | కరీం | ఈ రెండింటితో మొదలుపెట్టి ఇంకో ప్రత్యేక విషయం కనిపిస్తే అడుగుతాను.

A shorter rehearsal | Two classmates want to preserve the part that matters before their bus. | A direct request gives the other person details to negotiate. | Lata | We have twenty minutes. Can we run the first transition twice? | Nila | Yes, if we move the full rehearsal to tomorrow. | Lata | That works. What cue do you want at the start? | Nila | Point to the last picture and I will start speaking.
చిన్న సాధన | బస్సుకు ముందు ముఖ్యమైన భాగం చేయాలని ఇద్దరు అనుకుంటున్నారు. | సూటి అభ్యర్థనతో మాట్లాడుకోగల వివరాలు దొరుకుతాయి. | లత | ఇరవై నిమిషాలున్నాయి. మొదటి మార్పు రెండుసార్లు చేద్దామా? | నీలా | పూర్తి సాధన రేపు చేస్తే సరే. | లత | కుదురుతుంది. మొదట ఏ సూచన కావాలి? | నీలా | చివరి బొమ్మ చూపు. నేను మాట్లాడడం మొదలుపెడతాను.

An example in an interview | The panel asks what a learner did in a large event. | The answer states an action and what changed without inventing an exact measurement. | Interviewer | What did you contribute to the book drive? | Rafi | I labelled the return boxes and tested the signs with two visitors. | Interviewer | What changed after that check? | Rafi | One visitor went to the wrong box, so I moved its label to face the entrance.
ఎంపికలో ఉదాహరణ | పెద్ద కార్యక్రమంలో విద్యార్థి ఏం చేశారో అడిగారు. | లెక్క కల్పించకుండా చేసిన పని, మార్పు చెప్పారు. | ప్రశ్నించేవారు | పుస్తకాల సేకరణకు మీరేం చేశారు? | రఫీ | పుస్తకాలు తిరిగిచ్చే పెట్టెలకు పేర్లు పెట్టాను. ఇద్దరు సందర్శకులతో అవి అర్థమవుతున్నాయో చూశాను. | ప్రశ్నించేవారు | ఆ తనిఖీ తర్వాత ఏం మారింది? | రఫీ | ఒకరు తప్పు పెట్టెకు వెళ్లారు. దాని పేరును ప్రవేశం వైపు తిప్పాను.

An honest limit | The organiser needs help with five labels. The helper can do fewer. | A workable promise is more useful than an uncertain yes. | Veer | Could you finish five labels before lunch? | Mira | I can finish two before I leave. Which ones should I do? | Veer | Please do the numbered boxes. I will ask someone to do the others. | Mira | I will leave the two on this table by noon.
నిజమైన హద్దు | నిర్వాహకుడికి ఐదు పేర్లకు సాయం కావాలి. సహాయకురాలికి అంత కుదరదు. | కుదిరే మాట అనిశ్చితమైన సరే కంటే ఉపయోగపడుతుంది. | వీర్ | భోజనానికి ముందు ఐదు పేర్లు పూర్తి చేయగలవా? | మీరా | వెళ్లేముందు రెండు చేయగలను. ఏవి చేయాలి? | వీర్ | సంఖ్యలు ఉన్న పెట్టెలవి చేయి. మిగతావి ఇంకొకరిని అడుగుతాను. | మీరా | మధ్యాహ్నానికి రెండూ ఈ బల్లపై ఉంచుతాను.

Checking the effect | One customer could not find the collection counter despite the new sign. | The follow-up seeks the point of confusion rather than blame. | Meena | Which part of the route was hard to follow? | Dev | I saw the arrow, but it pointed between two doors. | Meena | I will add the room number. Would you check the new sign once? | Dev | Yes. With the number I can see which door to use.
ప్రభావం చూడడం | కొత్త పలక ఉన్నా ఒకరికి తీసుకునే బల్ల దొరకలేదు. | తర్వాతి ప్రశ్న నింద బదులు గందరగోళం ఎక్కడో తెలుసుకుంటుంది. | మీనా | దారిలో ఏ భాగం అర్థం కాలేదు? | దేవ్ | బాణం చూశాను. అది రెండు తలుపుల మధ్యకు చూపుతోంది. | మీనా | గది సంఖ్య జోడిస్తాను. కొత్త పలక ఒకసారి చూస్తారా? | దేవ్ | సరే. సంఖ్యతో ఏ తలుపో తెలుస్తుంది.
`),
  stories: stories(`
The table at the wrong door | Check the intended result with somebody who starts from a different place. | What could you ask someone to do to test a sign or request? | A student group set out a collection table for winter clothes. Lata wrote a tidy sign with all the background about the collection. She used the last line for directions. A parent read the sign at the gate and went to the room where clothes were being sorted rather than to the place accepting donations. Lata almost printed a larger copy. Instead she asked the parent what action the sign seemed to request. | She learned that the first lines made the sorting room sound like the destination. She tested a shorter sign at the entrance: “Bring donations to the table inside the main door.” Two new readers understood that line. One still asked what to do with a wet bag, so Lata added a line asking people to show it to the helper before opening it. The rest of the information went on an inside sheet for anyone who wanted to know more. | By noon visitors brought bags to the right table. One delivery still went around the building because the driver used a side entrance. Lata added a notice there and told the person collecting deliveries about it. She judged the new message by where people actually arrived, not by how tidy the notice looked. The change worked because the first line asked for a specific action in a place a new visitor could recognise.
తప్పు తలుపు దగ్గర బల్ల | వేరే చోటు నుంచి మొదలుపెట్టేవారితో కావాల్సిన ఫలితం తనిఖీ చేయండి. | పలక లేదా అభ్యర్థన పనికొస్తుందో చూడడానికి ఒకరిని ఏం చేయమంటారు? | చలికాలపు బట్టలు సేకరించేందుకు విద్యార్థులు బల్ల పెట్టారు. సేకరణ నేపథ్యమంతా లత చక్కగా పలకపై రాసింది. చివరి వాక్యంలో దారి ఉంది. గేటు దగ్గర పలక చదివిన ఒకరు బట్టలు ఇచ్చే బల్లకు కాకుండా వేరు చేసే గదికి వెళ్లారు. లత పెద్ద ప్రతి ముద్రించబోయింది. దాని బదులు ఆ పలక ఏ పని చేయమన్నట్టు అనిపించిందో వారిని అడిగింది. | తొలి వాక్యాలతో వేరు చేసే గదే గమ్యంగా అనిపించిందని తెలిసింది. ప్రవేశం వద్ద చిన్న పలక పరీక్షించింది. “ప్రధాన తలుపు లోపల బల్లకు బట్టలు తెండి.” కొత్తగా చదివిన ఇద్దరికీ అర్థమైంది. తడి సంచి ఏం చేయాలని ఒకరు అడిగారు. తెరిచేముందు సహాయకుడికి చూపాలని లత జోడించింది. మిగిలిన సమాచారం ఆసక్తి ఉన్నవారికి లోపల ఒక కాగితంలో ఉంచింది. | మధ్యాహ్నానికి సంచులు సరైన బల్లకు వచ్చాయి. పక్క ప్రవేశం వాడిన ఒకరు మాత్రం భవనం చుట్టూ వెళ్లారు. అక్కడ ఇంకో ప్రకటన పెట్టి సరుకు తీసుకునేవారికి తెలిపింది. పలక చక్కగా ఉందా అనేదానికంటే మనుషులు ఎక్కడికి వచ్చారో బట్టి కొత్త సందేశం చూసింది. కొత్తవారు గుర్తించగల చోటుకు నిర్దిష్ట పని చెప్పడం వల్ల మార్పు ఉపయోగపడింది.

The promise in the doorway | A fair chance to say what is possible leads to a more reliable agreement. | When have you heard “yes” without knowing what someone could really do? | Neel asked Tara to organise the decorations for a friend's birthday. He expected her to collect paper, arrange the tables and clean up afterward. Tara heard the request just before leaving for a bus and agreed to help. At home she realised she could only bring the paper. She wanted to explain but worried that changing her answer would disappoint Neel. | The next morning Neel asked what she already had ready. Tara explained what she thought the task meant. Rather than defend the first request, Neel listed the three jobs and asked which she could genuinely fit. She offered to bring paper and show one person how to use it. Another friend took the tables and Neel agreed to stay for cleanup. They wrote down the times so that no part depended on memory alone. | One of the tables arrived late. Tara had enough time to show the friend the paper design, but not to wait for the delivery. She told Neel before leaving and placed the paper away from the walkway. At the end Neel could see that the clearer conversation had left them with real jobs people could do. It had also made it easier for Tara to tell him promptly when someone needed to adjust.
తలుపు దగ్గర ఇచ్చిన మాట | నిజంగా చేయగలది చెప్పే అవకాశం ఉంటే నిలిచే ఏర్పాటు కుదురుతుంది. | ఎవరైనా “సరే” అన్నాక నిజంగా ఏది చేయగలరో తెలియని సందర్భం మీకు ఉందా? | స్నేహితుడి పుట్టినరోజుకు అలంకరణలు చూసుకోమని తారను నీల్ అడిగాడు. కాగితం తెచ్చి, బల్లలు సర్ది, తర్వాత శుభ్రం చేస్తుందని అనుకున్నాడు. బస్సుకు వెళ్తూ తొందరలో తార సాయం చేస్తానంది. ఇంట్లో తనకు కాగితం తేవడమే కుదురుతుందని తెలిసింది. జవాబు మారిస్తే నీల్‌కు నిరాశగా ఉంటుందేమో అనుకుంది. | ఉదయాన ఏది సిద్ధమైందని నీల్ అడిగాడు. పనిని ఎలా అర్థం చేసుకుందో తార చెప్పింది. మొదటి మాటనే సమర్థించుకోకుండా నీల్ మూడు పనులు రాసి ఏది నిజంగా కుదురుతుందో అడిగాడు. కాగితం తెచ్చి వాడే పద్ధతి ఒకరికి చూపుతానంది. ఇంకో స్నేహితుడు బల్లలు తీసుకున్నాడు. నీల్ శుభ్రం చేయడానికి ఉంటానన్నాడు. జ్ఞాపకంపైనే ఆధారపడకుండా సమయాలు రాసుకున్నారు. | ఒక బల్ల ఆలస్యమైంది. తారకు కాగితపు నమూనా చూపే సమయం ఉంది. బల్ల వచ్చేవరకు ఆగలేకపోయింది. వెళ్లేముందు నీల్‌కు చెప్పి కాగితం నడిచే దారికి అడ్డురాకుండా ఉంచింది. చివర్లో స్పష్టమైన మాట వల్ల నిజంగా చేయగల పనులు అందరికీ దొరికాయని నీల్ చూశాడు. మార్పు కావాల్సినప్పుడు తార సమయానికి చెప్పడమూ సులభమైంది.
`),
  diagram: {
    intro: passage(`Give the exchange a purpose, listen for constraints and judge what happened. | సంభాషణకు ఉద్దేశం పెట్టండి. ఇబ్బందులు వినండి. జరిగిన ఫలితం చూడండి.`),
    nodes: passages(`Purpose | ఉద్దేశం
Main point | ముఖ్యమైన మాట
Response | స్పందన
Outcome | ఫలితం`),
    descriptions: passages(`
State what the other person should be able to understand, decide or do. | అవతలివారు ఏది అర్థం చేసుకోవాలి, తేల్చుకోవాలి లేదా చేయగలగాలో చెప్పండి.
Put action and necessary details where the listener can find and remember them. | పని, అవసరమైన వివరాలను వినేవారు గుర్తించి గుర్తుంచుకోగల చోట చెప్పండి.
Invite a question and listen for a practical limit. Change the plan if the limit affects it. | ప్రశ్నకు చోటివ్వండి. నిజమైన హద్దు వినండి. దాంతో పని మారితే ఏర్పాటు మార్చండి.
Check an action, decision or next step. Improve the part that kept it from working. | చర్య, నిర్ణయం లేదా తర్వాతి అడుగు చూడండి. ఏది అడ్డుపడిందో ఆ భాగం మెరుగుపరచండి.
`),
  },
  misconceptions: pairs(`
Long explanations are always clear. | Give the purpose first and add details the audience needs. Put extra context where they can find it.
పెద్ద వివరణ ఎప్పుడూ స్పష్టమే. | ముందు ఉద్దేశం చెప్పి అవసరమైన వివరాలు జోడించండి. అదనపు సమాచారం దొరికే చోట ఉంచండి.

An effective exchange ends in agreement. | An honest refusal can reveal that the plan needs adjustment.
మంచి సంభాషణ ఒప్పందంతోనే ముగుస్తుంది. | నిజమైన కుదరదు అనే మాటతో ఏర్పాటులో మార్పు అవసరమని తెలుస్తుంది.

A poor outcome always means poor wording. | Check whether the words were clear and whether the plan was possible in those conditions.
ఫలితం బాగోలేదంటే మాటే తప్పు. | మాట స్పష్టంగా ఉందా, ఆ పరిస్థితిలో ఏర్పాటు కుదిరేదా విడిగా చూడండి.
`),
  strategies: passages(`
Name one purpose before you begin and one detail the person needs for it. | మొదలుపెట్టేముందు ఒక ఉద్దేశం, దానికి కావాల్సిన ఒక వివరాన్ని గుర్తించండి.
Use a request that permits a practical answer, including a different time or a smaller commitment. | మరో సమయం లేదా చిన్న బాధ్యత చెప్పగలిగేలా అభ్యర్థన చేయండి.
Review what they could do, then improve the smallest part that needs a change. | వారు ఏం చేయగలిగారో చూసి మారాల్సిన చిన్న భాగాన్ని మెరుగుపరచండి.
`),
  exercises: exercises(`
Write the outcome | Give a conversation a purpose you can check. | Choose a planned request. | Describe what the other person should be able to do afterward. | A visitor can find the book return box. | Is it a clear purpose or a wish for agreement?
ఫలితం రాయండి | తనిఖీ చేయగల ఉద్దేశం పెట్టండి. | చేయబోయే అభ్యర్థన ఎంచుకోండి. | తర్వాత ఎదుటివారు ఏ పని చేయగలగాలో రాయండి. | సందర్శకుడు తిరిగి ఇచ్చే పెట్టె కనుగొనగలడు. | ఇది స్పష్టమైన ఉద్దేశమా, ఒప్పుకోవాలన్న కోరికా?

Find the first line | Bring the action to the top. | Take a notice you have drafted. | Move the new place, time or action to the first line. | Meet at the front desk at four. | Which background can come afterward?
మొదటి వాక్యం | పనిని ముందుకు తెండి. | మీరు రాసిన ప్రకటన తీసుకోండి. | కొత్త చోటు, సమయం లేదా పనిని మొదటి వాక్యానికి మార్చండి. | నాలుగింటికి ముందు బల్ల దగ్గర కలవండి. | ఏ నేపథ్యం తర్వాత చెప్పవచ్చు?

Show a finished sample | Make the standard visible. | Choose an instruction with two possible results. | Show an example of the intended result and one exception. | Label two boxes and put damaged books separately. | What might a newcomer still ask?
పూర్తైన నమూనా | పని ప్రమాణాన్ని చూపండి. | రెండు ఫలితాలు రావచ్చే సూచన ఎంచుకోండి. | కావాల్సిన నమూనా, ఒక ప్రత్యేక పరిస్థితి చూపండి. | రెండు పెట్టెలకు పేర్లు పెట్టి పాడైన పుస్తకాలు వేరుగా పెట్టండి. | కొత్తవారు ఇంకా ఏం అడగవచ్చు?

Leave room for no | Keep requests answerable. | Choose something a friend might decline. | Ask for a specific part and leave time to answer. | Can you bring one box by noon? Tell me by ten if it will be difficult. | Would they feel able to give a different answer?
కుదరదనే వీలు | జవాబు చెప్పగల అభ్యర్థన చేయండి. | స్నేహితుడు వద్దనగల పని ఎంచుకోండి. | నిర్దిష్ట భాగం అడిగి జవాబుకు సమయం ఇవ్వండి. | మధ్యాహ్నానికి ఒక పెట్టె తెస్తావా? కష్టమైతే పదిలోపు చెప్పు. | వేరే జవాబు చెప్పగలరా?

Ask one outcome question | Check if the exchange worked. | Recall an instruction you gave. | Ask the person what they could do from it. | Could you tell which items were already counted? | Which piece of feedback was observable?
ఫలితంపై ఒక ప్రశ్న | సంభాషణ పనికొచ్చిందో చూడండి. | ఇచ్చిన సూచన గుర్తుచేసుకోండి. | దానితో ఏం చేయగలిగారో అడగండి. | ఏవి అప్పటికే లెక్కించారో తెలిసిందా? | ఏ జవాబు కనిపించే ఆధారం ఇచ్చింది?

Choose a private reply | Make a sensitive exchange easier. | Pick a plan that may have a personal constraint. | Offer another time or private reply. | Tell me later which rehearsals you can attend. | What details were needed by the group?
విడిగా జవాబు | వ్యక్తిగత విషయాన్ని చెప్పడం సులభం చేయండి. | వ్యక్తిగత ఇబ్బంది ఉండగల ఏర్పాటు ఎంచుకోండి. | మరో సమయం లేదా విడిగా జవాబు చెప్పే వీలు ఇవ్వండి. | ఏ సాధనలకు రాగలవో తర్వాత నాకు చెప్పు. | బృందానికి ఏ వివరాలు కావాలి?

Limit the details | Keep attention on one decision. | Pick a list of choices. | Retain only the information needed today. | Compare two materials by cost and time. | Which remaining details can wait?
వివరాలకు హద్దు | ఒక నిర్ణయంపైనే శ్రద్ధ ఉంచండి. | ఎంపికల జాబితా తీసుకోండి. | ఈ రోజు కావాల్సిన సమాచారం మాత్రమే ఉంచండి. | రెండు పదార్థాల ఖర్చు, సమయం పోల్చండి. | మిగిలిన ఏ వివరాలు ఆగవచ్చు?

State what is unknown | Avoid a confident guess. | Choose a question about an exact number. | Give the known facts and name how you will check the rest. | We filled two boxes; I will check the final count. | Did the answer remain useful?
తెలియనిది చెప్పండి | ధైర్యంగా ఊహించడం మానండి. | ఖచ్చిత సంఖ్య గురించి ఒక ప్రశ్న తీసుకోండి. | తెలిసిన నిజాలు చెప్పి మిగిలినవి ఎలా చూస్తారో చెప్పండి. | రెండు పెట్టెలు నింపాం. చివరి లెక్క చూసి చెబుతాను. | జవాబు ఉపయోగపడిందా?

Plan a fallback | Adapt when the original plan is not possible. | Think of a place or time that might change. | Name who will choose a fallback and when. | If room five closes, confirm the courtyard before noon. | Who needs the confirmation?
మరో దారి సిద్ధం | అసలు ఏర్పాటు కుదరకపోతే మార్పు చేయండి. | మారగల చోటు లేదా సమయం గుర్తించండి. | మరో దారి ఎవరు ఎప్పుడు ఎంచుకుంటారో చెప్పండి. | ఐదో గది మూస్తే మధ్యాహ్నానికి ముందు ప్రాంగణం ఖరారు చేయండి. | నిర్ధారణ ఎవరికి కావాలి?

Review one effect | Change a particular part of an exchange. | Choose a conversation that partly worked. | Identify what was clear and make one small revision. | The date was understood; add the entrance name. | How will you test the revision?
ఒక ప్రభావం చూడండి | సంభాషణలో నిర్దిష్ట భాగం మార్చండి. | కొంత కుదిరిన మాట గుర్తు చేసుకోండి. | ఏది స్పష్టమో చూసి చిన్న సవరణ చేయండి. | తేదీ అర్థమైంది. ప్రవేశం పేరు చేర్చండి. | సవరణను ఎలా పరీక్షిస్తారు?
`),
  dailySteps: passages(`
Before speaking, name the purpose and the main point. | మాట్లాడేముందు ఉద్దేశం, ముఖ్యమైన మాట గుర్తించండి.
During the exchange, invite a realistic answer and listen for constraints. | మాట్లాడేటప్పుడు నిజమైన జవాబుకు చోటిచ్చి ఇబ్బందులు వినండి.
Afterward, check what someone understood or could do and adjust one part. | తర్వాత వారికి ఏది అర్థమైంది, ఏది చేయగలిగారో చూసి ఒక భాగం మార్చండి.
`),
  reflection: passages(`
What did this exchange need to make possible? | ఈ సంభాషణతో ఏది సాధ్యమవ్వాలి?
Did I name the action before adding background? | నేపథ్యం చెప్పేముందు పని చెప్పానా?
What was difficult for the other person to say? | ఎదుటివారికి ఏది చెప్పడం కష్టమైంది?
Did the result show a wording problem or a planning problem? | ఫలితంతో మాటలో లోటు తెలిసిందా, ఏర్పాటులో లోటా?
Which one thing will I change next time? | మరోసారి ఏ ఒక్క విషయం మార్చుతాను?
`),
  challenge: passage(`Try a short request today with a specific action and a time. After the reply, ask yourself what the other person could realistically do. | ఈ రోజు నిర్దిష్ట పని, సమయంతో ఒక చిన్న అభ్యర్థన చేయండి. జవాబు తర్వాత అవతలివారు నిజంగా ఏది చేయగలరో ఆలోచించండి.`),
  scenario: scenario(`The group needs labels for five boxes by lunch. The helper can do only two because another task is due. What would you say? | భోజనానికి ముందు ఐదు పెట్టెలకు పేర్లు కావాలి. ఇంకో పని ఉంది కాబట్టి సహాయకుడికి రెండే కుదురుతాయి. ఏం చెబుతారు?`, `
Agree on the two most urgent boxes and arrange a different person for the rest. | Protects the deadline while using the help available. | Someone still needs to take the final three. | Confirm who will do them before you leave. | The helper can keep a specific promise.
ముందు కావాల్సిన రెండు చెప్పి మిగతావాటికి ఇంకొకరిని చూడండి. | దొరికిన సాయం వాడుకుని గడువును కాపాడుతుంది. | చివరి మూడు చేయడానికి ఇంకా ఒకరు కావాలి. | వెళ్లేముందు ఎవరు చేస్తారో తేల్చండి. | సహాయకుడు నిర్దిష్ట మాట నిలబెట్టుకోగలడు.

Ask for all five again in a firmer tone. | Shows that the job matters. | The other deadline does not disappear. | Ask which part can realistically be done. | The helper may agree under pressure and miss both deadlines.
మరింత గట్టిగా ఐదూ చేయమని అడగండి. | పని ముఖ్యమని తెలుస్తుంది. | ఇంకో పని గడువు అలాగే ఉంటుంది. | నిజంగా ఏ భాగం చేయగలరో అడగండి. | ఒత్తిడితో ఒప్పుకుని రెండు గడువులూ తప్పవచ్చు.

Say you will handle every box yourself. | Gives the group one clear owner. | Your existing duties may make it unrealistic. | Keep the offer of two and check your own time. | The helper may still want to contribute a part.
ఐదింటినీ మీరే చేస్తానని చెప్పండి. | బృందానికి బాధ్యత తీసుకునే ఒకరు స్పష్టంగా ఉంటారు. | మీ పనుల వల్ల కుదరకపోవచ్చు. | రెండు పెట్టెల సహాయం ఉంచుకుని మీ సమయం చూడండి. | సహాయకుడికి ఇంకా కొంత పని చేయాలనే ఉద్దేశం ఉండవచ్చు.
`),
  voice: [[passage(`Make a workable request | కుదిరే అభ్యర్థన చేయండి`), passage(`Ask for a particular action and time. Then respond to a partner who can offer only half. | నిర్దిష్ట పని, సమయం అడగండి. సగమే చేయగలనన్న వ్యక్తికి జవాబు చెప్పి చూడండి.`)]],
  quiz: quiz(`
A helper sorted books by size instead of status. Which instruction repairs the work? | Show the two groups and one example from each. | Tell them to work harder. | Ask them to make the piles neater. | A visible standard addresses the misunderstanding.
పుస్తకాలను స్థితి ప్రకారం కాకుండా పరిమాణంతో సర్దారు. ఏ సూచనతో పని సరిచేయవచ్చు? | రెండు రకాలు, ఒక్కోదానికి ఉదాహరణ చూపడం. | మరింత కష్టపడమని చెప్పడం. | ఇంకా చక్కగా పేర్చమని అడగడం. | కనిపించే ప్రమాణంతో అపార్థం సరిచేయవచ్చు.

A notice moves the meeting room. Which first line is most useful? | Meet at room five at four today. | We have been discussing space for weeks. | Please read the entire new notice carefully. | The immediate action should be easy to find.
ప్రకటనలో గది మారింది. ఏ తొలి వాక్యం పనికొస్తుంది? | ఈ రోజు నాలుగింటికి ఐదో గదిలో కలవండి. | స్థలం గురించి వారాలుగా చర్చిస్తున్నాం. | కొత్త ప్రకటన మొత్తం జాగ్రత్తగా చదవండి. | వెంటనే చేయాల్సినది సులభంగా కనిపించాలి.

A friend seems upset and says today was tiring. What should you check before advising? | Ask what sort of help they want. | Assume a detailed schedule would help. | Change the subject immediately. | The friend's need determines whether advice fits.
స్నేహితుడు బాధగా ఉండి రోజు అలసటగా ఉందన్నాడు. సూచనకు ముందు ఏది అడగాలి? | ఎలాంటి తోడు కావాలో అడగాలి. | వివరమైన సమయ పట్టిక పనికొస్తుందని అనుకోవాలి. | వెంటనే విషయం మార్చాలి. | స్నేహితుడి అవసరాన్ని బట్టి సూచన సరిపోతుందో తెలుస్తుంది.

A helper can do two of five tasks. Which reply moves the work forward? | Select the priority two and assign the remaining three. | Call the answer unhelpful. | Repeat the original request. | A practical reply lets you plan around real capacity.
ఐదు పనుల్లో రెండే చేయగలనన్నారు. ఏ జవాబుతో పని ముందుకు వెళ్తుంది? | ముందు చేయాల్సిన రెండు ఎంచుకుని మిగతా మూడు పంచడం. | జవాబు ఉపయోగం లేదనడం. | మొదటి అభ్యర్థన మళ్లీ చెప్పడం. | నిజమైన సామర్థ్యం బట్టి ఏర్పాటు చేయవచ్చు.

In an interview you forget the exact count. What should you do? | Describe the work and say how you would check the count. | Guess the largest likely number. | Say you had no role. | An accurate boundary protects the usefulness of the answer.
ఎంపికలో ఖచ్చిత లెక్క మర్చిపోయారు. ఏం చేయాలి? | పని వివరించి లెక్క ఎలా చూస్తారో చెప్పాలి. | ఉండగల పెద్ద సంఖ్య ఊహించాలి. | తనకు ఏ పాత్రా లేదనాలి. | ఏది తెలుసో నిజంగా చెప్పడం వల్ల జవాబు ఉపయోగపడుతుంది.

A visitor understood the new room but found it locked. What could be wrong? | The plan may be impractical even though the words were clear. | The visitor must have misunderstood every word. | The sign needed brighter letters. | Check the condition that blocked action.
కొత్త గది అర్థమైనా సందర్శకుడు తాళం చూసాడు. ఏ సమస్య ఉండవచ్చు? | మాట స్పష్టమైనా ఏర్పాటు కుదరకపోవచ్చు. | వారికి ఏ మాటా అర్థమై ఉండదు. | పలక అక్షరాలు మెరుస్తుండాలి. | పనిని ఆపిన పరిస్థితి చూడండి.

Students need to choose one material today. What should the speaker include? | The two relevant materials, their cost and time. | Every design considered since the start. | A personal ranking of all teammates. | Relevant detail helps the current decision.
ఈ రోజు ఒక పదార్థం ఎంచుకోవాలి. మాట్లాడేవారు ఏం చెప్పాలి? | సంబంధమున్న రెండు పదార్థాల ఖర్చు, సమయం. | మొదటి నుంచి చూసిన అన్ని నమూనాలు. | తోటి వాళ్లందరిపై వ్యక్తిగత తీర్పు. | అవసరమైన వివరాలు ప్రస్తుత నిర్ణయానికి తోడ్పడతాయి.

Someone cannot explain a family constraint in public. What is a better planning question? | Which times can you attend? You can tell me privately. | Why is your family stopping you? | Can you promise now regardless? | The group needs availability, not private details.
ఇంటి ఇబ్బంది అందరి ముందు చెప్పలేరు. ఏర్పాటుకు ఏ ప్రశ్న మంచిది? | ఏ సమయాలకు రాగలరు? విడిగా చెప్పవచ్చు. | మీ కుటుంబం ఎందుకు ఆపుతోంది? | ఏదైనా ఇప్పుడు మాటిస్తారా? | బృందానికి కుదిరే సమయం కావాలి. వ్యక్తిగత కారణం కాదు.

A handover includes one unverified part. What should you say? | Say what is checked and which item needs confirmation. | Say everything is nearly ready. | Leave before anyone asks. | The next worker can use known information safely.
అప్పగింపులో ఒక భాగం చూడలేదు. ఏం చెప్పాలి? | ఏది చూశారు, ఏది ఇంకా నిర్ధారించాలో చెప్పాలి. | అన్నీ దాదాపు సిద్ధమనాలి. | ఎవరూ అడగకముందే వెళ్లాలి. | తర్వాతివారు తెలిసిన సమాచారాన్ని భద్రంగా వాడగలరు.

One of two visitors still chooses the wrong door after a revision. What next? | Ask exactly where the directions stopped being clear. | Declare the new version perfect. | Start rewriting every unrelated section. | The point of difficulty guides a small useful change.
సవరణ తర్వాత కూడా ఇద్దరిలో ఒకరు తప్పు తలుపు ఎంచుకున్నారు. తర్వాత ఏం చేయాలి? | దారిలో ఏ చోట స్పష్టత పోయిందో అడగాలి. | కొత్త రూపం పరిపూర్ణమని చెప్పాలి. | సంబంధంలేని భాగాలన్నీ మళ్లీ రాయాలి. | ఇబ్బంది వచ్చిన చోటుతో చిన్న ఉపయోగకర మార్పు తెలుస్తుంది.
`, [2, 0, 1, 2, 1, 0, 2, 0, 1, 2]),
  affirmations: passages(`
I can make one request clear. | ఒక అభ్యర్థనను స్పష్టంగా చెప్పగలను.
I can listen when the other person names a limit. | ఎదుటివారు హద్దు చెప్పినప్పుడు వినగలను.
I can explain what is known without guessing the rest. | తెలియనిది ఊహించకుండా తెలిసింది వివరించగలను.
I can check what my words made possible. | నా మాటతో ఏది సాధ్యమైందో చూడగలను.
I can make one useful change after a misunderstanding. | అపార్థం తర్వాత ఒక ఉపయోగకర మార్పు చేయగలను.
`),
  summary: passages(`
Effective communication begins with a purpose people can recognise. Bring the main point forward, supply the details needed for action and give the other person room to ask a question or name a limit. Their response may show that the instruction needs revision or the plan itself needs adjustment. | ప్రభావవంతమైన సంభాషణ మనుషులు గుర్తించగల ఉద్దేశంతో మొదలవుతుంది. ముఖ్యమైన మాట ముందే చెప్పండి. పనికి కావాల్సిన వివరాలు ఇవ్వండి. అవతలివారికి ప్రశ్న అడగడానికి లేదా హద్దు చెప్పడానికి చోటివ్వండి. వారి స్పందనతో సూచన మారాలా, ఏర్పాటు మారాలా తెలుస్తుంది.
Check success by what someone could understand, decide or do. When the result is partial, preserve the part that worked and improve the point where the exchange broke down. Over time, accurate requests, honest answers and practical repairs are more valuable than trying to make every conversation sound flawless. | ఏం అర్థం చేసుకున్నారు, ఏం నిర్ణయించారు, ఏది చేయగలిగారో చూసి ఫలితం తెలుసుకోండి. కొంత మాత్రమే కుదిరితే ఉపయోగపడిన భాగం ఉంచి ఇబ్బంది వచ్చిన చోట మెరుగుపరచండి. ప్రతి మాట పరిపూర్ణంగా వినిపించాలనే ప్రయత్నం కంటే కచ్చితమైన అభ్యర్థనలు, నిజమైన జవాబులు, ఆచరణ పరిష్కారాలు కాలంతో ఎక్కువ ఉపయోగపడతాయి.
`),
  takeaways: passages(`
Choose a visible purpose for the exchange. | సంభాషణకు కనిపించే ఉద్దేశం ఎంచుకోండి.
Invite an answer the other person can give honestly. | నిజాయతీగా చెప్పగల జవాబుకు వీలివ్వండి.
Check what worked before deciding what to change. | ఏది మార్చాలో నిర్ణయించేముందు ఏది పనిచేసిందో చూడండి.
`),
};

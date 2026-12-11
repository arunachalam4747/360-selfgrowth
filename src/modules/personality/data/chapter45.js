import { blocks, exercises, lines, pairedRows, paragraphs, questions, situations, stories } from './lessonText.js';

export default {
  minutes: 14,
  introduction: paragraphs(`
A school group prepared five slides separately. Everyone finished, but the final slide referred to a chart that nobody had included. They mapped which part depended on which and held a five-minute review with the full file open. The work became coherent when the members checked how their parts connected.|పాఠశాల బృందం అయిదు ప్రదర్శన పత్రాలను విడిగా సిద్ధం చేసింది. అందరి పని పూర్తయింది. చివరి పత్రంలో ఎవరూ పెట్టని పటం గురించి ఉంది. ఏ భాగం దేనిపై ఆధారపడుతుందో రాసి, పూర్తి పత్రాన్ని తెరిచి అయిదు నిమిషాలు చూశారు. ఎవరి పని ఎక్కడ కలుస్తుందో చూసినప్పుడు మొత్తం పని అర్థవంతంగా మారింది.
`),
  objectives: lines(`
Set a shared outcome and make roles visible.|ఉమ్మడి ఫలితం నిర్ణయించి ఎవరి పని ఏమిటో చూపడం.
Coordinate dependencies and disagreements before the deadline.|గడువుకు ముందు ఒకదానిపై ఆధారపడ్డ పనులను, భేదాభిప్రాయాలను చూసుకోవడం.
Share credit and review the process after delivery.|పని అందించిన తర్వాత గుర్తింపు పంచి పద్ధతిని సమీక్షించడం.
`),
  definition: lines(`
Teamwork is taking responsibility for your part of a shared goal. Collaboration adds the work of exchanging information, adjusting together, and checking that separate parts fit.|ఉమ్మడి లక్ష్యంలో మీ భాగానికి బాధ్యత తీసుకోవడం బృంద పని. సమాచారం పంచుకోవడం, కలిసి మార్పు చేసుకోవడం, విడి భాగాలు కలుస్తున్నాయో చూడడం సహకారం.
`)[0],
  explanation: paragraphs(`
Begin by agreeing on a result someone outside the group could recognize. “A five-slide presentation that explains the water survey to our class” is clearer than “Make it look good.” Name who gathers information, who combines it, and when the parts need to meet. Ask each person what help or time they need.|బృందం బయటవారికీ అర్థమయ్యే ఫలితం ముందే నిర్ణయించండి. “నీటి సర్వేను తరగతికి వివరించే అయిదు పత్రాలు” అనడం “బాగా కనిపించాలి” కంటే స్పష్టం. సమాచారం ఎవరు తెస్తారు, ఎవరు కలుపుతారు, ఎప్పటికి భాగాలు కలవాలో చెప్పండి. ఒక్కొక్కరికి ఏ సాయం లేదా సమయం అవసరమో అడగండి.
When people disagree, compare ideas against the shared result. “Which chart makes the numbers easier to read from the last row?” can move the discussion away from whose design is more impressive. Accountability includes reporting early when a dependency will be late, so the others can adjust before the deadline.|ఒప్పుకోనప్పుడు ఆలోచనలను ఉమ్మడి ఫలితంతో పోల్చండి. “చివరి వరుస నుంచి ఏ పటంలో సంఖ్యలు సులభంగా చదవగలం?” అని అడిగితే ఎవరి రూపకల్పన గొప్పదో అనే చర్చ నుంచి బయటపడవచ్చు. ఇంకొకరు ఆధారపడిన భాగం ఆలస్యమైతే ముందే చెప్పడం బాధ్యత. అప్పుడే ఇతరులు గడువుకు ముందు సర్దుకోగలరు.
At the end, check both the product and how it was made. Ask whether the same person did all of the invisible work, whether quieter contributions were used, and which check prevented an error. Name specific contributions when you report the result. Use the review to make the next project easier.|ముగింపులో ఫలితాన్నీ, అది ఎలా వచ్చిందో కూడా చూడండి. కనబడని పనంతా ఒకరే చేశారా, ఎక్కువ మాట్లాడనివారి సూచనలు చేరాయా, ఏ తనిఖీ పొరపాటు ఆపిందో అడగండి. ఫలితం చెప్పేటప్పుడు చేసిన నిర్దిష్ట పనులకు గుర్తింపు ఇవ్వండి. ఈ సమీక్షతో తర్వాతి పని సులభం చేసుకోండి.
`),
  psychology: paragraphs(`
Team roles make expectations visible. When roles depend on one another, information needs to move across those roles. It is easier for a team to adapt when members can report a problem early, ask for clarification, and take part in decisions that affect their work.|బృంద పాత్రల వల్ల అంచనాలు కనిపిస్తాయి. ఒక పాత్ర ఇంకొకదానిపై ఆధారపడితే వాటి మధ్య సమాచారం వెళ్లాలి. సమస్య ముందే చెప్పడానికి, స్పష్టత అడగడానికి, తమ పనిపై ప్రభావం చూపే నిర్ణయాల్లో పాల్గొనడానికి వీలుంటే బృందం సులభంగా సర్దుకోగలదు.
`),
  importance: paragraphs(`
Separate assignments help people focus. Shared checkpoints catch gaps and make it easier to ask for support before the group has to rush.|విడి పనులతో శ్రద్ధగా పని చేయవచ్చు. ఉమ్మడి తనిఖీల్లో తప్పిన భాగాలు కనిపిస్తాయి. మొత్తం బృందం తొందరపడకముందే సాయం అడగవచ్చు.
`),
  principles: lines(`
Name a common result and a clear owner for each part.|ఉమ్మడి ఫలితం, ఒక్కో భాగానికి బాధ్యుల్ని చెప్పండి.
Make dependencies and handoff times explicit.|ఏ పని దేనిపై ఆధారపడుతుంది, ఎప్పుడు అందాలి అనేది స్పష్టం చేయండి.
Review credit and workload as well as final quality.|చివరి నాణ్యతతో పాటు గుర్తింపు, పనిభారం చూడండి.
`),
  benefits: lines(`
An early review catches missing information before a presentation.|ముందరి సమీక్షతో ప్రదర్శనకు ముందే తప్పిన సమాచారం కనిపిస్తుంది.
Clear roles help volunteers know where to ask questions.|పాత్రలు స్పష్టమైతే సహాయకులు ఎవరిని అడగాలో తెలుసుకుంటారు.
Fair credit encourages quieter contributions to be visible.|న్యాయమైన గుర్తింపు వల్ల మౌనంగా చేసిన పనులూ కనిపిస్తాయి.
`),
  difficulties: lines(`
“We will all do it” can leave an important part unassigned.|“అందరం చేస్తాం” అంటే ముఖ్య పని ఎవరికీ అప్పగించకపోవచ్చు.
An order of tasks may be invisible until someone is late.|ఒకరు ఆలస్యమయ్యేదాకా పనుల క్రమం కనిపించకపోవచ్చు.
Finishing your part can feel like finishing the entire project.|మీ పని పూర్తవడం మొత్తం పని పూర్తయినట్టు అనిపించవచ్చు.
`),
  method: blocks(`
Agree on the result|ఫలితం ఒప్పుకోండి
Write what a successful shared outcome looks like.|ఉమ్మడి మంచి ఫలితం ఎలా ఉంటుందో రాయండి.

Assign and connect|పంచి కలపండి
Name each owner and what they need from others.|ఒక్కో బాధ్యుడిని, వారికి ఇతరుల నుంచి ఏది కావాలో చెప్పండి.

Hold a checkpoint|మధ్యలో చూసుకోండి
Compare the combined work and address any blocked part.|కలిపిన పని చూసి ఆగిన భాగాన్ని పరిష్కరించండి.

Deliver and review|అందించి సమీక్షించండి
Acknowledge each contribution and note one process change.|ఒక్కో తోడ్పాటును గుర్తించి ఒక పద్ధతి మార్పు రాయండి.
`),
  examples: situations(pairedRows(`
A survey presentation | The writer needs the survey totals. | The tally will be ready late. | Let the writer guess the numbers. | “You can draft the headings today. I’ll confirm totals tomorrow.” | Include an obvious field to fill. | The dependency remains visible. | Flag the missing figures. | Confirm receipt after sending. | Tell people what can start now. | Which work depends on the result?
సర్వే ప్రదర్శన | రాసే వ్యక్తికి సర్వే మొత్తం కావాలి. | లెక్క ఆలస్యంగా సిద్ధమవుతుంది. | సంఖ్యలు ఊహించనివ్వడం. | “ఈరోజు శీర్షికలు రాయి. రేపు లెక్క ఖాయం చేస్తాను.” | నింపాల్సిన భాగం గుర్తు పెట్టండి. | ఆధారపడిన పని కనిపిస్తుంది. | లేని సంఖ్యలు గుర్తించండి. | పంపాక అందిందో చూడండి. | ఇప్పుడు మొదలుపెట్టగలది చెప్పండి. | ఏ పని ఫలితంపై ఆధారపడుతుంది?

Kitchen clean-up | Family members finished a meal. | Everyone starts wiping the same counter. | Assume someone will handle the plates. | “I’ll wash the plates. Who can handle the counter and floor?” | Agree which work can wait. | Separate roles avoid duplication. | Name each part. | Check when all are done. | Roles make cooperation visible. | Who needs help?
వంటగది సర్దడం | కుటుంబం భోజనం ముగించింది. | అందరూ ఒకే బల్ల తుడుస్తున్నారు. | పాత్రలు ఎవరో చూస్తారని అనుకోవడం. | “పాత్రలు నేను కడుగుతాను. బల్ల, నేల ఎవరు చూస్తారు?” | ఆగగల పని ఏదో ఒప్పుకోండి. | విడి పాత్రల వల్ల ఒకే పని మళ్లీ చేయరు. | భాగాలు చెప్పండి. | అన్నీ అయ్యాయో చూడండి. | పాత్రలతో సహకారం కనిపిస్తుంది. | ఎవరికి సాయం కావాలి?

Conflicting poster ideas | Two people want different designs. | Both include accurate facts. | Choose whoever argues longest. | “Which one can people read from the corridor?” | Test two samples with a reader. | A shared criterion helps compare. | Name the audience. | Use the result to decide. | Compare against purpose. | What else would help readers?
ప్రదర్శన పత్రంపై రెండు ఆలోచనలు | ఇద్దరికి వేర్వేరు రూపాలు ఇష్టం. | రెండింట్లోనూ నిజమైన వివరాలున్నాయి. | ఎక్కువసేపు వాదించినవారి పత్రం తీసుకోవడం. | “నడవా నుంచి ఏది చదవగలరు?” | ఒక పాఠకుడితో రెండు నమూనాలు చూడండి. | ఒకే ప్రమాణంతో పోల్చవచ్చు. | చదివేవారు ఎవరో చెప్పండి. | ఫలితంతో నిర్ణయించండి. | ఉద్దేశంతో పోల్చండి. | పాఠకులకు ఇంకా ఏది తోడవుతుంది?

Volunteers change shifts | One team starts after another. | The older team knows what's missing. | Leave at closing with no explanation. | “The first two boxes are ready. Box three needs labels.” | Add the contact for supplies. | The next group starts with usable information. | Leave the written check. | Ask a receiver to confirm. | Handoffs connect teams. | What might they assume otherwise?
సహాయకుల పనివేళలు మారాయి | ఒక బృందం తర్వాత మరొకటి మొదలవుతుంది. | ఏది తక్కువో మొదటి బృందానికి తెలుసు. | ముగింపులో ఏమీ చెప్పకుండా వెళ్లడం. | “మొదటి రెండు పెట్టెలు సిద్ధం. మూడోదానికి చీటీలు కావాలి.” | సామగ్రి ఇచ్చేవారి వివరాలు రాయండి. | తర్వాతి బృందానికి పని సమాచారం దొరుకుతుంది. | రాత తనిఖీ ఉంచండి. | అందుకున్నవారిని నిర్ధారించమని అడగండి. | అప్పగింత బృందాలను కలుపుతుంది. | చెప్పకపోతే ఏం ఊహిస్తారు?

Invisible work | A team member checked every calculation. | Only the speaker is praised. | Accept sole credit. | “Nila checked the figures and found the duplicate.” | List the roles in the report. | Specific credit shows how the team worked. | Thank the checker. | Include their name with permission. | Accuracy includes credit. | What contribution was easy to miss?
కనబడని పని | ఒక సభ్యురాలు ప్రతి లెక్కా చూసింది. | వేదికపై మాట్లాడిన వ్యక్తికే ప్రశంస వచ్చింది. | గుర్తింపు మొత్తం తీసుకోవడం. | “నీలా లెక్కలు చూసి రెండుసార్లు వచ్చినది గుర్తించింది.” | నివేదికలో పాత్రలు రాయండి. | నిర్దిష్ట గుర్తింపుతో బృంద పని తెలుస్తుంది. | చూసినవారికి ధన్యవాదాలు చెప్పండి. | అనుమతితో పేరు ఇవ్వండి. | ఖచ్చితత్వంలో గుర్తింపూ ఉంది. | ఏ పని సులభంగా కనిపించదు?
`)),
  stories: stories(`
The bridge that fit together|కలిసిన వంతెన నమూనా
A midpoint check exposes gaps while the team still has time to fix them.|మధ్యలో చూసుకుంటే సరిచేయడానికి సమయం ఉండగానే లోటు కనిపిస్తుంది.
What changed after the team tested the two parts together?|రెండు భాగాలు కలిపి చూసిన తర్వాత ఏం మారింది?
At a training fair, Jaya’s group made a bridge model. Two students built the supports, one drew the deck, and Jaya prepared a short explanation. They chose their parts quickly but never agreed where the supports should meet the deck. On the day before the fair, the deck looked too narrow to sit on both pieces.|శిక్షణ సంతలో జయ బృందం వంతెన నమూనా చేసింది. ఇద్దరు ఆధారాలు తయారు చేశారు. ఒకరు పై పలక గీశారు. జయ చిన్న వివరణ సిద్ధం చేసింది. పనులు త్వరగా పంచుకున్నారు. ఆధారాలు పలకను ఎక్కడ తాకాలో ఒప్పుకోలేదు. సంతకు ముందు రోజు రెండు భాగాలపై పెట్టడానికి పలక సన్నగా కనిపించింది.
Jaya asked the group to put all the pieces on one table and measure before changing anything. One student held the supports while the drawer marked the places where they met. A teammate suggested adding two small cardboard tabs instead of replacing the deck. They checked the fit together and agreed who would attach the tabs.|ఏదైనా మార్చేముందు భాగాలన్నీ ఒక బల్లపై పెట్టి కొలవమని జయ అడిగింది. ఒకరు ఆధారాలు పట్టుకుంటే గీసిన వ్యక్తి అవి కలిసే చోట గుర్తు పెట్టారు. పలకను మార్చే బదులు రెండు చిన్న అట్ట ముక్కలు జోడిద్దామని తోటి సభ్యుడు సూచించారు. కలిసి అమరిక చూసి ముక్కలను ఎవరు అంటిస్తారో నిర్ణయించారు.
The next morning Jaya explained the problem as part of the display. She thanked the student who noticed the mismatch and the one who suggested the tabs. Visitors asked how the group had tested the fit. The students could point to their shared measurements and explain exactly which part each person had handled.|మరుసటి ఉదయం ప్రదర్శనలో భాగంగా జయ సమస్యను వివరించింది. తేడా చూసిన విద్యార్థికీ, అట్ట ముక్కల సూచన ఇచ్చిన వారికీ ధన్యవాదాలు చెప్పింది. అమరికను ఎలా తనిఖీ చేశారో సందర్శకులు అడిగారు. ఉమ్మడి కొలతలు చూపి ఒక్కొక్కరు ఏ భాగం చేశారో వివరించగలిగారు.
For their next model, they scheduled a meeting halfway through. The group had learned that skilled individual work needed agreements about where the pieces connect.|తర్వాతి నమూనాకు పని మధ్యలో ఒక సమావేశం పెట్టారు. వ్యక్తిగతంగా నైపుణ్యంతో చేసిన పని కలవాల్సిన చోట ఒప్పందాలు అవసరమని బృందం నేర్చుకుంది.
`),
  mistakes: blocks(`
Split the work without checking connections|భాగాలు ఎక్కడ కలుస్తాయో చూడకుండా పని పంచడం
Write which people will need each output and when.|ఏ ఫలితం ఎవరికి ఎప్పుడు కావాలో రాయండి.

Treat public speaking as the whole contribution|బహిరంగంగా మాట్లాడడమే పూర్తి తోడ్పాటు అనుకోవడం
Recognize planning, checking, and cleanup.|ఏర్పాటు, తనిఖీ, సర్దే పనులకు గుర్తింపు ఇవ్వండి.

Decide before quieter members can contribute|తక్కువ మాట్లాడేవారికి అవకాశం రాకముందే నిర్ణయం తీసుకోవడం
Offer a minute for written input before agreeing.|ఒప్పుకునే ముందు రాత సూచనకు ఒక నిమిషం ఇవ్వండి.
`),
  exercises: exercises(pairedRows(`
A role card | Assign a clear owner. | Use a group assignment. | Name the output and receiver. | Agree on a time. | The editor gets the chart by Thursday. | Who confirms it?
పాత్ర చీటీ | స్పష్టమైన బాధ్యుణ్ని నిర్ణయించండి. | బృంద పనిని తీసుకోండి. | ఫలితం, అందుకునేవారి పేరు చెప్పండి. | సమయం ఒప్పుకోండి. | గురువారానికి సవరణ చేసేవారికి పటం ఇవ్వడం. | ఎవరు ఖాయం చేస్తారు?

Dependency arrows | Trace what must come first. | List three tasks. | Draw arrows between them. | Mark one step that can run separately. | Data comes before explanation. | Which delay affects everyone?
ఆధార బాణాలు | ఏది ముందో చూడండి. | మూడు పనులు రాయండి. | వాటి మధ్య బాణాలు గీయండి. | విడిగా చేయగల పనికి గుర్తు పెట్టండి. | వివరణకు ముందు సమాచారం. | ఏ ఆలస్యం అందరినీ ప్రభావితం చేస్తుంది?

A midpoint check | Inspect the combined work. | Pick a halfway time. | Put two pieces together. | Record the first gap you see. | Open the complete presentation once. | What did the check reveal?
పని మధ్యలో తనిఖీ | కలిసిన పని చూడండి. | మధ్యలో ఒక సమయం ఎంచుకోండి. | రెండు భాగాలు కలపండి. | మొదటి లోటు రాయండి. | పూర్తి ప్రదర్శన పత్రాలు ఒకసారి తెరవండి. | తనిఖీలో ఏం తెలిసింది?

One fair criterion | Compare two proposals. | Choose a disagreement from a group project. | Agree on one requirement. | Test both ideas against it. | Check readability from the back. | Did the evidence settle the choice?
ఒక న్యాయ ప్రమాణం | రెండు సూచనలు పోల్చండి. | బృంద పనిలో ఒక భేదం తీసుకోండి. | ఒక అవసరంపై ఒప్పుకోండి. | రెండు ఆలోచనలనూ దానితో చూడండి. | వెనుక నుంచి చదవగలమా అని చూడండి. | ఆధారంతో ఎంపిక తేలిందా?

Contribution review | Show how the team worked. | After a task gather briefly. | Name one specific contribution per person. | Write a process change for next time. | Thank the final checker. | Who did work you had missed?
తోడ్పాటు సమీక్ష | బృందం ఎలా పనిచేసిందో చూడండి. | పని తర్వాత కాసేపు కలవండి. | ఒక్కొక్కరి నిర్దిష్ట పని చెప్పండి. | మరోసారి పద్ధతి మార్పు రాయండి. | చివర తనిఖీ చేసినవారికి ధన్యవాదాలు. | ఎవరి పని మీకు ముందుగా తెలియలేదు?
`)),
  application: lines(`
Agree on the output and one handoff time with your group.|బృందంతో ఫలితం, ఒక్క అప్పగింత సమయం నిర్ణయించండి.
Check one connected part before the deadline.|గడువుకు ముందు కలవాల్సిన ఒక భాగాన్ని చూసుకోండి.
Record one contribution and one improvement after delivery.|అందించిన తర్వాత ఒక తోడ్పాటు, ఒక మెరుగుదల రాయండి.
`),
  reflection: lines(`
Which person uses my part first?|నా భాగాన్ని ముందు ఎవరు వాడతారు?
What checkpoint would have caught our last mistake?|మునుపటి పొరపాటును ఏ తనిఖీ పట్టుకునేది?
Whose contribution was easiest to overlook?|ఎవరి తోడ్పాటును గమనించకపోవడం సులభమైంది?
Which disagreement could use a shared criterion?|ఎక్కడ ఉమ్మడి ప్రమాణంతో భేదాన్ని చూడవచ్చు?
How can we spread a recurring workload more fairly?|మళ్లీ వచ్చే పనిభారాన్ని ఇంకా న్యాయంగా ఎలా పంచగలం?
`),
  quiz: questions(pairedRows(`
What should a team agree on first? | A shared outcome people can recognize. | The final speaker's clothes. | Who will get all the credit. | A clear outcome guides each responsibility.
బృందం మొదట దేనిపై ఒప్పుకోవాలి? | అందరికీ గుర్తించగల ఉమ్మడి ఫలితం. | చివరి వక్త దుస్తులు. | పూర్తి గుర్తింపు ఎవరికి ఇవ్వాలి. | స్పష్టమైన ఫలితంతో బాధ్యతలు తెలుస్తాయి.

A writer needs a figure from a survey. What is the relationship? | The writing depends on the survey output. | The two jobs are unrelated. | The writer is responsible for collecting all answers alone. | A dependency tells you what needs to arrive first.
రాసేవారికి సర్వే లెక్క కావాలి. సంబంధం ఏది? | రాయడం సర్వే ఫలితంపై ఆధారపడింది. | రెండు పనులకూ సంబంధం లేదు. | సమాధానాలన్నీ రాసేవారే సేకరించాలి. | ఆధారపడిన పనులు ఏది ముందు రావాలో చూపుతాయి.

Why did Jaya combine the bridge pieces before the fair? | To check whether they fit together. | To prove only one person worked. | To replace the whole model. | A combined test reveals gaps between parts.
సంతకు ముందు జయ వంతెన భాగాలు ఎందుకు కలిపింది? | సరిగ్గా సరిపోతాయో చూడడానికి. | ఒక్కరే పని చేశారని రుజువు చేయడానికి. | నమూనా మొత్తం మార్చడానికి. | కలిపి చూస్తే భాగాల మధ్య లోటు తెలుస్తుంది.

What helps two design ideas get a fair hearing? | Compare them using an agreed audience requirement. | Choose the strongest personality. | Ignore both explanations. | One shared criterion makes comparison practical.
రెండు రూపాలకూ న్యాయమైన అవకాశం ఎలా ఇవ్వాలి? | చదివేవారికి అవసరమైన ఒకే ప్రమాణంతో పోల్చడం. | గట్టిగా మాట్లాడిన వ్యక్తిని ఎంచుకోవడం. | రెండు వివరణలూ పట్టించుకోకపోవడం. | ఉమ్మడి ప్రమాణంతో పోల్చడం ఆచరణలో సాధ్యం.

Which handoff is easiest for a new team to use? | “Two boxes are ready. The third needs labels.” | “Everything should work out.” | “Ask someone later.” | The status and pending action are visible.
కొత్త బృందం వాడగల స్పష్టమైన అప్పగింత ఏది? | “రెండు పెట్టెలు సిద్ధం. మూడోదానికి చీటీలు కావాలి.” | “అంతా అయిపోతుందిలే.” | “తర్వాత ఎవరినైనా అడగండి.” | స్థితి, మిగిలిన పని కనిపిస్తాయి.

How can the group make room for quiet members? | Offer a written input period. | Count silence as approval. | Decide before they arrive. | More than one way to contribute helps.
తక్కువ మాట్లాడే సభ్యులకు బృందం ఎలా చోటివ్వగలదు? | రాత సూచనకు సమయం ఇవ్వడం. | మౌనాన్ని అంగీకారంగా తీసుకోవడం. | వారు రాకముందే నిర్ణయించడం. | పాల్గొనడానికి పలు మార్గాలతో ఉపయోగం.

What is a useful response when your part will be late? | Give an early update so dependent work can adjust. | Wait until the deadline ends. | Tell everyone the work is complete. | The team can prepare a fallback.
మీ భాగం ఆలస్యమైతే ఉపయోగపడే స్పందన ఏది? | దానిపై ఆధారపడిన పని సర్దుకునేలా ముందే చెప్పడం. | గడువు అయ్యేవరకు ఆగడం. | పని పూర్తని అందరికీ చెప్పడం. | మరో ఏర్పాటును బృందం సిద్ధం చేసుకోగలదు.

How do you acknowledge an invisible contribution? | Describe the specific work and who did it. | Thank only the presenter. | Keep the detail secret to avoid discussion. | Specific credit reflects actual work.
కనబడని తోడ్పాటుకు ఎలా గుర్తింపు ఇస్తారు? | నిర్దిష్ట పని, అది చేసినవారిని చెప్పడం. | వేదికపై చెప్పినవారికే ధన్యవాదాలు. | చర్చ తప్పించడానికి దాచడం. | నిర్దిష్ట గుర్తింపు నిజమైన పనిని చూపిస్తుంది.

When is a useful point to inspect parts together? | At a planned midpoint before the final deadline. | Only after submission. | When nobody has started. | A midpoint leaves time to respond.
భాగాలు కలిపి చూడడానికి మంచి సమయం ఏది? | తుది గడువుకు ముందు పని మధ్యలో నిర్ణయించిన వేళ. | సమర్పణ తర్వాత మాత్రమే. | ఎవరూ మొదలుపెట్టనప్పుడు. | మధ్యలో చూస్తే స్పందించడానికి సమయం ఉంటుంది.

What should a team review after delivery? | The result, workload, and one change for next time. | Who spoke the longest. | The exact same list of tasks every time. | Reviewing both product and process supports learning.
పని అందించిన తర్వాత బృందం ఏం చూడాలి? | ఫలితం, పనిభారం, తర్వాతి సారి ఒక మార్పు. | ఎవరు ఎక్కువసేపు మాట్లాడారు. | ఎప్పుడూ అదే పనుల జాబితా. | ఫలితం, పద్ధతి రెండూ చూడడం నేర్చుకోవడానికి తోడవుతుంది.
`)),
  affirmations: lines(`
I can make my responsibilities visible.|నా బాధ్యతలు కనిపించేలా చేయగలను.
I can check what others need from my work.|నా పని నుంచి ఇతరులకు ఏం కావాలో చూడగలను.
I can raise a problem before the deadline.|గడువుకు ముందే సమస్య చెప్పగలను.
I can compare ideas using the same requirement.|ఒకే అవసరంతో ఆలోచనలు పోల్చగలను.
I can share credit for the team's work.|బృంద పనికి గుర్తింపు పంచగలను.
`),
  challenge: lines(`
Use one small shared task or a practice scenario to test how two parts connect over the next seven days.|రాబోయే ఏడు రోజుల్లో రెండు భాగాలు ఎలా కలుస్తాయో చిన్న ఉమ్మడి పని లేదా సాధన సందర్భంతో చూడండి.
`)[0],
  week: lines(`
Write a shared outcome in one sentence.|ఉమ్మడి ఫలితాన్ని ఒక వాక్యంలో రాయండి.
List who will produce and receive each part.|ఒక్కో భాగం చేసేవారు, అందుకునేవారు ఎవరో రాయండి.
Draw one dependency that needs an early handoff.|ముందే అందించాల్సిన ఒక సంబంధాన్ని గీయండి.
Compare two parts while there is still time to fix them.|సరిచేయడానికి సమయం ఉండగానే రెండు భాగాలు పోల్చండి.
Ask someone who has not spoken for written input.|ఇంకా మాట్లాడనివారిని రాత సూచన అడగండి.
Share the final status and thank one person for a specific task.|చివరి స్థితి చెప్పి నిర్దిష్ట పనికి ఒకరికి ధన్యవాదాలు చెప్పండి.
Choose a process change that would help the next project.|తర్వాతి పనికి తోడయ్యే ఒక పద్ధతి మార్పు ఎంచుకోండి.
`),
  summary: paragraphs(`
Teamwork makes the result and roles visible. Collaboration keeps the parts connected through updates, shared checks, and fair decisions. Jaya’s group discovered the mismatch by putting the pieces together while they could still make a change.|బృంద పని ఫలితాన్నీ, పాత్రలనూ కనిపించేలా చేస్తుంది. సహకారంలో సమాచారం, ఉమ్మడి తనిఖీ, న్యాయ నిర్ణయాల ద్వారా భాగాలు కలుస్తాయి. మార్చగలిగే సమయం ఉండగానే భాగాలు కలిపి చూడడంతో జయ బృందానికి తేడా తెలిసింది.
`),
  takeaways: lines(`
Make dependencies visible early.|ఆధారపడిన పనులను ముందే కనిపించేలా చేయండి.
Judge ideas by the shared goal.|ఆలోచనలను ఉమ్మడి లక్ష్యంతో పోల్చండి.
Review who contributed and what would improve the next handoff.|ఎవరు తోడయ్యారో, తర్వాతి అప్పగింతను ఏది మెరుగుపరుస్తుందో చూడండి.
`),
  source: {"href":"https://openstax.org/books/organizational-behavior/pages/10-3-things-to-consider-when-managing-teams","en":"OpenStax Organizational Behavior · Coordinating team work","te":"సంస్థలో ప్రవర్తన పాఠ్యగ్రంథం · బృంద పనుల సమన్వయం"},
  decision: {
    id: 'pd-45-practice',
    title: lines(`The report does not match the numbers|నివేదికకు సంఖ్యలు సరిపోలలేదు`)[0],
    scene: lines(`You are combining a group’s work and notice the conclusion refers to an earlier set of figures.|బృంద పనిని కలుపుతున్నప్పుడు ముగింపులో పాత సంఖ్యలు ఉన్నట్టు గమనించారు.`)[0],
    choices: blocks(`
Change the conclusion alone and send the file.|ముగింపును మీరే మార్చి పత్రం పంపడం.
The writer may still be relying on the old figures elsewhere.|రాసినవారు మరోచోట పాత సంఖ్యలను వాడుతూ ఉండవచ్చు.

Ask the writer and checker to compare the same figures before sending.|రాసినవారినీ, తనిఖీ చేసేవారినీ పంపేముందు ఒకే సంఖ్యలు చూడమని అడగడం.
The people responsible can confirm the correction together.|బాధ్యత ఉన్నవారు కలిసి సవరణను నిర్ధారించగలరు.

Leave it in place because both individual tasks were marked done.|ఇద్దరి పనులూ పూర్తని గుర్తించడంతో అలాగే వదలడం.
Individual completion does not verify how the parts connect.|విడి పనులు పూర్తయినా భాగాలు ఎలా కలిశాయో తనిఖీ కాలేదు.
`),
  },
  related: [{"href":"/dashboard/modules/personalityDevelopment/chapter/pd-44","en":"Adaptability","te":"మార్పులకు అనుగుణంగా మెలగడం"}],
};

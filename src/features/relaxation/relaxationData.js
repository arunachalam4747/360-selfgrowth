export const NATURE_SOUND_TRACKS = [
  {
    id: 'gentle-rain',
    src: '/audio/relaxation/gentle-rain.wav',
    icon: 'CloudRain',
    accent: 'indigo',
  },
  {
    id: 'ocean-waves',
    src: '/audio/relaxation/ocean-waves.wav',
    icon: 'Waves',
    accent: 'teal',
  },
  {
    id: 'forest-birds',
    src: '/audio/relaxation/forest-birds.wav',
    icon: 'Trees',
    accent: 'purple',
  },
  {
    id: 'flowing-water',
    src: '/audio/relaxation/flowing-water.wav',
    icon: 'Droplets',
    accent: 'teal',
  },
  {
    id: 'soft-wind',
    src: '/audio/relaxation/soft-wind.wav',
    icon: 'Wind',
    accent: 'indigo',
  },
];

export const RELAXATION_CONTENT = {
  en: {
    backDashboard: 'Back to Dashboard',
    hero: {
      badge: 'Calm Sanctuary · Safe Self-Care Tools',
      title: 'Relaxation Center',
      subtitle:
        'A quiet, unhurried space to steady your breath, ground your senses, ease overthinking, listen to soothing nature ambience, and unwind before rest.',
      imageAlt: '3D illustration of a calm person resting peacefully in a soft purple and teal relaxation sanctuary',
      quickJumpLabel: 'Jump to section:',
      pills: [
        { id: 'breathing', label: 'Guided Breathing' },
        { id: 'grounding', label: '5-4-3-2-1 Grounding' },
        { id: 'mind', label: 'Mind Relaxation' },
        { id: 'overthinking', label: 'Overthinking Relief' },
        { id: 'sounds', label: 'Nature Sounds' },
        { id: 'sleep', label: 'Sleep Relaxation' },
      ],
    },
    breathing: {
      title: 'Guided Breathing',
      subtitle:
        'Follow a gentle 4-second inhale and 4-second exhale with zero breath holding, or switch to your own natural pace whenever you prefer.',
      patternNote: 'Gentle pattern: 4s inhale · 4s exhale · No breath holding',
      modeLabel: 'Breathing pace',
      guidedMode: 'Guided 4s – 4s',
      freeMode: 'Own Comfortable Pace',
      durationLabel: 'Session duration',
      durations: [
        { minutes: 1, label: '1 min' },
        { minutes: 2, label: '2 min' },
        { minutes: 5, label: '5 min' },
      ],
      phases: {
        ready: 'Ready',
        inhale: 'Breathe In.',
        exhale: 'Breathe Out.',
        paused: 'Paused',
        free: 'Breathe comfortably',
        complete: 'Session complete',
      },
      phaseHints: {
        ready: 'Sit comfortably and press Start whenever you feel ready.',
        inhale: 'Gently expand your lungs over 4 seconds without straining.',
        exhale: 'Softly release the air over 4 seconds, letting tension drop.',
        paused: 'Take your time. Resume whenever you are comfortable.',
        free: 'Ignore any clock pressure — inhale and exhale at your own calm pace.',
        complete: 'Well done. Sit quietly for a few natural breaths before moving on.',
      },
      timeLeftLabel: 'Time remaining',
      cycleCounterLabel: 'Completed gentle cycles',
      buttons: {
        start: 'Start',
        pause: 'Pause',
        resume: 'Resume',
        stop: 'Stop',
        reset: 'Reset',
      },
      safetyReminder:
        'Breathe comfortably without forcing. Stop if dizziness or discomfort occurs. This is a relaxation exercise, not medical treatment.',
    },
    grounding: {
      title: '5-4-3-2-1 Grounding Exercise',
      subtitle:
        'When thoughts race, gently noticing your surroundings helps bring attention back to the present moment. Skip any step that feels uncomfortable.',
      imageAlt: '3D nature diorama with river stones, flowing water, ferns, and gentle mist',
      progressLabel: 'Senses explored',
      resetBtn: 'Reset Exercise',
      skipBtn: 'Skip step',
      unskipBtn: 'Include again',
      skippedBadge: 'Skipped',
      completedBadge: 'Noticed',
      completionBanner:
        'Thank yourself for pausing to check in with the present moment. Notice how your body feels right now without judging it.',
      steps: [
        {
          id: 'see',
          count: 5,
          sense: 'Sight',
          prompt: 'Notice 5 things you can see around you',
          examples: 'For example: a window edge, light on a wall, a notebook cover, a plant leaf, or shapes nearby.',
          itemPrefix: 'Thing I see',
        },
        {
          id: 'feel',
          count: 4,
          sense: 'Touch',
          prompt: 'Notice 4 things you can feel right now',
          examples: 'For example: your feet on the floor, fabric against your hands, cool air, or the chair supporting your back.',
          itemPrefix: 'Sensation I feel',
        },
        {
          id: 'hear',
          count: 3,
          sense: 'Sound',
          prompt: 'Notice 3 things you can hear',
          examples: 'For example: distant birds, a quiet fan, footsteps outside, or even your own calm breathing.',
          itemPrefix: 'Sound I hear',
        },
        {
          id: 'smell',
          count: 2,
          sense: 'Smell',
          prompt: 'Notice 2 things you can smell',
          examples: 'For example: fresh air, soap, tea, clean paper, or simply the neutral scent of the room.',
          itemPrefix: 'Scent I notice',
        },
        {
          id: 'taste',
          count: 1,
          sense: 'Taste',
          prompt: 'Notice 1 thing you can taste (or take a sip of water)',
          examples: 'For example: plain water, lingering toothpaste, tea, or a comfortable neutral taste.',
          itemPrefix: 'Taste I notice',
        },
      ],
    },
    mindRelaxation: {
      title: 'Mind Relaxation Activities',
      subtitle:
        'Short, gentle practices designed for everyday tension. Read through slowly and try one activity at a comfortable pace.',
      durationTag: '2–4 min gentle guide',
      activities: [
        {
          id: 'body-relaxation',
          icon: 'Feather',
          title: 'Gentle Body Relaxation',
          intro: 'Softly notice areas holding everyday stiffness without tensing hard or straining.',
          steps: [
            'Sit or lie down comfortably and rest your hands on your lap or beside you.',
            'Notice your forehead and eyebrows — allow them to soften slightly.',
            'Unclench your jaw so there is a tiny space between your upper and lower teeth.',
            'Let your shoulders sink gently downward away from your ears.',
            'Notice the warmth and weight of your hands resting still for two quiet breaths.',
          ],
        },
        {
          id: 'present-awareness',
          icon: 'Compass',
          title: 'Present-Moment Awareness',
          intro: 'An anchor when your mind feels pulled between yesterday and tomorrow.',
          steps: [
            'Remind yourself silently: "Right now, in this room, I am simply sitting and breathing."',
            'Feel the weight of your body supported by the chair or floor beneath you.',
            'Notice the temperature of the air against your skin without labeling it good or bad.',
            'Stay with that simple physical steadiness for three slow breaths.',
          ],
        },
        {
          id: 'calm-visualization',
          icon: 'Sparkles',
          title: 'Calm Visualization',
          intro: 'Give your imagination a peaceful, unhurried place to rest for a few moments.',
          steps: [
            'Picture a quiet morning garden, shaded porch, or still lakeside you find comforting.',
            'Imagine soft natural light warming the leaves and gentle ripples across clear water.',
            'There is nothing to fix or finish in this quiet space — you are only resting.',
            'When ready, gently open your eyes or look around your room carrying that softness.',
          ],
        },
        {
          id: 'mindful-observation',
          icon: 'Eye',
          title: 'Mindful Observation',
          intro: 'Calmly studying one ordinary object gives busy thoughts a gentle place to settle.',
          steps: [
            'Choose any ordinary item nearby — a pen, a leaf, a cup, or the grain on a wooden desk.',
            'Look at it as if seeing its details for the first time: light, shadow, edges, and color.',
            'Notice if your mind tries to rush away, and kindly bring your eyes back to the object.',
            'Pause for half a minute just observing without needing to analyze anything.',
          ],
        },
        {
          id: 'seated-relaxation',
          icon: 'Armchair',
          title: 'Comfortable Seated Relaxation',
          intro: 'A simple posture reset you can do at a study desk or work chair in under two minutes.',
          steps: [
            'Place both feet flat on the floor with knees comfortable and uncrossed.',
            'Let your back lean lightly into the chair support while keeping your chest open.',
            'Drop your hands palm-up or palm-down naturally on your thighs.',
            'Take three slow 4-second inhales and 4-second exhales before returning to your day.',
          ],
        },
      ],
    },
    overthinking: {
      title: 'Overthinking Relief',
      subtitle:
        'It is not possible or realistic to stop every thought completely. What helps is changing how you respond when thoughts loop repeatedly.',
      honestNote:
        'Goal: Calm perspective, not an empty mind. Thoughts naturally arrive and pass on their own when we stop fighting them.',
      cards: [
        {
          id: 'observe',
          icon: 'Cloud',
          title: 'Observe Thoughts Without Judgment',
          body: 'Instead of scolding yourself for worrying, try saying gently: "I am having the thought that..." Stepping back creates small breathing room between you and the worry.',
        },
        {
          id: 'uncertainty',
          icon: 'HelpCircle',
          title: 'Accept Uncertainty Gently',
          body: 'Overthinking often searches for 100% certainty where none exists yet. It is okay to say, "I do not have every answer right now, and I can still take care of this moment."',
        },
        {
          id: 'write',
          icon: 'PenLine',
          title: 'Write Down Repetitive Worries',
          body: 'Circular thoughts feel heavier when kept only inside your head. Putting worries onto paper or a private local note lets your mind set them down temporarily.',
        },
        {
          id: 'action',
          icon: 'CheckCircle2',
          title: 'Focus on Manageable Next Actions',
          body: 'Separate what you can influence today from what is outside your control. Pick one tiny, realistic 5-minute step you can actually do — or intentionally postpone it cleanly.',
        },
        {
          id: 'break',
          icon: 'Coffee',
          title: 'Take a Comfortable Break',
          body: 'Mental fatigue fuels looping thoughts. Standing up, drinking water, stretching lightly, or stepping outside for fresh air often softens mental tension naturally.',
        },
      ],
      pad: {
        title: 'Optional Worry Release Scratchpad (Stays Private & Local)',
        subtitle:
          'Write down one thought circling in your mind, choose whether it has a small doable action today, and clear it anytime.',
        inputLabel: 'What thought is weighing on your mind?',
        inputPlaceholder: 'Example: I am worried about finishing everything before Friday...',
        actionLabel: 'Is there one small manageable step right now? (Optional)',
        actionPlaceholder: 'Example: Review just the first two pages for 15 minutes today.',
        saveBtn: 'Save to local list',
        clearBtn: 'Clear all notes',
        savedEmpty: 'Nothing written yet. Your mind can rest, or jot down a thought whenever helpful.',
        removeAria: 'Remove note',
      },
    },
    sounds: {
      title: 'Relaxing Nature Sounds',
      subtitle:
        'Optional ambient soundscapes synthesized and stored locally. Audio never autoplays — press Play only when sound feels soothing.',
      autoplayNotice: 'Audio never starts automatically. Use Play, Pause, and Volume controls freely.',
      playingLabel: 'Playing',
      pausedLabel: 'Paused',
      playBtn: 'Play',
      pauseBtn: 'Pause',
      stopBtn: 'Stop',
      volumeLabel: 'Volume',
      errorNote: 'Could not play this audio file in your browser. Try another sound or check device volume.',
      tracks: {
        'gentle-rain': {
          name: 'Gentle Rain',
          desc: 'Soft steady rain patter for quiet reading or unwinding.',
        },
        'ocean-waves': {
          name: 'Ocean Waves',
          desc: 'Slow rhythmic surf swells to pace calm breathing.',
        },
        'forest-birds': {
          name: 'Forest Birds',
          desc: 'Light woodland leaves with gentle distant bird notes.',
        },
        'flowing-water': {
          name: 'Flowing Water',
          desc: 'Smooth brook murmur to soften background noise.',
        },
        'soft-wind': {
          name: 'Soft Wind',
          desc: 'Warm evening breeze for deep study or bedtime rest.',
        },
      },
    },
    sleep: {
      title: 'Sleep Relaxation',
      subtitle:
        'Prepare your mind and room for unhurried rest with calm bedtime cues, gentle breathing, and a comfortable wind-down routine.',
      imageAlt: '3D illustration of a pastel crescent moon resting on a soft cushion with a warm bedside lantern',
      cards: [
        {
          id: 'bedtime-relax',
          title: 'Gentle Bedtime Relaxation',
          points: [
            'Release tomorrow from tonight: keep a notepad beside your bed so unfinished tasks wait safely until morning.',
            'Soften muscles from feet upward, letting the mattress carry your full weight without rushing sleep.',
            'Remember that resting quietly with eyes closed still restores energy even before sleep begins.',
          ],
        },
        {
          id: 'calm-breath',
          title: 'Calm Bedtime Breathing',
          points: [
            'Follow a soft 4-second inhale and 4-second exhale (or simply let your breath become slower naturally).',
            'Never hold your breath or force deep inhales when trying to fall asleep.',
            'Notice the warm sensation of your chest or abdomen gently rising and falling.',
          ],
        },
        {
          id: 'quiet-env',
          title: 'Quiet Environment Suggestions',
          points: [
            'Dim overhead lights 30–60 minutes before bed and switch to warm lamp lighting.',
            'Keep the room comfortably cool, tidy, and quiet where possible.',
            'Place phones face-down or away from the pillow with non-urgent notifications silenced.',
          ],
        },
        {
          id: 'routine',
          title: 'Comfortable Bedtime Routine',
          points: [
            'Wash your face, brush calmly, and change into loose, comfortable clothes.',
            'Choose one gentle low-stimulation cue: reading a few light pages, quiet nature sound, or soft stretching.',
            'Go to bed around a steady window most nights without punishing yourself if one night runs late.',
          ],
        },
      ],
    },
    safety: {
      badge: 'Important Well-Being & Safety Note',
      title: 'Caring for Yourself Safely',
      points: [
        'These guided activities may help ease everyday stress and support relaxation, but they are educational self-care tools — NOT medical or clinical treatment.',
        'Never force, strain, or hold your breath. All exercises here avoid rapid breathing and breath holding.',
        'If dizziness, lightheadedness, shortness of breath, or physical discomfort occurs at any time, stop immediately and return to your natural breathing.',
        'If stress, sadness, panic, or sleep difficulties feel persistent, overwhelming, or interfere with daily life, please reach out to a trusted adult, family member, teacher, doctor, or qualified mental health professional.',
      ],
    },
  },
  te: {
    backDashboard: 'డ్యాష్‌బోర్డ్‌కు వెళ్ళండి',
    hero: {
      badge: 'ప్రశాంత విశ్రాంతి వేదిక · సురక్షిత సాధనాలు',
      title: 'ప్రశాంతత కేంద్రం',
      subtitle:
        'ఒత్తిడిని తగ్గించుకుని, నెమ్మదిగా శ్వాస తీసుకుంటూ, మనసును ప్రస్తుత క్షణానికి తీసుకురావడానికి మరియు విశ్రాంతిగా నిద్రకు సిద్ధమవ్వడానికి సహాయపడే ప్రశాంత స్థలం.',
      imageAlt: 'లావెండర్ మరియు టీల్ ప్రశాంత స్థలంలో ఆరతి దీపంలా మెరిసే గోళంతో కూర్చున్న వ్యక్తి 3D దృశ్య చిత్రం',
      quickJumpLabel: 'విభాగానికి వెళ్ళండి:',
      pills: [
        { id: 'breathing', label: 'శ్వాస సాధన' },
        { id: 'grounding', label: '5-4-3-2-1 గ్రౌండింగ్' },
        { id: 'mind', label: 'మనసు విశ్రాంతి' },
        { id: 'overthinking', label: 'అతి ఆలోచనల తగ్గింపు' },
        { id: 'sounds', label: 'ప్రకృతి శబ్దాలు' },
        { id: 'sleep', label: 'నిద్ర విశ్రాంతి' },
      ],
    },
    breathing: {
      title: 'మార్గదర్శక శ్వాస సాధన',
      subtitle:
        'శ్వాసను ఆపకుండా, నెమ్మదిగా 4 సెకన్ల పాటు లోపలికి పీల్చి 4 సెకన్ల పాటు బయటకు వదలండి — లేదా మీకు సౌకర్యంగా అనిపించే సహజ వేగంతో శ్వాస తీసుకోండి.',
      patternNote: 'సౌమ్య పద్ధతి: 4 సె. లోపలికి · 4 సె. బయటకు · శ్వాసను ఆపవద్దు',
      modeLabel: 'శ్వాస విధానం',
      guidedMode: '4సె – 4సె మార్గదర్శనం',
      freeMode: 'మీ స్వంత సౌకర్య వేగం',
      durationLabel: 'సెషన్ సమయం',
      durations: [
        { minutes: 1, label: '1 నిమి' },
        { minutes: 2, label: '2 నిమి' },
        { minutes: 5, label: '5 నిమి' },
      ],
      phases: {
        ready: 'సిద్ధం',
        inhale: 'శ్వాస లోపలికి తీసుకోండి.',
        exhale: 'శ్వాస బయటకు వదలండి.',
        paused: 'విరామం',
        free: 'సహజంగా శ్వాస తీసుకోండి',
        complete: 'సెషన్ పూర్తయింది',
      },
      phaseHints: {
        ready: 'సౌకర్యంగా కూర్చుని, మీకు సిద్ధంగా అనిపించినప్పుడు ప్రారంభించు నొక్కండి.',
        inhale: 'ఒత్తిడి లేకుండా 4 సెకన్ల పాటు నెమ్మదిగా శ్వాస లోపలికి తీసుకోండి.',
        exhale: 'భుజాలను వదులు చేస్తూ 4 సెకన్ల పాటు నెమ్మదిగా శ్వాస బయటకు వదలండి.',
        paused: 'మీ వీలును బట్టి విశ్రాంతి తీసుకోండి. సిద్ధమయ్యాక కొనసాగించండి.',
        free: 'టైమర్ ఒత్తిడి లేకుండా మీ సహజ వేగంతో ప్రశాంతంగా శ్వాస తీసుకోండి.',
        complete: 'చాలా బాగా చేశారు. కదిలే ముందు కొన్ని క్షణాలు ప్రశాంతంగా సహజ శ్వాస తీసుకోండి.',
      },
      timeLeftLabel: 'మిగిలిన సమయం',
      cycleCounterLabel: 'పూర్తయిన సౌమ్య శ్వాస వలయాలు',
      buttons: {
        start: 'ప్రారంభించు',
        pause: 'విరామం',
        resume: 'కొనసాగించు',
        stop: 'ఆపు',
        reset: 'రీసెట్',
      },
      safetyReminder:
        'బలవంతం చేయకుండా సౌకర్యంగా శ్వాస తీసుకోండి. తలతిరగడం లేదా అసౌకర్యం అనిపిస్తే వెంటనే ఆపండి. ఇది విశ్రాంతి సాధన మాత్రమే, వైద్య చికిత్స కాదు.',
    },
    grounding: {
      title: '5-4-3-2-1 గ్రౌండింగ్ సాధన',
      subtitle:
        'మనసు అటుఇటు పరిగెత్తినప్పుడు, చుట్టూ ఉన్న విషయాలను గమనించడం ద్వారా ధ్యాసను ప్రస్తుత క్షణంలోకి తీసుకురావచ్చు. అసౌకర్యంగా ఉన్న దశను దాటవేయండి.',
      imageAlt: 'నది రాళ్ళు, ప్రవహించే నీరు, పచ్చని ఆకులు మరియు మంచుతో కూడిన ప్రశాంత ప్రకృతి 3D చిత్రం',
      progressLabel: 'గమనించిన ఇంద్రియాలు',
      resetBtn: 'సాధన రీసెట్ చేయండి',
      skipBtn: 'దశను దాటవేయండి',
      unskipBtn: 'మళ్ళీ చేర్చండి',
      skippedBadge: 'దాటవేయబడింది',
      completedBadge: 'గమనించబడింది',
      completionBanner:
        'ప్రస్తుత క్షణంతో మమేకమైనందుకు మీకు మీరే ధన్యవాదాలు చెప్పుకోండి. ఏ తీర్పు లేకుండా ఇప్పుడు మీ శరీరం ఎలా అనిపిస్తుందో గమనించండి.',
      steps: [
        {
          id: 'see',
          count: 5,
          sense: 'చూపు',
          prompt: 'మీరు చూడగలిగే 5 విషయాలను గమనించండి',
          examples: 'ఉదాహరణకు: కిటికీ అంచు, గోడపై వెలుతురు, పుస్తకపు రంగు, మొక్క ఆకు లేదా దగ్గరలోని ఆకారాలు.',
          itemPrefix: 'నేను చూస్తున్న విషయం',
        },
        {
          id: 'feel',
          count: 4,
          sense: 'స్పర్శ',
          prompt: 'మీరు ఇప్పుడు స్పర్శించగలిగే 4 విషయాలను గమనించండి',
          examples: 'ఉదాహరణకు: నేలపై మీ పాదాలు, చేతుల కింద వస్త్రం, చల్లని గాలి లేదా కుర్చీ ఆధారం.',
          itemPrefix: 'నేను అనుభూతి చెందుతున్న స్పర్శ',
        },
        {
          id: 'hear',
          count: 3,
          sense: 'వినడం',
          prompt: 'మీరు వినగలిగే 3 శబ్దాలను గమనించండి',
          examples: 'ఉదాహరణకు: దూరంగా పక్షుల కూతలు, ఫ్యాన్ శబ్దం, బయటి కదలికలు లేదా మీ ప్రశాంత శ్వాస.',
          itemPrefix: 'నేను వింటున్న శబ్దం',
        },
        {
          id: 'smell',
          count: 2,
          sense: 'వాసన',
          prompt: 'మీరు గ్రహించగలిగే 2 వాసనలను గమనించండి',
          examples: 'ఉదాహరణకు: స్వచ్ఛమైన గాలి, సబ్బు, టీ, కాగితం లేదా గదిలోని సాధారణ వాతావరణం.',
          itemPrefix: 'నేను గమనిస్తున్న వాసన',
        },
        {
          id: 'taste',
          count: 1,
          sense: 'రుచి',
          prompt: 'మీరు గుర్తించగలిగే 1 రుచిని గమనించండి (లేదా కొద్దిగా నీరు తాగండి)',
          examples: 'ఉదాహరణకు: మంచినీరు, టీ లేదా నోటిలో ఉన్న సహజమైన ప్రశాంత రుచి.',
          itemPrefix: 'నేను గమనిస్తున్న రుచి',
        },
      ],
    },
    mindRelaxation: {
      title: 'మనసు విశ్రాంతి కార్యకలాపాలు',
      subtitle:
        'రోజువారీ అలసట మరియు ఉద్రిక్తతను తగ్గించడానికి చిన్న, సౌమ్యమైన పద్ధతులు. నెమ్మదిగా చదివి మీకు నచ్చినదాన్ని ప్రశాంతంగా ప్రయత్నించండి.',
      durationTag: '2–4 నిమిషాల సౌమ్య సాధన',
      activities: [
        {
          id: 'body-relaxation',
          icon: 'Feather',
          title: 'సౌమ్య శరీర విశ్రాంతి',
          intro: 'శరీరాన్ని బలవంతంగా బిగించకుండా, సహజంగా ఉద్రిక్తతను వదులు చేయడం నేర్చుకోండి.',
          steps: [
            'సౌకర్యంగా కూర్చొని లేదా పడుకుని, మీ చేతులను ఒడిలో లేదా పక్కన వదులుగా ఉంచండి.',
            'మీ నుదిటిని మరియు కనుబొమ్మలను గమనించి కొద్దిగా సడలించండి.',
            'దవడను వదులు చేసి పై పళ్ళు మరియు కింది పళ్ళ మధ్య చిన్న ఖాళీ ఉండనివ్వండి.',
            'చెవుల దగ్గర బిగింపు లేకుండా భుజాలను మెల్లగా కిందికి దించండి.',
            'ప్రశాంతంగా ఉన్న మీ చేతుల వెచ్చదనం మరియు బరువును రెండు నిశ్శబ్ద శ్వాసల పాటు గమనించండి.',
          ],
        },
        {
          id: 'present-awareness',
          icon: 'Compass',
          title: 'ప్రస్తుత క్షణ స్పృహ',
          intro: 'గతం మరియు భవిష్యత్తు మధ్య మనసు లాగబడుతున్నప్పుడు ఉపయోగపడే స్థిరమైన సాధనం.',
          steps: [
            'మనసులో మెల్లగా ఇలా గుర్తు చేసుకోండి: "ఇప్పుడు, ఈ క్షణంలో నేను ఇక్కడ ప్రశాంతంగా కూర్చుని శ్వాస తీసుకుంటున్నాను."',
            'మీ కింద ఉన్న కుర్చీ లేదా నేల మీ శరీరానికి ఇస్తున్న ఆధారాన్ని గమనించండి.',
            'మంచి చెడు అని తీర్పు చెప్పకుండా మీ చర్మంపై గాలి అనుభూతిని గమనించండి.',
            'మూడు నెమ్మదైన శ్వాసల పాటు ఈ స్థిరమైన అనుభూతితో ఉండండి.',
          ],
        },
        {
          id: 'calm-visualization',
          icon: 'Sparkles',
          title: 'ప్రశాంత ఊహా చిత్రణ',
          intro: 'మీ ఆలోచనలకు కొన్ని క్షణాల పాటు విశ్రాంతినిచ్చే అందమైన ప్రకృతి దృశ్యాన్ని ఊహించండి.',
          steps: [
            'ఉదయపు ఎండ పడుతున్న ప్రశాంతమైన తోట లేదా నిశ్చలమైన సరస్సు ఒడ్డున కూర్చున్నట్లు ఊహించండి.',
            'ఆకులపై మృదువైన వెలుతురును మరియు నీటిపై చిన్న చిన్న అలలను మనసులో చూడండి.',
            'ఈ ప్రశాంత ప్రదేశంలో మీరు పరిష్కరించాల్సిన పనులు ఏవీ లేవు — కేవలం విశ్రాంతి మాత్రమే.',
            'సిద్ధమనిపించినప్పుడు మెల్లగా కళ్ళు తెరిచి ఆ ప్రశాంతతతో మీ పనులకు తిరిగి రండి.',
          ],
        },
        {
          id: 'mindful-observation',
          icon: 'Eye',
          title: 'సచేతన పరిశీలన',
          intro: 'ఒకే ఒక సాధారణ వస్తువును శాంతంగా చూడటం వల్ల చెల్లాచెదురైన ఆలోచనలు నిలకడగా మారతాయి.',
          steps: [
            'దగ్గరలో ఉన్న ఏదైనా ఒక వస్తువును ఎంచుకోండి — ఒక పెన్ను, ఆకు, కప్పు లేదా బల్ల అంచు.',
            'దానిని మొదటిసారి చూస్తున్నట్లుగా దాని రంగు, వెలుతురు, నీడ మరియు ఆకృతిని గమనించండి.',
            'మనసు వేరే ఆలోచనలోకి వెళితే విసుక్కోకుండా మెల్లగా కళ్ళను తిరిగి ఆ వస్తువుపైకి తీసుకురండి.',
            'విశ్లేషించాల్సిన అవసరం లేకుండా అర నిమిషం పాటు ప్రశాంతంగా గమనించండి.',
          ],
        },
        {
          id: 'seated-relaxation',
          icon: 'Armchair',
          title: 'సౌకర్యంగా కూర్చుని విశ్రాంతి',
          intro: 'చదువుకునేటప్పుడు లేదా పని మధ్యలో రెండు నిమిషాల్లో చేసుకోగలిగే సులభమైన విశ్రాంతి.',
          steps: [
            'రెండు పాదాలను నేలపై సమాంతరంగా ఉంచి, కాళ్ళను సౌకర్యంగా వదులు చేయండి.',
            'వీపును కుర్చీ ఆధారానికి ఆనించి ఛాతీని స్వేచ్ఛగా ఉంచండి.',
            'చేతులను తొడలపై సౌకర్యవంతంగా వదిలేయండి.',
            'రోజువారీ పనులకు తిరిగి వెళ్ళే ముందు మూడు సార్లు 4 సెకన్ల శ్వాస సాధన చేయండి.',
          ],
        },
      ],
    },
    overthinking: {
      title: 'అతి ఆలోచనల నుండి ఉపశమనం',
      subtitle:
        'మనసులో వచ్చే ప్రతి ఆలోచనను పూర్తిగా ఆపేయడం ఎవరికీ సాధ్యం కాదు. కానీ ఆలోచనలు మళ్ళీ మళ్ళీ చుట్టుముట్టినప్పుడు ప్రశాంతంగా ఎలా స్పందించాలో నేర్చుకోవచ్చు.',
      honestNote:
        'లక్ష్యం: ఆలోచనలతో పోరాడటం కాదు, ప్రశాంతమైన దృక్పథాన్ని పెంపొందించుకోవడం.',
      cards: [
        {
          id: 'observe',
          icon: 'Cloud',
          title: 'తీర్పు లేకుండా ఆలోచనలను గమనించడం',
          body: 'ఆలోచనలు వస్తున్నాయని మిమ్మల్ని మీరు నిందించుకోకుండా, "నాకు ఇప్పుడు ఇలాంటి ఆలోచన వస్తోంది" అని గమనించండి. ఇలా చూడటం ఆలోచనకూ మీకూ మధ్య చిన్న విరామాన్ని ఇస్తుంది.',
        },
        {
          id: 'uncertainty',
          icon: 'HelpCircle',
          title: 'అనిశ్చితిని సున్నితంగా అంగీకరించడం',
          body: 'భవిష్యత్తు గురించి 100% ఖచ్చితత్వం కోసం అతిగా ఆలోచించడం అలసటను పెంచుతుంది. "ఇప్పుడు అన్ని సమాధానాలు తెలియకపోయినా ఫర్వాలేదు, ప్రస్తుత క్షణాన్ని నేను జాగ్రత్తగా గడపగలను" అని గుర్తు చేసుకోండి.',
        },
        {
          id: 'write',
          icon: 'PenLine',
          title: 'ఆందోళనలను కాగితంపై లేదా నోట్‌లో రాయడం',
          body: 'తలలోనే తిరుగుతున్న ఆలోచనలు చాలా పెద్దవిగా అనిపిస్తాయి. వాటిని స్పష్టంగా రాయడం వల్ల మనసుకు కొంత తేలికదనం కలుగుతుంది.',
        },
        {
          id: 'action',
          icon: 'CheckCircle2',
          title: 'చేయదగిన చిన్న అడుగులపై దృష్టి పెట్టడం',
          body: 'ఈ రోజు మీ నియంత్రణలో ఉన్న విషయాలను, లేని వాటిని వేరు చేయండి. మీరు నిజంగా చేయగలిగే ఒక చిన్న 5 నిమిషాల అడుగును ఎంచుకోండి.',
        },
        {
          id: 'break',
          icon: 'Coffee',
          title: 'సౌకర్యవంతమైన చిన్న విరామం తీసుకోవడం',
          body: 'మానసిక అలసట అతి ఆలోచనలను పెంచుతుంది. కాసేపు లేచి నడవడం, మంచినీరు తాగడం, స్క్రీన్ నుండి పక్కకు వెళ్ళడం లేదా స్వచ్ఛమైన గాలి పీల్చుకోవడం సహజంగా ఉల్లాసాన్ని ఇస్తాయి.',
        },
      ],
      pad: {
        title: 'ఐచ్ఛిక ఆలోచనల విముక్తి నోట్‌ప్యాడ్ (పూర్తిగా ప్రైవేట్ & స్థానికం)',
        subtitle:
          'మనసును భారంగా మారుస్తున్న ఒక ఆలోచనను రాసి, ఈ రోజు చేయగల చిన్న అడుగు ఉంటే చేర్చండి. ఎప్పుడైనా తొలగించవచ్చు.',
        inputLabel: 'మీ మనసులో తిరుగుతున్న ఆలోచన ఏమిటి?',
        inputPlaceholder: 'ఉదాహరణకు: శుక్రవారం లోపు అన్నీ ఎలా పూర్తి చేయాలో అని ఆందోళనగా ఉంది...',
        actionLabel: 'ఇప్పుడు చేయగలిగే ఒక చిన్న అడుగు ఏదైనా ఉందా? (ఐచ్ఛికం)',
        actionPlaceholder: 'ఉదాహరణకు: ఈ రోజు కేవలం మొదటి రెండు పేజీలు 15 నిమిషాలు చదవడం.',
        saveBtn: 'స్థానిక జాబితాలో సేవ్ చేయండి',
        clearBtn: 'అన్నీ తొలగించండి',
        savedEmpty: 'ఇంకా ఏమీ రాయలేదు. మీ మనసు ప్రశాంతంగా విశ్రాంతి తీసుకోవచ్చు లేదా అవసరమైనప్పుడు రాసుకోవచ్చు.',
        removeAria: 'నోట్ తొలగించండి',
      },
    },
    sounds: {
      title: 'ప్రశాంత ప్రకృతి శబ్దాలు',
      subtitle:
        'ఈ ఆడియో ఫైళ్ళు మీ పరికరంలోనే స్థానికంగా పనిచేస్తాయి. ఆడియో ఎప్పుడూ తనంతట తానుగా ప్రారంభం కాదు — మీకు కావాల్సినప్పుడే ప్లే నొక్కండి.',
      autoplayNotice: 'శబ్దాలు వాటంతట అవి ప్రారంభం కావు. ప్లే, విరామం మరియు వాల్యూమ్ నియంత్రణలను మీ ఇష్టం మేరకు వాడండి.',
      playingLabel: 'వినబడుతోంది',
      pausedLabel: 'ఆపివేయబడింది',
      playBtn: 'ప్లే',
      pauseBtn: 'విరామం',
      stopBtn: 'ఆపు',
      volumeLabel: 'శబ్ద స్థాయి',
      errorNote: 'ఈ ఆడియో మీ బ్రౌజర్‌లో ప్లే కాలేదు. వేరే శబ్దాన్ని ప్రయత్నించండి లేదా వాల్యూమ్ పరిశీలించండి.',
      tracks: {
        'gentle-rain': {
          name: 'మృదువైన వర్షం',
          desc: 'చదువుకునేటప్పుడు లేదా విశ్రాంతి తీసుకునేటప్పుడు మెల్లని వాన శబ్దం.',
        },
        'ocean-waves': {
          name: 'సముద్రపు అలలు',
          desc: 'నెమ్మదిగా శ్వాస తీసుకోవడానికి తోడ్పడే సముద్ర అలల ధ్వని.',
        },
        'forest-birds': {
          name: 'అడవి పక్షుల స్వరాలు',
          desc: 'ఆకుల సవ్వడి మధ్య దూరంగా వినిపించే పక్షుల ప్రశాంత కూతలు.',
        },
        'flowing-water': {
          name: 'ప్రవహించే నీరు',
          desc: 'చుట్టుపక్కల అలికిడిని తగ్గించే సెలయేటి నీటి గలగలలు.',
        },
        'soft-wind': {
          name: 'మృదువైన గాలి',
          desc: 'సాయంత్రం లేదా నిద్రకు ముందు వినడానికి అనువైన చల్లని గాలి.',
        },
      },
    },
    sleep: {
      title: 'నిద్ర విశ్రాంతి మార్గదర్శనం',
      subtitle:
        'తొందరపడకుండా మనసును మరియు పరిసరాలను ప్రశాంతమైన నిద్రకు సిద్ధం చేసుకునే సౌకర్యవంతమైన అలవాట్లు.',
      imageAlt: 'వెచ్చని దీపం మరియు నక్షత్రాలతో మృదువైన మేఘపు దిండుపై ఉన్న చంద్రవంక 3D చిత్రం',
      cards: [
        {
          id: 'bedtime-relax',
          title: 'నిద్రకు ముందు సౌమ్య విశ్రాంతి',
          points: [
            'రేపటి పనులను రాత్రిపూట తలచుకోకుండా మంచం పక్కన ఒక నోట్‌బుక్‌లో రాసి ఉంచండి.',
            'పాదాల నుండి పై వరకు కండరాలను మెల్లగా వదులు చేస్తూ పరుపుకు శరీర బరువును వదిలేయండి.',
            'వెంటనే నిద్ర రాకపోయినా కళ్ళు మూసుకుని ప్రశాంతంగా విశ్రాంతి తీసుకోవడం కూడా శరీరానికి మేలు చేస్తుంది.',
          ],
        },
        {
          id: 'calm-breath',
          title: 'నిద్రకు ముందు ప్రశాంత శ్వాస',
          points: [
            'నెమ్మదిగా 4 సెకన్ల లోపలికి, 4 సెకన్ల బయటకు శ్వాస తీసుకోండి (లేదా సహజంగా నెమ్మదించనివ్వండి).',
            'నిద్రించడానికి ప్రయత్నించేటప్పుడు శ్వాసను బలవంతంగా ఆపవద్దు లేదా బలంగా పీల్చవద్దు.',
            'శ్వాసలోపలికి బయటకు వెళ్ళేటప్పుడు ఛాతీ లేదా పొట్ట మెల్లగా కదలడాన్ని గమనించండి.',
          ],
        },
        {
          id: 'quiet-env',
          title: 'నిశ్శబ్ద వాతావరణ సూచనలు',
          points: [
            'నిద్రకు 30–60 నిమిషాల ముందు ప్రకాశవంతమైన లైట్లు తగ్గించి తక్కువ వెలుతురు ఉండే దీపాన్ని వాడండి.',
            'గది చల్లగా, శుభ్రంగా మరియు వీలైనంత నిశ్శబ్దంగా ఉండేలా చూసుకోండి.',
            'అనవసరమైన నోటిఫికేషన్‌లను మ్యూట్ చేసి ఫోన్‌ను దిండుకు దూరంగా ఉంచండి.',
          ],
        },
        {
          id: 'routine',
          title: 'సౌకర్యవంతమైన రాత్రి దినచర్య',
          points: [
            'ముఖం కడుక్కొని, వదులుగా సౌకర్యంగా ఉండే దుస్తులు ధరించండి.',
            'ప్రతి రాత్రి ఒక చిన్న ప్రశాంత అలవాటును ఎంచుకోండి: తేలికపాటి పుస్తకం చదవడం, మృదువైన ప్రకృతి శబ్దం వినడం లేదా మెల్లగా సాగదీయడం.',
            'ఒక్క రోజు ఆలస్యమైనా మిమ్మల్ని మీరు నిందించుకోకుండా, దాదాపు ఒకే సమయానికి విశ్రాంతి తీసుకోవడానికి ప్రయత్నించండి.',
          ],
        },
      ],
    },
    safety: {
      badge: 'ముఖ్యమైన ఆరోగ్య మరియు భద్రతా సూచన',
      title: 'సురక్షితంగా మిమ్మల్ని మీరు సంరక్షించుకోండి',
      points: [
        'ఈ మార్గదర్శక సాధనాలు రోజువారీ ఒత్తిడిని తగ్గించుకుని విశ్రాంతి పొందడానికి సహాయపడవచ్చు — ఇవి వైద్య లేదా మానసిక చికిత్సకు ప్రత్యామ్నాయం కావు.',
        'శ్వాసను ఎప్పుడూ బలవంతంగా తీసుకోవద్దు లేదా ఆపవద్దు. ఇక్కడ వేగవంతమైన శ్వాస లేదా కుంభకం (శ్వాసను ఆపడం) పద్ధతులు లేవు.',
        'ఏ సమయంలోనైనా తలతిరగడం, మైకం, ఊపిరి అందకపోవడం లేదా అసౌకర్యం అనిపిస్తే వెంటనే సాధన ఆపి సాధారణ శ్వాసకు తిరిగి రండి.',
        'ఒత్తిడి, విచారం, భయం లేదా నిద్రలేమి సమస్యలు నిరంతరంగా ఉండి రోజువారీ జీవితాన్ని ఇబ్బంది పెడుతుంటే నమ్మకమైన పెద్దలు, కుటుంబ సభ్యులు, ఉపాధ్యాయులు లేదా అర్హత కలిగిన ఆరోగ్య నిపుణులను సంప్రదించండి.',
      ],
    },
  },
};

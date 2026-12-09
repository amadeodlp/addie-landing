export const LINKS = {
  DOWNLOAD_MAC: 'https://github.com/amadeodlp/addie/releases/latest/download/Addie.dmg',
  DOWNLOAD_WIN: 'https://github.com/amadeodlp/addie/releases/latest/download/Addie.Setup.exe',
  DOWNLOAD_PAGE: '/download',
  GITHUB:        'https://github.com/amadeodlp/addie',
  SPONSORS:      'https://github.com/sponsors/amadeodlp',
  RELEASES:      'https://github.com/amadeodlp/addie/releases/latest',
}

export const FEATURES = [
  {
    id: 'natural-language',
    title: 'Talk to your session',
    description: 'Say "the kick sounds muddy below 200Hz" and Addie finds the right EQ band and adjusts it. No menus, no clicking.',
    tag: 'NLP control',
  },
  {
    id: 'device-params',
    title: 'Deep device access',
    description: 'Full control over all native Ableton devices â€” EQ Eight, compressors, reverbs, delays, limiters, Wavetable, Drift, and more.',
    tag: 'Deep integration',
  },
  {
    id: 'composition',
    title: 'Drum patterns & melodies',
    description: 'Generate MIDI clips from description. "Punchy trap hi-hat pattern at 140 BPM with ghost notes." Written directly into your session.',
    tag: 'MIDI generation',
  },
  {
    id: 'arrangement',
    title: 'From loops to a track',
    description: 'Addie builds section variants with their own filter sweeps, fades and send throws, then places them in the Arrangement and marks the sections. "Breakdown at bar 33, drop at 49."',
    tag: 'Arrangement',
  },
  {
    id: 'mix-analysis',
    title: 'Mix diagnosis',
    description: 'Addie reads your entire session â€” EQ curves, compression ratios, routing, sends â€” and tells you what\'s masking what, what\'s missing, what\'s clipping.',
    tag: 'Session analysis',
  },
  {
    id: 'action-confirm',
    title: 'You stay in control',
    description: 'Addie proposes every action before executing. Review the plan, confirm, or reject. No surprise changes. You\'re the producer.',
    tag: 'Human-first',
  },
  {
    id: 'local-first',
    title: 'Your LLM, your rules',
    description: 'You bring your own API key. Tested with Claude Haiku, GPT-4o mini, and DeepSeek â€” anything in that tier or above works well. Addie never sees your data.',
    tag: 'BYOK',
  },
]

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Download & install',
    description: 'Download the Addie app for Mac or Windows and run it. Addie copies its control surface into Ableton\'s MIDI Remote Scripts folder automatically. One click in Preferences to enable. Done in 2 minutes.',
  },
  {
    step: '02',
    title: 'Paste your API key',
    description: 'Grab an API key from OpenAI, Anthropic, DeepSeek, Gemini, or any compatible provider. Claude Haiku, GPT-4o mini, and DeepSeek are a good starting point â€” go bigger for more complex sessions. Addie never stores your key.',
  },
  {
    step: '03',
    title: 'Open your session',
    description: 'Addie reads your full session â€” tracks, devices, parameters, clip layout â€” and holds it all in context before you type a word.',
  },
  {
    step: '04',
    title: 'Talk to it',
    description: 'Type what you hear. "The bass is fighting the kick." "Add a limiter to the master." "Write a 4-bar drum loop with swing." Addie shows you what it\'s going to do, you confirm, it executes.',
  },
]

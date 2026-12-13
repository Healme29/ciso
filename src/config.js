// Edit this file when the contact person or QR group changes.
// Replace public/images/qr/group.png whenever the WeChat group QR is rotated (weekly).
export const CONTACT = {
  name: 'CISO Contact Person',
  phone: '+86 000 0000 0000', // placeholder, diganti nanti
  wechatId: '',
  qr: '/images/wechat-qr.png',
}
export const QR_GROUP = {
  src: '/images/qr/group.png',
  alt: 'Scan to join CISO WeChat support group',
}
export const EMERGENCY = [
  { num: '120', label: 'Ambulance', desc: 'Medical emergency' },
  { num: '110', label: 'Police', desc: 'Public safety / crime' },
  { num: '122', label: 'Traffic Police', desc: 'Traffic accident' },
  { num: '119', label: 'Fire Rescue', desc: 'Fire / rescue' },
]
export const INCIDENTS = ['Traffic accident', 'Medical emergency', 'Other emergency']
export const NEEDS = [
  'Mandarin translator',
  "Can't call 120 myself — please call an ambulance",
  'Accompany me to the hospital',
  'Accompany me to the police',
  'Other (write below)',
]

// Emergency response guidance by category (Brief C)
export const GUIDANCE = {
  'Traffic accident': {
    title: 'Traffic Accident',
    color: '#C0392B',
    steps: [
      { action: 'Check for injuries', detail: 'Move to a safe spot if you can. Do not move seriously injured people unless there is immediate danger.' },
      { action: 'Call 122', detail: 'Report the traffic accident to traffic police. Give your exact location.' },
      { action: 'Call 120', detail: 'If anyone is hurt, call an ambulance immediately.' },
      { action: 'Contact CISO', detail: 'Send a help request through this website so volunteers can accompany you.' },
      { action: 'Wait for authorities', detail: 'Stay at the scene until police arrive. Show the Chinese phrase card below if needed.' },
    ],
  },
  'Medical emergency': {
    title: 'Medical Emergency',
    color: '#B8913A',
    steps: [
      { action: 'Assess the situation', detail: 'Check consciousness and breathing. Do not move the person unless in danger.' },
      { action: 'Call 120', detail: 'Call for an ambulance. State the address clearly and the nature of the emergency.' },
      { action: 'Contact CISO', detail: 'Send a help request so a volunteer can meet you at the hospital.' },
      { action: 'Prepare documents', detail: 'Have passport, insurance, and student ID ready for hospital registration.' },
      { action: 'Communicate with staff', detail: 'Use the Chinese phrase cards below to speak with doctors and nurses.' },
    ],
  },
  'Other emergency': {
    title: 'Other Emergency',
    color: '#0B1F4B',
    steps: [
      { action: 'Stay safe', detail: 'Move away from danger. If there is fire, gas, or building collapse, evacuate first.' },
      { action: 'Call 110', detail: 'Call police for threats, crime, or public safety emergencies.' },
      { action: 'Call 119', detail: 'Call fire rescue for fire, building collapse, or trapped persons.' },
      { action: 'Contact CISO', detail: 'Send a help request with your location and situation.' },
      { action: 'Follow instructions', detail: 'Follow guidance from emergency responders and CISO volunteers.' },
    ],
  },
}

// Chinese communication phrases with English translations (Brief D)
export const PHRASES = [
  {
    category: 'Traffic Accident',
    items: [
      { cn: '请帮我报警，发生了交通事故。', en: 'Please call the police, there has been a traffic accident.' },
      { cn: '有人受伤，需要救护车。', en: 'Someone is injured, we need an ambulance.' },
      { cn: '我是外国留学生，不会说中文。', en: 'I am an international student and I do not speak Chinese.' },
    ],
  },
  {
    category: 'Medical Emergency',
    items: [
      { cn: '请叫救护车，有人病危。', en: 'Please call an ambulance, this is a medical emergency.' },
      { cn: '请带我去最近的医院。', en: 'Please take me to the nearest hospital.' },
      { cn: '我需要翻译。', en: 'I need a translator.' },
    ],
  },
  {
    category: 'General Help',
    items: [
      { cn: '请帮帮我，我遇到紧急情况。', en: 'Please help me, I am in an emergency.' },
      { cn: '请联系我的学校国际办公室。', en: 'Please contact my university international office.' },
      { cn: '我的位置是..., 请过来帮我。', en: 'My location is..., please come help me.' },
    ],
  },
]

// Support network organizations (Brief E)
export const NETWORK = [
  {
    role: 'Foreign Affairs Office',
    desc: 'University office that liaises with local authorities and handles international student matters.',
  },
  {
    role: 'Local Communities',
    desc: 'Neighborhood committees that provide on-the-ground support and local knowledge.',
  },
  {
    role: 'Police Stations',
    desc: 'Local police who respond to accidents, crime, and public safety incidents.',
  },
  {
    role: 'Support Organizations',
    desc: 'Local and international groups that assist foreign nationals in emergencies.',
  },
  {
    role: 'CISO Volunteers',
    desc: 'Student volunteers on call to accompany, translate, and coordinate help off-campus.',
  },
]

// Case documentation (Brief G) — 4 standard cards, replace images/text later
export const CASES = [
  {
    date: 'March 2026',
    title: 'Traffic Accident Support',
    status: 'Resolved',
    image: '/images/cases/case-1.png',
    steps: [
      'E-bike collision injured two students.',
      'Volunteers called police and ambulance.',
      'Accompanied students to hospital and police station.',
    ],
  },
  {
    date: 'October 2026',
    title: 'Overnight Hospital Support',
    status: 'Resolved',
    image: '/images/cases/case-2.png',
    steps: [
      'Hospital transfer for a deep head wound.',
      'Stayed with student through examination and stitches.',
      'Helped with food, medication, and follow-up care.',
    ],
  },
  {
    date: 'February 2026',
    title: 'Late-night Medical Assistance',
    status: 'Resolved',
    image: '/images/cases/case-3.png',
    steps: [
      'Student fell ill after office hours.',
      'CISO volunteer arranged transport to clinic.',
      'Translator supported communication with doctors.',
    ],
  },
  {
    date: 'April 2026',
    title: 'Lost Document Support',
    status: 'Resolved',
    image: '/images/cases/case-4.png',
    steps: [
      'Student lost passport off-campus.',
      'Volunteers accompanied to police station for report.',
      'Coordinated with embassy for replacement.',
    ],
  },
]

// Response statistics (Brief F) — exact figures only, no invented numbers
export const STATS = [
  { value: '39', label: 'Volunteers on call' },
  { value: '19', label: 'Emergency calls received' },
  { value: '13', label: 'Calls after office hours' },
  { value: '18', label: 'Cases resolved' },
]

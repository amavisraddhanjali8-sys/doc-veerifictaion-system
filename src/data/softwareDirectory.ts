import { SoftwareSolution } from '../types';

export const SOFTWARE_SOLUTIONS: SoftwareSolution[] = [
  {
    id: 'procore',
    name: 'Procore',
    tier: 'Tier 1: Enterprise',
    bestFor: 'General contractors, owners, large-scale commercial & civil projects',
    keyFeatures: [
      'Centralized drawing & spec storage',
      'Automated version control & revision history',
      'Submittal & RFI workflow automation',
      'Quality & safety inspection logs',
      'Mobile field application with offline caching'
    ],
    qrIntegration: 'QR codes on manufactured components & print drawing headers; scan to access specs, inspection reports, and quality logs.',
    estimatedCostRange: '$25,000 – $50,000 / year (50 users)',
    badgeColor: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30',
    rating: 4.8
  },
  {
    id: 'acc',
    name: 'Autodesk Construction Cloud (ACC)',
    tier: 'Tier 1: Enterprise',
    bestFor: 'BIM-centric projects, design-build teams, heavy infrastructure',
    keyFeatures: [
      'Direct integration with Revit & Navisworks BIM models',
      'Autodesk Build document management',
      '3D model coordination & issue tracking',
      'Automated approval workflows',
      'DoCheck add-on auto-generates QR codes for folders'
    ],
    qrIntegration: 'DoCheck add-on auto-generates dynamic QR codes on drawings in BIM 360/ACC folders for instant field version validation.',
    estimatedCostRange: '$20,000 – $40,000 / year (50 users)',
    badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
    rating: 4.7
  },
  {
    id: 'aconex',
    name: 'Aconex (Oracle)',
    tier: 'Tier 1: Enterprise',
    bestFor: 'Large EPC, energy, mega infrastructure & international joint ventures',
    keyFeatures: [
      'Structured immutable document register',
      'Neutral platform architecture for multi-party trust',
      'Complex mail & transmittal workflows',
      'Strict unalterable audit trails',
      'Deep enterprise ERP integrations'
    ],
    qrIntegration: 'QR code metadata integration for physical transmittals and document sheet verification across sub-contractor networks.',
    estimatedCostRange: '$30,000 – $60,000 / year (50 users)',
    badgeColor: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30',
    rating: 4.6
  },
  {
    id: 'ineight',
    name: 'InEight Document',
    tier: 'Tier 1: Enterprise',
    bestFor: 'Capital projects, mining, industrial & infrastructure contractors',
    keyFeatures: [
      'Scalable document register with field metadata',
      'Flexible approval process automation',
      'Complete audit history log',
      'Vendor document management',
      'Connected estimate & schedule workflows'
    ],
    qrIntegration: 'Available via API integration; supports document verification workflows on site drawings and material tags.',
    estimatedCostRange: '$22,000 – $45,000 / year (50 users)',
    badgeColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30',
    rating: 4.5
  },
  {
    id: 'bluebeam',
    name: 'Bluebeam Revu',
    tier: 'Tier 2: Mid-Size & Specialty',
    bestFor: 'AEC design teams, estimators & specialty subcontractors needing markup',
    keyFeatures: [
      'Smart PDF markup & measurement tools',
      'Studio Sessions for real-time multi-user review',
      'Document Sets & slip-sheet versioning',
      'Custom visual callouts & punch lists',
      'Integration with Procore & ACC'
    ],
    qrIntegration: 'Direct QR code generation tool built into PDF drawing sheets; links directly to cloud folder or validation endpoint.',
    estimatedCostRange: '$15,000 – $25,000 / year (50 licenses)',
    badgeColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30',
    rating: 4.8
  },
  {
    id: 'projectsight',
    name: 'Trimble ProjectSight',
    tier: 'Tier 2: Mid-Size & Specialty',
    bestFor: 'Growing general contractors seeking affordable enterprise controls',
    keyFeatures: [
      'Centralized drawings, specs, & submittals',
      'Direct Trimble Connect 3D model integration',
      'Site photos & daily logs tracking',
      'Field issue management'
    ],
    qrIntegration: 'Supports QR code stamps on drawings and material tracking tags.',
    estimatedCostRange: '$12,000 – $22,000 / year (50 users)',
    badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    rating: 4.4
  },
  {
    id: 'planradar',
    name: 'PlanRadar',
    tier: 'Tier 2: Mid-Size & Specialty',
    bestFor: 'Small to mid-size GCs, building inspectors & defect management',
    keyFeatures: [
      'Digital defect tracking & pin-on-plan markups',
      'Task management with photo evidence',
      'Custom report generation',
      'Mobile offline drawing viewer'
    ],
    qrIntegration: 'QR code scanning for instant defect ticket location and progress status directly on structural plans.',
    estimatedCostRange: '$8,000 – $18,000 / year (50 users)',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    rating: 4.5
  },
  {
    id: 'docheck',
    name: 'DoCheck',
    tier: 'Tier 3: Niche & Open-Source',
    bestFor: 'Autodesk users needing standalone QR verification extension',
    keyFeatures: [
      'Automatic QR-coding of documents in ACC/BIM 360',
      'Instant mobile browser verification',
      'Zero app install needed for field inspectors',
      'Superseded alert banner on scan'
    ],
    qrIntegration: 'Auto-embeds dynamic QR stickers on PDF title blocks. Scanning immediately displays Green/Red status page.',
    estimatedCostRange: '$2,000 – $5,000 / year',
    badgeColor: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/30',
    rating: 4.9
  },
  {
    id: 'qrsync',
    name: 'QR Sync (Custom Solution)',
    tier: 'Tier 3: Niche & Open-Source',
    bestFor: 'Teams wanting lightweight React/Firebase custom QR document control',
    keyFeatures: [
      'Unique QR code generated per drawing sheet',
      'Instant version validation via smartphone',
      'Custom webhook notifications on drawing superseded',
      'Zero vendor lock-in'
    ],
    qrIntegration: 'Full open API and custom QR generation engine for field drawings and submittal binders.',
    estimatedCostRange: 'Custom / Open-Source (Cloud hosting $300-$1,200/yr)',
    badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    rating: 4.7
  }
];

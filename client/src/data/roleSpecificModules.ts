import { Heart, Stethoscope, FileText, Users, MessageCircle, Clock, Scale, Handshake } from "lucide-react";

export interface RoleModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  clinicianContent: string;
  carerContent: string;
}

export const roleModules: RoleModule[] = [
  {
    id: 1,
    title: "End of Life Care Fundamentals",
    subtitle: "Understanding palliative and end of life care principles",
    description: "Core concepts of palliative care including identification, assessment, and holistic approach to care.",
    icon: Heart,
    clinicianContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">End of Life Care Fundamentals - Clinical Practice</h3>
      
      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-blue-800 mb-2">Definition of End of Life Care (GMC 2010)</h4>
        <p class="text-blue-700 mb-3">
          People are 'approaching the end of life' when they are likely to die within the next 12 months. This includes people whose death is imminent (expected within a few hours or days) and those with:
        </p>
        <ul class="text-blue-700 text-sm space-y-1 ml-4">
          <li>• Advanced, progressive, incurable conditions</li>
          <li>• General frailty and co-existing conditions that mean they are expected to die within 12 months</li>
          <li>• Existing conditions if they are at risk of dying from a sudden acute crisis</li>
          <li>• Life-threatening acute conditions caused by sudden catastrophic events</li>
        </ul>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Gold Standards Framework (GSF) Clinical Assessment</h4>
        <div class="bg-green-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-green-800 mb-2">Three Key Clinical Triggers:</h5>
          <ol class="text-green-700 text-sm space-y-2 ml-4">
            <li><strong>1. The Surprise Question:</strong> "Would you be surprised if this patient were to die in the next few months, weeks, days?"</li>
            <li><strong>2. General Clinical Indicators:</strong> Deterioration, increasing care needs, choice for comfort care</li>
            <li><strong>3. Disease-Specific Prognostic Markers:</strong> Evidence-based clinical indicators per condition</li>
          </ol>
        </div>
        
        <div class="bg-orange-50 p-4 rounded-lg">
          <h5 class="font-semibold text-orange-800 mb-2">Clinical Decision-Making Framework:</h5>
          <ul class="text-orange-700 text-sm space-y-1 ml-4">
            <li>• Systematic prognostic assessment using validated tools</li>
            <li>• Multidisciplinary team discussions and documentation</li>
            <li>• Advanced care planning initiation and review</li>
            <li>• Referral pathways to specialist palliative care services</li>
            <li>• Quality metrics and outcome measurement</li>
          </ul>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Clinical Prognostication and Disease Trajectories</h4>
        <div class="space-y-4">
          <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50">
            <h5 class="font-semibold text-red-800 mb-2">Cancer Trajectory - Clinical Management</h5>
            <div class="text-xs text-red-600 space-y-1">
              <p><strong>Prognostic Indicators:</strong> Performance status (ECOG/Karnofsky), weight loss >10%, disease progression, organ dysfunction</p>
              <p><strong>Clinical Tools:</strong> Palliative Prognostic Score (PaP), Palliative Prognostic Index (PPI)</p>
              <p><strong>Management:</strong> Oncology liaison, symptom control protocols, treatment burden assessment</p>
            </div>
          </div>
          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Organ Failure - Clinical Considerations</h5>
            <div class="text-xs text-orange-600 space-y-1">
              <p><strong>Heart Failure:</strong> NYHA Class IV, repeated admissions, optimal medical therapy</p>
              <p><strong>COPD:</strong> FEV1 <30%, long-term oxygen, frequent exacerbations</p>
              <p><strong>Management:</strong> Specialist heart/lung failure services, advance care planning</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Clinical Leadership and Team Coordination</h4>
        <div class="bg-purple-50 p-4 rounded-lg">
          <h5 class="font-semibold text-purple-800 mb-2">Clinical Responsibilities:</h5>
          <ul class="text-purple-700 text-sm space-y-1 ml-4">
            <li>• Lead multidisciplinary team meetings and care planning</li>
            <li>• Prescribe and monitor complex symptom management regimens</li>
            <li>• Conduct difficult conversations with patients and families</li>
            <li>• Ensure legal and ethical compliance in end-of-life decisions</li>
            <li>• Mentor and support junior colleagues and healthcare teams</li>
            <li>• Liaison with specialist palliative care and other services</li>
          </ul>
        </div>
      </div>
    `,
    carerContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">End of Life Care Fundamentals - Caring Support</h3>
      
      <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-pink-800 mb-2">Understanding End of Life Care</h4>
        <p class="text-pink-700 mb-3">
          End of life care focuses on comfort, dignity, and quality of life when someone is approaching death. As a carer, your role is to provide compassionate support and ensure the person feels safe and cared for.
        </p>
        <p class="text-pink-600 text-sm">
          <strong>Key principle:</strong> Every person deserves to be treated with dignity, respect, and compassion during their final journey.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Recognizing When Someone May Be Approaching End of Life</h4>
        <div class="bg-blue-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-blue-800 mb-2">Changes You Might Notice:</h5>
          <ul class="text-blue-700 text-sm space-y-1 ml-4">
            <li>• Increasing weakness and spending more time sleeping</li>
            <li>• Less interest in food and drink</li>
            <li>• Becoming more withdrawn or confused</li>
            <li>• Breathing changes or increased breathlessness</li>
            <li>• Talking about dying or saying goodbye</li>
          </ul>
        </div>
        
        <div class="bg-yellow-50 p-4 rounded-lg">
          <h5 class="font-semibold text-yellow-800 mb-2">When to Seek Help:</h5>
          <ul class="text-yellow-700 text-sm space-y-1 ml-4">
            <li>• The person appears to be in pain or distress</li>
            <li>• You notice sudden changes in their condition</li>
            <li>• Family members are struggling to cope</li>
            <li>• You feel unsure about how to provide the best care</li>
            <li>• The person asks questions about their condition</li>
          </ul>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Your Important Role as a Carer</h4>
        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Providing Comfort and Dignity</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Help with personal care while maintaining privacy and dignity</li>
              <li>• Ensure the person is comfortable - adjust pillows, lighting, temperature</li>
              <li>• Offer emotional support through listening and gentle presence</li>
              <li>• Respect their wishes and preferences for care</li>
            </ul>
          </div>
          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">Supporting Families</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Provide information about what to expect</li>
              <li>• Encourage family involvement in care when appropriate</li>
              <li>• Offer practical support and guidance</li>
              <li>• Be a calm, reassuring presence during difficult times</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Working as Part of the Care Team</h4>
        <div class="bg-purple-50 p-4 rounded-lg">
          <h5 class="font-semibold text-purple-800 mb-2">Your Contribution Matters:</h5>
          <ul class="text-purple-700 text-sm space-y-1 ml-4">
            <li>• Share observations about the person's comfort and wellbeing</li>
            <li>• Communicate any concerns to healthcare professionals</li>
            <li>• Follow care plans and medication schedules as directed</li>
            <li>• Document changes in condition or new symptoms</li>
            <li>• Support other team members and learn from their expertise</li>
            <li>• Remember that your compassionate care makes a real difference</li>
          </ul>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Taking Care of Yourself</h4>
        <div class="bg-amber-50 p-4 rounded-lg">
          <h5 class="font-semibold text-amber-800 mb-2">Self-Care Strategies:</h5>
          <ul class="text-amber-700 text-sm space-y-1 ml-4">
            <li>• Recognize that caring for someone at end of life can be emotionally challenging</li>
            <li>• Take regular breaks and ask for support when you need it</li>
            <li>• Talk to colleagues, supervisors, or counselors about your feelings</li>
            <li>• Remember that feeling sad or overwhelmed is normal and okay</li>
            <li>• Celebrate the meaningful difference you make in people's lives</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 2,
    title: "Pain Assessment and Management",
    subtitle: "Comprehensive approach to pain in palliative care",
    description: "Understanding pain types, assessment tools, and evidence-based management strategies.",
    icon: Stethoscope,
    clinicianContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Pain Assessment and Management - Clinical Practice</h3>
      
      <div class="bg-red-50 border-l-4 border-red-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-red-800 mb-2">Clinical Pain Assessment Framework</h4>
        <p class="text-red-700 mb-2">
          "Pain is what the patient says hurts" - Comprehensive clinical assessment requires systematic evaluation of physical, psychological, social, and spiritual dimensions.
        </p>
        <p class="text-red-600 text-sm">
          <strong>Clinical Responsibility:</strong> Prescribe appropriate analgesics, monitor efficacy, manage side effects, and adjust treatment plans based on evidence-based protocols.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">WHO Analgesic Ladder - Prescribing Guidelines</h4>
        <div class="bg-gray-100 p-4 rounded-lg mb-4">
          <p class="text-gray-800 font-medium text-sm mb-2">Clinical Prescribing Principles: "By the clock, By the mouth, By the ladder"</p>
          <ul class="text-gray-700 text-xs space-y-1 ml-4">
            <li>• Regular dosing schedules prevent breakthrough pain</li>
            <li>• Oral route preferred when swallowing is possible</li>
            <li>• Systematic progression with appropriate dose titration</li>
            <li>• Consider adjuvant analgesics at any step when clinically indicated</li>
          </ul>
        </div>

        <div class="grid md:grid-cols-3 gap-4 mb-4">
          <div class="bg-green-50 p-4 rounded-lg border-2 border-green-300">
            <h5 class="font-semibold text-green-800">Step 1: Mild Pain (0-3/10)</h5>
            <div class="text-xs text-green-600 space-y-1">
              <p><strong>Paracetamol:</strong> 1g QDS (max 4g/24h) - hepatotoxicity risk</p>
              <p><strong>NSAIDs:</strong> Ibuprofen 400mg TDS, Diclofenac 50mg TDS</p>
              <p><strong>Contraindications:</strong> Renal impairment, GI bleeding, cardiovascular disease</p>
              <p><strong>Monitoring:</strong> Renal function, gastric protection if high risk</p>
            </div>
          </div>
          <div class="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-300">
            <h5 class="font-semibold text-yellow-800">Step 2: Moderate Pain (4-6/10)</h5>
            <div class="text-xs text-yellow-600 space-y-1">
              <p><strong>Codeine:</strong> 30-60mg QDS (max 240mg/24h)</p>
              <p><strong>Tramadol:</strong> 50-100mg QDS (max 400mg/24h)</p>
              <p><strong>Clinical Note:</strong> Consider direct progression to Step 3 for cancer pain</p>
              <p><strong>Side Effects:</strong> Constipation (universal), nausea, drowsiness</p>
            </div>
          </div>
          <div class="bg-red-50 p-4 rounded-lg border-2 border-red-300">
            <h5 class="font-semibold text-red-800">Step 3: Severe Pain (7-10/10)</h5>
            <div class="text-xs text-red-600 space-y-1">
              <p><strong>Morphine:</strong> First-line strong opioid, titrate to effect</p>
              <p><strong>Starting Dose:</strong> 2.5-5mg 4-hourly + PRN for opioid-naive</p>
              <p><strong>Conversion:</strong> Codeine 240mg = Morphine 24mg daily</p>
              <p><strong>Alternatives:</strong> Oxycodone, fentanyl patches (specialist use)</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Morphine Prescribing Protocol</h4>
        <div class="space-y-4">
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Initial Prescribing Guidelines</h5>
            <div class="text-sm text-blue-700 space-y-2">
              <p><strong>Opioid-naive patients:</strong> Morphine 2.5-5mg PO 4-hourly + same dose PRN</p>
              <p><strong>Elderly/frail:</strong> Start 1.25-2.5mg, careful titration every 24-48 hours</p>
              <p><strong>Renal impairment:</strong> Reduce dose by 50%, consider oxycodone alternative</p>
              <p><strong>Hepatic impairment:</strong> Reduce dose, monitor for accumulation</p>
            </div>
          </div>

          <div class="bg-orange-50 p-4 rounded-lg">
            <h5 class="font-semibold text-orange-800 mb-2">Dose Titration Protocol</h5>
            <div class="text-sm text-orange-700 space-y-2">
              <p><strong>Review frequency:</strong> Daily assessment until pain controlled</p>
              <p><strong>Dose increments:</strong> 33-50% increase maximum every 24 hours</p>
              <p><strong>PRN usage:</strong> ≥2 doses/day indicates need for background dose increase</p>
              <p><strong>Breakthrough calculation:</strong> 1/10 to 1/6 of total 24-hour dose</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Neuropathic Pain - Specialist Prescribing</h4>
        <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
          <h5 class="font-semibold text-purple-800 mb-2">First-Line Agents (NICE Guidelines)</h5>
          <div class="text-sm text-purple-700 space-y-2">
            <p><strong>Gabapentin:</strong> Start 300mg ON, titrate to 300mg TDS, max 3.6g daily</p>
            <p><strong>Pregabalin:</strong> Start 75mg BD, increase to 150-300mg BD</p>
            <p><strong>Amitriptyline:</strong> Start 10mg ON, increase to 75mg (max for neuropathic pain)</p>
            <p><strong>Duloxetine:</strong> 60mg daily (licensed for diabetic neuropathy)</p>
            <div class="text-xs text-purple-600 mt-2">
              <p><strong>Monitoring:</strong> Renal function (gabapentin/pregabalin), ECG (amitriptyline), liver function (duloxetine)</p>
            </div>
          </div>
        </div>
      </div>
    `,
    carerContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Pain Assessment and Management - Caring Support</h3>
      
      <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-pink-800 mb-2">Understanding Pain in End of Life Care</h4>
        <p class="text-pink-700 mb-2">
          Pain is very personal - each person experiences it differently. Your role is to watch for signs of pain, communicate with healthcare professionals, and provide comfort measures that help.
        </p>
        <p class="text-pink-600 text-sm">
          <strong>Remember:</strong> You don't need to be a medical expert to help someone feel more comfortable and less alone with their pain.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Recognizing Signs of Pain</h4>
        <div class="space-y-4">
          <div class="bg-red-50 p-4 rounded-lg">
            <h5 class="font-semibold text-red-800 mb-2">What to Watch For:</h5>
            <div class="grid md:grid-cols-2 gap-4 text-sm text-red-700">
              <div>
                <p><strong>Physical Signs:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Grimacing or frowning</li>
                  <li>• Moaning or crying out</li>
                  <li>• Restlessness or agitation</li>
                  <li>• Guarding or protecting parts of body</li>
                  <li>• Changes in breathing pattern</li>
                </ul>
              </div>
              <div>
                <p><strong>Behavioral Changes:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Becoming withdrawn or quiet</li>
                  <li>• Refusing food or drinks</li>
                  <li>• Difficulty sleeping</li>
                  <li>• Not wanting to move or be touched</li>
                  <li>• Asking for help more often</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Communication is Key:</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Ask simple questions: "Are you comfortable?" "Does anything hurt?"</li>
              <li>• Listen to what the person tells you about their pain</li>
              <li>• Let them describe pain in their own words</li>
              <li>• Report any changes to the healthcare team immediately</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Comfort Measures You Can Provide</h4>
        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Positioning and Environment</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Help find comfortable positions using pillows and supports</li>
              <li>• Ensure room temperature is comfortable</li>
              <li>• Reduce noise and bright lights if they cause discomfort</li>
              <li>• Keep favorite items or photos nearby for comfort</li>
            </ul>
          </div>

          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Gentle Touch and Presence</h5>
            <ul class="text-purple-700 text-sm space-y-1 ml-4">
              <li>• Offer gentle hand holding or light massage if the person enjoys it</li>
              <li>• Be present - sometimes just sitting quietly nearby helps</li>
              <li>• Speak in calm, soothing tones</li>
              <li>• Respect if someone doesn't want to be touched</li>
            </ul>
          </div>

          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Distraction and Relaxation</h5>
            <ul class="text-orange-700 text-sm space-y-1 ml-4">
              <li>• Play gentle music or read aloud if the person enjoys it</li>
              <li>• Encourage slow, deep breathing when appropriate</li>
              <li>• Offer activities they find calming (looking at photos, listening to stories)</li>
              <li>• Help with relaxation techniques they've used before</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Supporting Medication Management</h4>
        <div class="bg-yellow-50 p-4 rounded-lg">
          <h5 class="font-semibold text-yellow-800 mb-2">Your Role in Pain Relief:</h5>
          <ul class="text-yellow-700 text-sm space-y-1 ml-4">
            <li>• Follow medication schedules exactly as prescribed</li>
            <li>• Report if someone seems to be in pain despite medication</li>
            <li>• Watch for side effects like nausea, drowsiness, or constipation</li>
            <li>• Never change doses or timing without healthcare professional guidance</li>
            <li>• Help with non-medication comfort measures alongside prescribed treatments</li>
            <li>• Document when pain relief medications are given and their effects</li>
          </ul>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">When to Seek Help Immediately</h4>
        <div class="bg-red-50 border-2 border-red-400 p-4 rounded-lg">
          <h5 class="font-semibold text-red-800 mb-2">Call Healthcare Team If:</h5>
          <ul class="text-red-700 text-sm space-y-1 ml-4">
            <li>• Pain seems sudden or much worse than before</li>
            <li>• Person is crying, moaning, or very distressed</li>
            <li>• Regular pain medication doesn't seem to be working</li>
            <li>• You notice new types of pain or discomfort</li>
            <li>• Person cannot be comforted despite your best efforts</li>
            <li>• Family members are very worried about pain levels</li>
          </ul>
        </div>
      </div>
    `
  }
  // I'll add the remaining 6 modules with role-specific content in subsequent calls
];
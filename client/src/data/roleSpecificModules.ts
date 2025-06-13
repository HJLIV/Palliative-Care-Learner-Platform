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
            <li>• Recognise that caring for someone at end of life can be emotionally challenging</li>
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
  },
  {
    id: 3,
    title: "Advance Care Planning",
    subtitle: "Planning for future care decisions",
    description: "Understanding advance care planning, advance directives, and decision-making frameworks.",
    icon: FileText,
    clinicianContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Advance Care Planning - Clinical Leadership</h3>
      
      <div class="bg-green-50 border-l-4 border-green-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-green-800 mb-2">Clinical Responsibilities in ACP</h4>
        <p class="text-green-700 mb-2">
          As a healthcare professional, you have legal and ethical duties to initiate, facilitate, and document advance care planning discussions with patients and families.
        </p>
        <p class="text-green-600 text-sm">
          <strong>Legal Framework:</strong> Mental Capacity Act 2005, Adults with Incapacity Act (Scotland), Human Rights Act 1998
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Mental Capacity Assessment Framework</h4>
        <div class="bg-blue-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-blue-800 mb-2">Five Statutory Principles (Mental Capacity Act 2005)</h5>
          <ol class="text-blue-700 text-sm space-y-2 ml-4">
            <li><strong>1. Presumption of capacity:</strong> Adult has capacity unless proven otherwise</li>
            <li><strong>2. Maximise decision-making:</strong> Support person to make their own decisions</li>
            <li><strong>3. Unwise decisions:</strong> Person has right to make decisions others consider unwise</li>
            <li><strong>4. Best interests:</strong> Decisions for incapacitous person must be in their best interests</li>
            <li><strong>5. Least restrictive:</strong> Consider less restrictive alternatives</li>
          </ol>
        </div>
        
        <div class="bg-orange-50 p-4 rounded-lg">
          <h5 class="font-semibold text-orange-800 mb-2">Clinical Capacity Assessment (Two-Stage Test)</h5>
          <div class="text-orange-700 text-sm space-y-2">
            <p><strong>Stage 1 - Impairment Test:</strong> Disturbance/impairment of mind/brain (permanent/temporary)</p>
            <p><strong>Stage 2 - Functional Test:</strong> Unable to make decision because of impairment</p>
            <div class="ml-4 space-y-1 text-xs">
              <p>• Understand information relevant to decision</p>
              <p>• Retain information long enough to make decision</p>
              <p>• Use/weigh information as part of decision-making</p>
              <p>• Communicate decision (any means)</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Advance Directives and Legal Documents</h4>
        <div class="space-y-4">
          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Advance Decision to Refuse Treatment (ADRT)</h5>
            <div class="text-purple-700 text-sm space-y-2">
              <p><strong>Legal Status:</strong> Legally binding if valid and applicable</p>
              <p><strong>Requirements:</strong> Specific treatment, specific circumstances, person with capacity</p>
              <p><strong>Life-sustaining treatment:</strong> Must be in writing, signed, witnessed</p>
              <div class="text-xs space-y-1">
                <p><strong>Clinical validation:</strong> Check validity (not withdrawn/superseded), applicability (circumstances/treatment match)</p>
                <p><strong>Documentation:</strong> Record assessment, decision-making process, outcome</p>
              </div>
            </div>
          </div>

          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Lasting Power of Attorney (LPA)</h5>
            <div class="text-green-700 text-sm space-y-2">
              <p><strong>Health and Welfare LPA:</strong> Makes decisions about care, treatment, accommodation</p>
              <p><strong>Life-sustaining treatment:</strong> Only if specifically authorised in LPA</p>
              <p><strong>Clinical verification:</strong> Check registration with OPG, scope of authority, attorney's identity</p>
              <div class="text-xs space-y-1">
                <p><strong>Best interests decisions:</strong> Attorney must consider person's past/present wishes, beliefs, values</p>
                <p><strong>Professional responsibility:</strong> Support attorney, provide clinical information, document decisions</p>
              </div>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Court-Appointed Deputies and IMCA</h5>
            <div class="text-sm space-y-1">
              <p><strong>Court Deputy:</strong> Similar powers to LPA attorney, appointed by Court of Protection</p>
              <p><strong>IMCA (Independent Mental Capacity Advocate):</strong> Required for serious medical treatment decisions if no family/friends</p>
              <p><strong>Clinical duty:</strong> Identify need for IMCA, make referral, work with advocate</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Clinical ACP Conversation Framework</h4>
        <div class="bg-yellow-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-yellow-800 mb-2">Structured Approach to ACP Discussions</h5>
          <div class="text-yellow-700 text-sm space-y-2">
            <p><strong>1. Preparation:</strong> Review medical history, prognosis, treatment options</p>
            <p><strong>2. Setting:</strong> Private space, adequate time, appropriate attendees</p>
            <p><strong>3. Information sharing:</strong> Diagnosis, prognosis, treatment options, likely outcomes</p>
            <p><strong>4. Exploration:</strong> Values, goals, fears, previous experiences</p>
            <p><strong>5. Planning:</strong> Specific preferences for future scenarios</p>
            <p><strong>6. Documentation:</strong> Clear, detailed, accessible records</p>
            <p><strong>7. Review:</strong> Regular updates as condition/preferences change</p>
          </div>
        </div>

        <div class="bg-red-50 p-4 rounded-lg">
          <h5 class="font-semibold text-red-800 mb-2">Difficult Conversations - Clinical Skills</h5>
          <ul class="text-red-700 text-sm space-y-1 ml-4">
            <li>• Use prognostic frameworks (surprise question, NECPAL, SPICT)</li>
            <li>• Employ breaking bad news protocols (SPIKES, GUIDE)</li>
            <li>• Address denial, anger, bargaining, depression as normal responses</li>
            <li>• Manage family disagreements through mediation and legal frameworks</li>
            <li>• Document capacity assessments and best interests decisions clearly</li>
            <li>• Know when to seek second opinions, ethics committee input, or legal advice</li>
          </ul>
        </div>
      </div>
    `,
    carerContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Advance Care Planning - Supporting Choices</h3>
      
      <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-pink-800 mb-2">Understanding Advance Care Planning</h4>
        <p class="text-pink-700 mb-2">
          Advance care planning helps people think about and share their wishes for future care. Your role is to support people in expressing their preferences and ensure their wishes are respected.
        </p>
        <p class="text-pink-600 text-sm">
          <strong>Key principle:</strong> Everyone has the right to make decisions about their own care, and these wishes should guide all care decisions.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">What Advance Care Planning Involves</h4>
        <div class="space-y-4">
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Types of Decisions People Might Want to Make</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Where they would like to be cared for (home, hospital, care home)</li>
              <li>• What treatments they would or wouldn't want</li>
              <li>• Who they want to make decisions if they can't</li>
              <li>• What's important to them in their daily care</li>
              <li>• Spiritual or religious preferences</li>
              <li>• How they want to be remembered</li>
            </ul>
          </div>

          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800 mb-2">Why These Conversations Matter</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Helps people feel in control of their care</li>
              <li>• Reduces anxiety about the future</li>
              <li>• Helps families understand what their loved one wants</li>
              <li>• Guides healthcare teams in providing the right care</li>
              <li>• Prevents unwanted treatments or interventions</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Supporting People Through These Conversations</h4>
        <div class="space-y-4">
          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Creating a Safe Space for Discussion</h5>
            <ul class="text-purple-700 text-sm space-y-1 ml-4">
              <li>• Choose a quiet, private time when the person feels comfortable</li>
              <li>• Listen without judgment to what they share</li>
              <li>• Let them know that their feelings and wishes are valid</li>
              <li>• Reassure them that they can change their mind at any time</li>
              <li>• Don't pressure them to make decisions before they're ready</li>
            </ul>
          </div>

          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Helpful Questions to Ask</h5>
            <ul class="text-orange-700 text-sm space-y-1 ml-4">
              <li>• "What's most important to you in your care?"</li>
              <li>• "Are there things you definitely wouldn't want?"</li>
              <li>• "Where would you feel most comfortable?"</li>
              <li>• "Who would you want involved in decisions about your care?"</li>
              <li>• "Are there special things that bring you comfort?"</li>
            </ul>
          </div>

          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">When Someone Finds It Difficult</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Acknowledge that these conversations can be hard</li>
              <li>• Let them know they don't have to decide everything at once</li>
              <li>• Offer to include family members if that would help</li>
              <li>• Suggest they might want to talk to a chaplain or counselor</li>
              <li>• Reassure them that healthcare professionals are there to help</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Supporting Families in Understanding</h4>
        <div class="bg-yellow-50 p-4 rounded-lg">
          <h5 class="font-semibold text-yellow-800 mb-2">Helping Family Members</h5>
          <ul class="text-yellow-700 text-sm space-y-1 ml-4">
            <li>• Encourage them to listen to their loved one's wishes without arguing</li>
            <li>• Help them understand that respecting wishes shows love and care</li>
            <li>• Explain that planning ahead can actually reduce stress later</li>
            <li>• Support them in having their own feelings about the situation</li>
            <li>• Connect them with healthcare professionals for medical questions</li>
            <li>• Remind them that they can get support for themselves too</li>
          </ul>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Documenting and Sharing Wishes</h4>
        <div class="space-y-4">
          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800 mb-2">Your Role in Recording Preferences</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Write down what the person tells you about their wishes</li>
              <li>• Make sure care plans reflect their preferences</li>
              <li>• Share important information with the healthcare team</li>
              <li>• Help ensure all staff know about any special requests</li>
              <li>• Update records when preferences change</li>
            </ul>
          </div>

          <div class="bg-red-50 p-4 rounded-lg">
            <h5 class="font-semibold text-red-800 mb-2">When to Get Professional Help</h5>
            <ul class="text-red-700 text-sm space-y-1 ml-4">
              <li>• Person wants to make formal legal documents</li>
              <li>• Family members strongly disagree with the person's wishes</li>
              <li>• You're unsure if someone can make their own decisions</li>
              <li>• Person asks about specific medical treatments</li>
              <li>• There are complex family or legal situations</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Ongoing Support Throughout the Process</h4>
        <div class="bg-purple-50 p-4 rounded-lg">
          <h5 class="font-semibold text-purple-800 mb-2">Continuing to Provide Comfort</h5>
          <ul class="text-purple-700 text-sm space-y-1 ml-4">
            <li>• Remember that preferences might change as illness progresses</li>
            <li>• Continue to check in about comfort and wishes</li>
            <li>• Advocate for the person's stated preferences with other team members</li>
            <li>• Provide emotional support as they process their decisions</li>
            <li>• Help maintain dignity and respect throughout their care journey</li>
            <li>• Celebrate their courage in planning for their future care</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 4,
    title: "Symptom Management",
    subtitle: "Managing common symptoms in palliative care", 
    description: "Comprehensive approach to managing nausea, breathlessness, constipation, and other common symptoms.",
    icon: Users,
    clinicianContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Advanced Symptom Management - Clinical Protocols</h3>
      
      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-blue-800 mb-2">Clinical Symptom Management Framework</h4>
        <p class="text-blue-700 mb-2">
          Evidence-based symptom management requires systematic assessment, mechanism-based treatment selection, regular monitoring, and dose optimisation based on clinical response.
        </p>
        <p class="text-blue-600 text-sm">
          <strong>Clinical responsibility:</strong> Prescribe appropriate medications, monitor efficacy and adverse effects, adjust treatment regimens, and coordinate specialist input when required.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Nausea and Vomiting - Pathway-Based Prescribing</h4>
        <div class="bg-yellow-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-yellow-800 mb-2">Neuropharmacological Pathways</h5>
          <div class="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
            <div>
              <p><strong>Chemoreceptor Trigger Zone (CTZ):</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• D2 receptors: Haloperidol 1.5-3mg daily</li>
                <li>• 5HT3 receptors: Ondansetron 4-8mg TDS</li>
                <li>• Causes: Drugs, toxins, metabolic disturbances</li>
              </ul>
            </div>
            <div>
              <p><strong>Gastric Stasis/Motility:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Prokinetic: Metoclopramide 10mg TDS (max 5 days)</li>
                <li>• Alternative: Domperidone 10mg TDS</li>
                <li>• Causes: Opioids, autonomic dysfunction</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">First-Line Prescribing by Mechanism</h5>
            <div class="text-sm space-y-3">
              <div>
                <p><strong>Haloperidol 1.5-3mg ON PO/SC:</strong></p>
                <ul class="text-green-700 text-xs ml-4 space-y-1">
                  <li>• D2 antagonist selective for CTZ</li>
                  <li>• Minimal sedation, low extrapyramidal effects</li>
                  <li>• Drug-induced, metabolic, toxic causes</li>
                  <li>• Monitor: QTc interval if cardiac risk factors</li>
                </ul>
              </div>
              <div>
                <p><strong>Metoclopramide 10mg TDS PO/SC:</strong></p>
                <ul class="text-green-700 text-xs ml-4 space-y-1">
                  <li>• D2 antagonist + prokinetic effects</li>
                  <li>• Contraindicated: Bowel obstruction, GI bleeding</li>
                  <li>• Risk: Tardive dyskinesia (limit to 5 days continuous)</li>
                  <li>• Reduce dose in elderly, renal impairment</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Second-Line and Specialist Prescribing</h5>
            <div class="text-sm space-y-2">
              <p><strong>Levomepromazine 6.25-12.5mg SC/24h:</strong> Broad-spectrum, multiple receptors, sedating (useful for terminal agitation)</p>
              <p><strong>Cyclizine 50mg TDS PO/SC:</strong> H1 + anticholinergic, bowel obstruction, avoid in heart failure</p>
              <p><strong>Dexamethasone 4-8mg daily:</strong> Raised ICP, bowel obstruction, post-chemotherapy</p>
              <p><strong>Aprepitant/Netupitant:</strong> NK1 antagonists for delayed chemotherapy-induced nausea</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Breathlessness - Evidence-Based Management</h4>
        <div class="space-y-4">
          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Pharmacological Interventions</h5>
            <div class="text-sm text-purple-700 space-y-3">
              <div>
                <p><strong>Opioids (Level 1 Evidence):</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• <strong>Morphine 2.5-5mg PO 4-hourly PRN</strong> for opioid-naive patients</li>
                  <li>• If on opioids: 25% of 4-hourly dose as starting PRN dose</li>
                  <li>• Mechanism: Central respiratory centres, anxiety reduction</li>
                  <li>• Cochrane review: Significant benefit vs placebo</li>
                  <li>• Consider regular dosing if PRN requirements >2 doses daily</li>
                </ul>
              </div>
              <div>
                <p><strong>Benzodiazepines (anxiety component):</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• <strong>Lorazepam 0.5-1mg PRN</strong> for acute anxiety with breathlessness</li>
                  <li>• Short half-life, less accumulation in elderly</li>
                  <li>• Avoid long-term regular use without clear indication</li>
                  <li>• Midazolam 2.5-5mg SC for acute severe episodes</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Oxygen Therapy - Clinical Guidelines</h5>
            <div class="text-sm space-y-2">
              <p><strong>Evidence base:</strong> Oxygen only beneficial if hypoxic (SaO2 <90%)</p>
              <p><strong>BTS Guidelines:</strong> No symptomatic benefit in non-hypoxic breathlessness</p>
              <p><strong>Alternative:</strong> Room air via nasal cannula may provide psychological benefit</p>
              <p><strong>Assessment:</strong> Pulse oximetry, ABG if indicated, assess functional impact</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Specialist Interventions</h5>
            <div class="text-sm space-y-1">
              <p><strong>Bronchodilators:</strong> Trial in COPD/asthma even if advanced disease</p>
              <p><strong>Corticosteroids:</strong> Lymphangitis carcinomatosa, COPD exacerbation</p>
              <p><strong>Anxiolytics:</strong> For panic/anxiety component - specialist assessment</p>
              <p><strong>Pleural procedures:</strong> Drainage for effusion, pleurodesis if recurrent</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Constipation - Prophylaxis and Management</h4>
        <div class="bg-red-50 border-l-4 border-red-600 p-4 mb-4">
          <h5 class="font-semibold text-red-800 mb-2">Opioid-Induced Constipation (OIC)</h5>
          <p class="text-red-700 text-sm mb-2">
            <strong>Universal prophylaxis required:</strong> All patients on opioids should receive prophylactic laxatives as OIC develops in >90% of patients and tolerance does not occur.
          </p>
          <p class="text-red-600 text-xs">
            Mechanism: μ-opioid receptors in myenteric plexus reduce motility, increase fluid absorption, increase anal sphincter tone.
          </p>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">First-Line Laxative Prescribing</h5>
            <div class="text-sm text-green-700 space-y-3">
              <div>
                <p><strong>Combination Approach (Recommended):</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• <strong>Senna 15mg BD</strong> + <strong>Docusate 100mg BD</strong></li>
                  <li>• Stimulant + softener addresses multiple mechanisms</li>
                  <li>• Start with opioid initiation, not when constipation established</li>
                  <li>• Titrate both agents based on response</li>
                </ul>
              </div>
              <div>
                <p><strong>Alternative Combinations:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Co-danthramer (stimulant + softener) - carcinogenic, end-of-life only</li>
                  <li>• Movicol 1-3 sachets daily (macrogol - osmotic + electrolytes)</li>
                  <li>• Lactulose 15ml BD (osmotic) - less well tolerated, flatulence</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Refractory Constipation - Specialist Management</h5>
            <div class="text-sm space-y-2">
              <p><strong>Methylnaltrexone (Relistor):</strong> Peripheral μ-opioid antagonist, 8-12mg SC alternate days</p>
              <p><strong>Naloxegol:</strong> Oral peripheral opioid antagonist, 25mg daily</p>
              <p><strong>Lubiprostone:</strong> Chloride channel activator, specialist use</p>
              <p><strong>Assessment requirements:</strong> Rectal examination, exclude obstruction, imaging if indicated</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Complex Symptom Syndromes</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Malignant Bowel Obstruction</h5>
            <div class="text-sm space-y-1">
              <p><strong>Clinical presentation:</strong> Colicky pain, vomiting, absolute constipation, distension</p>
              <p><strong>Conservative management:</strong> Cyclizine 50mg TDS, hyoscine butylbromide 20mg QDS, dexamethasone 8mg daily</p>
              <p><strong>Avoid:</strong> Stimulant laxatives, prokinetics, nasogastric suction (unless short-term palliation)</p>
              <p><strong>Specialist input:</strong> Consider venting gastrostomy, octreotide for high-output secretions</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Delirium and Agitation</h5>
            <div class="text-sm space-y-1">
              <p><strong>Assessment:</strong> CAM (Confusion Assessment Method), identify precipitants</p>
              <p><strong>First-line:</strong> Haloperidol 0.5-2mg PO/SC (avoid in Lewy body dementia)</p>
              <p><strong>Alternatives:</strong> Olanzapine 2.5-5mg (less EPS), quetiapine 12.5-25mg</p>
              <p><strong>Avoid:</strong> Benzodiazepines except alcohol/benzodiazepine withdrawal</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Cachexia and Anorexia</h5>
            <div class="text-sm space-y-1">
              <p><strong>Pathophysiology:</strong> Inflammatory cytokines, metabolic abnormalities, reduced intake</p>
              <p><strong>Appetite stimulants:</strong> Megestrol acetate 160-800mg daily, dexamethasone 2-4mg daily</p>
              <p><strong>Realistic goals:</strong> Comfort with eating, family support, avoid aggressive nutrition</p>
              <p><strong>Contraindications:</strong> Artificial feeding generally not appropriate in advanced cancer</p>
            </div>
          </div>
        </div>
      </div>
    `,
    carerContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Symptom Management - Providing Comfort and Support</h3>
      
      <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-pink-800 mb-2">Your Important Role in Symptom Management</h4>
        <p class="text-pink-700 mb-2">
          As a carer, you're often the first to notice when someone is uncomfortable. Your observations and comfort measures can make a real difference to how someone feels.
        </p>
        <p class="text-pink-600 text-sm">
          <strong>Remember:</strong> You don't need medical training to provide meaningful comfort and support. Your caring presence and attention to detail matter enormously.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Nausea and Sickness - How You Can Help</h4>
        <div class="space-y-4">
          <div class="bg-yellow-50 p-4 rounded-lg">
            <h5 class="font-semibold text-yellow-800 mb-2">Recognizing Nausea and Sickness</h5>
            <ul class="text-yellow-700 text-sm space-y-1 ml-4">
              <li>• Person looks pale or green around the gills</li>
              <li>• Complaints of feeling sick or queasy</li>
              <li>• Not wanting to eat or drink</li>
              <li>• Swallowing frequently or looking uncomfortable</li>
              <li>• Asking for a bowl or showing signs of wanting to be sick</li>
            </ul>
          </div>

          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Comfort Measures You Can Provide</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Keep the person's head elevated when lying down</li>
              <li>• Offer small sips of water or ice chips if they can manage</li>
              <li>• Provide fresh air or a gentle breeze from a fan</li>
              <li>• Remove strong smells from the room (food, perfumes, cleaning products)</li>
              <li>• Keep a bowl nearby in case they need to be sick</li>
              <li>• Offer mouth care after vomiting - gentle rinse with water</li>
            </ul>
          </div>

          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">When to Contact Healthcare Team</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Person is being sick frequently (more than twice in a few hours)</li>
              <li>• They can't keep down water or medications</li>
              <li>• They seem very uncomfortable despite comfort measures</li>
              <li>• Anti-sickness medication doesn't seem to be working</li>
              <li>• You notice blood in the vomit</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Breathing Difficulties - Supporting Comfort</h4>
        <div class="space-y-4">
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Signs Someone May Be Struggling to Breathe</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Breathing faster or more shallowly than usual</li>
              <li>• Using extra muscles to breathe (shoulders moving up and down)</li>
              <li>• Looking anxious or panicked about breathing</li>
              <li>• Saying they feel short of breath or can't catch their breath</li>
              <li>• Lips or fingernails looking blue or grey</li>
            </ul>
          </div>

          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Immediate Comfort Measures</h5>
            <ul class="text-purple-700 text-sm space-y-1 ml-4">
              <li>• Help them sit upright or in their most comfortable position</li>
              <li>• Open windows or use a fan to create air movement</li>
              <li>• Stay calm and speak in a reassuring voice</li>
              <li>• Encourage slow, gentle breathing if they're panicking</li>
              <li>• Remove any tight clothing around the neck or chest</li>
              <li>• Clear the room of other people if it feels crowded</li>
            </ul>
          </div>

          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Longer-term Support</h5>
            <ul class="text-orange-700 text-sm space-y-1 ml-4">
              <li>• Learn what positions help them breathe more easily</li>
              <li>• Plan activities for times when breathing is easier</li>
              <li>• Have rescue medications easily available as prescribed</li>
              <li>• Know who to call for help and keep numbers handy</li>
              <li>• Help them avoid things that make breathing worse (smoke, strong smells)</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Constipation - Prevention and Comfort</h4>
        <div class="bg-red-50 border-l-4 border-red-600 p-4 mb-4">
          <h5 class="font-semibold text-red-800 mb-2">Why Constipation is Common</h5>
          <p class="text-red-700 text-sm mb-2">
            Many people receiving palliative care become constipated because of medications (especially pain relievers), reduced activity, eating less, or the illness itself.
          </p>
          <p class="text-red-600 text-xs">
            Prevention is much easier than treating established constipation, so it's important to take steps early.
          </p>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Supporting Bowel Health</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Encourage fluids if the person can manage them</li>
              <li>• Offer foods they enjoy that might help (prunes, fiber if appropriate)</li>
              <li>• Support gentle movement or position changes if possible</li>
              <li>• Provide privacy and dignity for toilet visits</li>
              <li>• Keep track of when bowel movements occur</li>
              <li>• Make sure prescribed laxatives are taken as directed</li>
            </ul>
          </div>

          <div class="border-2 border-yellow-200 rounded-lg p-4 bg-yellow-50">
            <h5 class="font-semibold text-yellow-800 mb-2">Signs That Help is Needed</h5>
            <ul class="text-yellow-700 text-sm space-y-1 ml-4">
              <li>• No bowel movement for 3 or more days</li>
              <li>• Person complains of feeling bloated or uncomfortable</li>
              <li>• Abdominal pain or cramping</li>
              <li>• Feeling sick or loss of appetite</li>
              <li>• Only passing small, hard pieces</li>
              <li>• Person seems distressed about not being able to go</li>
            </ul>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Providing Dignity and Comfort</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li>• Ensure privacy during toilet visits</li>
              <li>• Don't rush or pressure the person</li>
              <li>• Have supplies ready (wipes, clean clothes if needed)</li>
              <li>• Provide emotional support - constipation can be embarrassing</li>
              <li>• Communicate sensitively with healthcare team about bowel patterns</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Other Common Symptoms</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Mouth Problems</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li><strong>Dry mouth:</strong> Offer frequent small sips, ice chips, mouth sprays</li>
              <li><strong>Sore mouth:</strong> Gentle mouth care, avoid spicy or acidic foods</li>
              <li><strong>Bad taste:</strong> Gentle mouth rinses, offer foods they find appealing</li>
              <li><strong>Call for help if:</strong> White patches, bleeding, severe pain</li>
            </ul>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Tiredness and Weakness</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li><strong>Support energy:</strong> Plan activities for when person feels strongest</li>
              <li><strong>Encourage rest:</strong> Don't feel guilty about sleeping during the day</li>
              <li><strong>Adapt activities:</strong> Break tasks into smaller parts</li>
              <li><strong>Emotional support:</strong> Acknowledge frustration about reduced energy</li>
            </ul>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibant text-gray-800 mb-2">Confusion or Restlessness</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li><strong>Create calm environment:</strong> Reduce noise, maintain familiar routines</li>
              <li><strong>Reassurance:</strong> Speak calmly, remind them who you are</li>
              <li><strong>Safety:</strong> Remove hazards, ensure supervision if needed</li>
              <li><strong>Get help if:</strong> Sudden confusion, agitation, or safety concerns</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Working with the Healthcare Team</h4>
        <div class="bg-purple-50 p-4 rounded-lg">
          <h5 class="font-semibold text-purple-800 mb-2">Your Observations Matter</h5>
          <ul class="text-purple-700 text-sm space-y-1 ml-4">
            <li>• Keep simple notes about symptoms and what helps</li>
            <li>• Share what you notice with nurses and doctors</li>
            <li>• Ask questions if you don't understand medications or instructions</li>
            <li>• Advocate for the person's comfort and dignity</li>
            <li>• Remember that your caring presence is a powerful comfort measure</li>
            <li>• Don't hesitate to call for help when symptoms worry you</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 5,
    title: "Communication Skills",
    subtitle: "Effective communication in palliative care",
    description: "Developing skills for difficult conversations, breaking bad news, and supporting patients and families.",
    icon: MessageCircle,
    clinicianContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Communication Skills - Clinical Excellence</h3>
      
      <div class="bg-green-50 border-l-4 border-green-600 p-6 mb-6">
        <h4 class="text-lg font-semibant text-green-800 mb-2">Professional Communication Standards</h4>
        <p class="text-green-700 mb-2">
          Effective communication is a core clinical skill requiring structured approaches, evidence-based frameworks, and ongoing professional development. Poor communication is a leading cause of complaints and litigation.
        </p>
        <p class="text-green-600 text-sm">
          <strong>Clinical outcomes:</strong> Effective communication improves patient satisfaction, treatment adherence, psychological adjustment, and family coping.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">SPIKES Framework - Breaking Bad News</h4>
        <div class="bg-blue-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-blue-800 mb-2">Evidence-Based Protocol for Difficult Conversations</h5>
          <p class="text-blue-700 text-sm">
            SPIKES protocol developed by Baile et al. provides structured approach to breaking bad news with demonstrated improvements in patient outcomes and clinician confidence.
          </p>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50">
            <h5 class="font-semibold text-red-800 mb-2">S - Setting and Preparation</h5>
            <div class="text-red-700 text-sm space-y-2">
              <p><strong>Physical environment:</strong> Private room, comfortable seating, adequate time, minimise interruptions</p>
              <p><strong>Preparation:</strong> Review facts, anticipate questions, consider patient's cultural background</p>
              <p><strong>Team preparation:</strong> Key personnel present, defined roles, follow-up plans</p>
              <div class="text-xs text-red-600 space-y-1">
                <p><strong>Clinical considerations:</strong> Check patient identity, review medical records, prepare visual aids if helpful</p>
              </div>
            </div>
          </div>

          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">P - Perception Assessment</h5>
            <div class="text-orange-700 text-sm space-y-2">
              <p><strong>Open-ended questions:</strong> "What is your understanding of your condition?" "What have other doctors told you?"</p>
              <p><strong>Assessment goals:</strong> Current knowledge, misconceptions, readiness to receive information</p>
              <p><strong>Clinical documentation:</strong> Record patient's baseline understanding for future reference</p>
            </div>
          </div>

          <div class="border-2 border-yellow-200 rounded-lg p-4 bg-yellow-50">
            <h5 class="font-semibold text-yellow-800 mb-2">I - Invitation and Information Sharing</h5>
            <div class="text-yellow-700 text-sm space-y-2">
              <p><strong>Permission seeking:</strong> "Would you like me to explain the test results?" "How much detail would you like?"</p>
              <p><strong>Information delivery:</strong> Clear, jargon-free language, chunk information, pause frequently</p>
              <p><strong>Clinical evidence:</strong> Present facts objectively, avoid false reassurance or premature prognostication</p>
            </div>
          </div>

          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">K - Knowledge Sharing with Empathy</h5>
            <div class="text-green-700 text-sm space-y-2">
              <p><strong>Warning shot:</strong> "I'm afraid I have some difficult news to share"</p>
              <p><strong>Direct communication:</strong> Use clear terms (cancer, dying) rather than euphemisms</p>
              <p><strong>Immediate empathy:</strong> Acknowledge emotional impact, provide silence for processing</p>
            </div>
          </div>

          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">E - Emotional Response</h5>
            <div class="text-purple-700 text-sm space-y-2">
              <p><strong>NURSE statements:</strong> Naming, Understanding, Respecting, Supporting, Exploring emotions</p>
              <p><strong>Therapeutic silence:</strong> Allow processing time, resist urge to fill silence with information</p>
              <p><strong>Validation:</strong> "This is very difficult news" "Your reaction is completely understandable"</p>
            </div>
          </div>

          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">S - Strategy and Summary</h5>
            <div class="text-blue-700 text-sm space-y-2">
              <p><strong>Future planning:</strong> Next steps, treatment options, support services</p>
              <p><strong>Hope reframing:</strong> Shift from cure to comfort, quality of life, meaningful time</p>
              <p><strong>Follow-up:</strong> Clear plans for ongoing communication, review arrangements</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Prognostic Discussions - Clinical Framework</h4>
        <div class="space-y-4">
          <div class="bg-red-50 p-4 rounded-lg">
            <h5 class="font-semibold text-red-800 mb-2">Structured Prognostic Communication</h5>
            <div class="text-red-700 text-sm space-y-2">
              <p><strong>Prepare with evidence:</strong> Review prognostic tools (SPICT, PPS, PaP Score), survival statistics, disease trajectory</p>
              <p><strong>Frame uncertainty:</strong> "Based on patients with similar conditions..." "It's difficult to be precise, but..."</p>
              <p><strong>Avoid specific timelines:</strong> Use ranges (weeks to months) rather than precise predictions</p>
              <p><strong>Address hope:</strong> "I hope I'm wrong" "We'll monitor closely and adjust our estimates"</p>
            </div>
          </div>

          <div class="bg-orange-50 p-4 rounded-lg">
            <h5 class="font-semibold text-orange-800 mb-2">When Families Disagree with Prognosis</h5>
            <ul class="text-orange-700 text-sm space-y-1 ml-4">
              <li>• Explore understanding: "Help me understand your perspective"</li>
              <li>• Acknowledge emotions: "This is not what anyone wanted to hear"</li>
              <li>• Provide evidence gently: "Let me explain what the tests show"</li>
              <li>• Offer second opinion: "Would speaking to another specialist help?"</li>
              <li>• Focus on goals: "What's most important to you now?"</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Challenging Communication Scenarios</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Collusion and Information Sharing</h5>
            <div class="text-sm space-y-1">
              <p><strong>Family requests withholding information:</strong> Explore cultural context, patient autonomy principles, legal obligations</p>
              <p><strong>Clinical approach:</strong> "I need to check what [patient] wants to know" "Different families handle this differently"</p>
              <p><strong>Documentation:</strong> Record patient's expressed wishes about information sharing</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Anger and Conflict</h5>
            <div class="text-sm space-y-1">
              <p><strong>De-escalation techniques:</strong> Lower your voice, maintain eye contact, acknowledge feelings</p>
              <p><strong>Avoid defensiveness:</strong> "I can see you're very upset" rather than justifying actions</p>
              <p><strong>Time-out strategy:</strong> "Let's take a break and come back to this in a few minutes"</p>
              <p><strong>Follow-up:</strong> Address underlying concerns, involve senior colleagues if needed</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Requests for Futile Treatment</h5>
            <div class="text-sm space-y-1">
              <p><strong>Explore goals:</strong> "Help me understand what you're hoping this treatment will achieve"</p>
              <p><strong>Medical facts:</strong> "The evidence shows this treatment is unlikely to help because..."</p>
              <p><strong>Alternative focus:</strong> "Let's talk about what we can do to help with comfort and quality of life"</p>
              <p><strong>Ethics consultation:</strong> Consider formal ethics review for complex cases</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Cultural Competence in Communication</h4>
        <div class="bg-yellow-50 p-4 rounded-lg">
          <h5 class="font-semibold text-yellow-800 mb-2">Cultural Considerations in End-of-Life Communication</h5>
          <ul class="text-yellow-700 text-sm space-y-1 ml-4">
            <li>• Assess cultural background and communication preferences early</li>
            <li>• Use professional interpreters, avoid family members as interpreters</li>
            <li>• Understand decision-making hierarchies (individual vs family-centred)</li>
            <li>• Respect religious beliefs about disclosure, treatment, death</li>
            <li>• Adapt communication style to cultural norms (direct vs indirect)</li>
            <li>• Include cultural/religious leaders in care planning when appropriate</li>
          </ul>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Documentation and Medico-Legal Considerations</h4>
        <div class="space-y-4">
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Essential Documentation</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Who was present at key conversations</li>
              <li>• Information shared and patient's understanding</li>
              <li>• Emotional responses and support provided</li>
              <li>• Decisions made and rationale</li>
              <li>• Plans for follow-up communication</li>
              <li>• Any requests for second opinions or specialist input</li>
            </ul>
          </div>

          <div class="bg-red-50 p-4 rounded-lg">
            <h5 class="font-semibold text-red-800 mb-2">Medico-Legal Best Practice</h5>
            <ul class="text-red-700 text-sm space-y-1 ml-4">
              <li>• Follow GMC guidance on treatment and care toward end of life</li>
              <li>• Ensure informed consent for all interventions</li>
              <li>• Document capacity assessments clearly</li>
              <li>• Record best interests decisions for incapacitous patients</li>
              <li>• Maintain professional boundaries and confidentiality</li>
              <li>• Seek senior support for complex ethical decisions</li>
            </ul>
          </div>
        </div>
      </div>
    `,
    carerContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Communication Skills - Caring Conversations</h3>
      
      <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-pink-800 mb-2">The Power of Caring Communication</h4>
        <p class="text-pink-700 mb-2">
          Good communication isn't just about saying the right words - it's about being present, listening with your heart, and helping people feel understood and valued during difficult times.
        </p>
        <p class="text-pink-600 text-sm">
          <strong>Remember:</strong> Sometimes the most powerful communication is simply being there and letting someone know they're not alone.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Building Trust and Connection</h4>
        <div class="space-y-4">
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Creating a Safe Space for Conversation</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Give your full attention - put away phones and distractions</li>
              <li>• Sit at the same level as the person you're talking to</li>
              <li>• Make gentle eye contact and use open body language</li>
              <li>• Speak in a calm, warm tone of voice</li>
              <li>• Respect personal space while showing you care</li>
              <li>• Be patient - don't rush conversations</li>
            </ul>
          </div>

          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800 mb-2">The Art of Listening</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Listen more than you speak</li>
              <li>• Pay attention to what's not being said as well as what is</li>
              <li>• Don't feel you need to fix everything or have all the answers</li>
              <li>• Reflect back what you hear: "It sounds like you're feeling..."</li>
              <li>• Ask gentle questions: "Would you like to tell me more about that?"</li>
              <li>• Comfortable silences are okay - they give people time to think</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Supporting Someone Who's Received Difficult News</h4>
        <div class="space-y-4">
          <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50">
            <h5 class="font-semibold text-red-800 mb-2">Immediate Support</h5>
            <ul class="text-red-700 text-sm space-y-1 ml-4">
              <li>• Be present - your physical presence provides comfort</li>
              <li>• Don't try to make everything better with words</li>
              <li>• Offer tissues and practical comfort</li>
              <li>• Say things like "I'm so sorry" or "This must be very hard"</li>
              <li>• Don't say "I know how you feel" - everyone's experience is different</li>
              <li>• Let them express their emotions without trying to stop crying or anger</li>
            </ul>
          </div>

          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Ongoing Emotional Support</h5>
            <ul class="text-orange-700 text-sm space-y-1 ml-4">
              <li>• Check in regularly: "How are you feeling today?"</li>
              <li>• Remember that grief and shock can come in waves</li>
              <li>• Don't take it personally if someone is angry or withdrawn</li>
              <li>• Offer practical help: "Would you like me to make some tea?"</li>
              <li>• Share memories or positive thoughts about the person when appropriate</li>
              <li>• Recognise that some days will be harder than others</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Communicating with Someone Who is Dying</h4>
        <div class="space-y-4">
          <div class="bg-purple-50 p-4 rounded-lg">
            <h5 class="font-semibold text-purple-800 mb-2">Meaningful Connection</h5>
            <ul class="text-purple-700 text-sm space-y-1 ml-4">
              <li>• Continue talking to them even if they seem less responsive</li>
              <li>• Share normal, everyday news and conversations</li>
              <li>• Tell them about people who are thinking of them</li>
              <li>• Give permission: "It's okay to let go when you're ready"</li>
              <li>• Share what they mean to you and others</li>
              <li>• Read to them, play favorite music, or share memories</li>
            </ul>
          </div>

          <div class="bg-yellow-50 p-4 rounded-lg">
            <h5 class="font-semibold text-yellow-800 mb-2">Non-Verbal Communication</h5>
            <ul class="text-yellow-700 text-sm space-y-1 ml-4">
              <li>• Gentle touch can be very comforting (if the person enjoys it)</li>
              <li>• Your presence speaks louder than words</li>
              <li>• Pay attention to their body language and respond appropriately</li>
              <li>• Maintain dignity in all interactions</li>
              <li>• Keep your voice calm and reassuring</li>
              <li>• Remember that hearing is often the last sense to fade</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Supporting Families and Loved Ones</h4>
        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Helping Family Members Communicate</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Encourage them to say what's in their hearts</li>
              <li>• Help them find time alone with their loved one if wanted</li>
              <li>• Suggest they share favorite memories or stories</li>
              <li>• Support them in expressing love and saying goodbye</li>
              <li>• Remind them that it's okay to laugh and share happy moments</li>
              <li>• Help coordinate visits so everyone who wants to can spend time</li>
            </ul>
          </div>

          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">When Family Members Disagree</h5>
            <ul class="text-blue-700 text-sm space-y-1 ml-4">
              <li>• Listen to everyone's concerns without taking sides</li>
              <li>• Encourage focus on what the dying person would want</li>
              <li>• Suggest family meetings with healthcare professionals</li>
              <li>• Help family members understand different ways of coping</li>
              <li>• Don't try to solve family conflicts - focus on immediate care needs</li>
              <li>• Know when to get help from senior staff or social workers</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Difficult Conversations You Might Encounter</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">When Someone Asks "Am I Dying?"</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li>• Don't avoid the question, but don't give medical answers</li>
              <li>• Ask what makes them wonder about this</li>
              <li>• Listen to their concerns and fears</li>
              <li>• Say "That's an important question - would you like to talk to the doctor?"</li>
              <li>• Provide emotional support while they wait for medical answers</li>
              <li>• Stay with them if they're frightened</li>
            </ul>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">When Someone is Angry or Upset</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li>• Stay calm and don't take anger personally</li>
              <li>• Acknowledge their feelings: "I can see you're really upset"</li>
              <li>• Don't argue or try to convince them they shouldn't feel angry</li>
              <li>• Listen to what's behind the anger - often it's fear or sadness</li>
              <li>• Give them space if they need it, but check back later</li>
              <li>• Get help from senior staff if you feel unsafe or overwhelmed</li>
            </ul>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">When Someone Doesn't Want to Talk</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li>• Respect their choice not to talk</li>
              <li>• Let them know you're available if they change their mind</li>
              <li>• Show care through actions rather than words</li>
              <li>• Sometimes sitting quietly together is enough</li>
              <li>• Don't pressure them or take silence personally</li>
              <li>• Continue providing excellent practical care</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Taking Care of Yourself</h4>
        <div class="bg-amber-50 p-4 rounded-lg">
          <h5 class="font-semibold text-amber-800 mb-2">Emotional Self-Care</h5>
          <ul class="text-amber-700 text-sm space-y-1 ml-4">
            <li>• Recognise that these conversations can be emotionally challenging</li>
            <li>• Talk to colleagues, supervisors, or counselors about difficult situations</li>
            <li>• Remember that you can't fix everything, but your presence matters enormously</li>
            <li>• Take breaks when you need them</li>
            <li>• Celebrate the meaningful connections you make with people</li>
            <li>• Know that caring for people at end of life is important, valuable work</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 6,
    title: "Care of the Dying",
    subtitle: "Last days and hours of life care",
    description: "Managing symptoms and providing comfort in the final days, including anticipatory prescribing and family support.",
    icon: Clock,
    clinicianContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Care of the Dying - Clinical Leadership in Final Days</h3>
      
      <div class="bg-purple-50 border-l-4 border-purple-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-purple-800 mb-2">Clinical Recognition of Dying Process</h4>
        <p class="text-purple-700 mb-3">
          Clinical leadership in end-of-life care requires systematic assessment, evidence-based decision-making, and clear communication with patients, families, and multidisciplinary teams.
        </p>
        <div class="text-purple-600 text-sm space-y-1">
          <p><strong>Clinical responsibility:</strong> Accurate prognostication, symptom management, family support, legal compliance, and professional documentation</p>
          <p><strong>Legal framework:</strong> Mental Capacity Act, DNACPR decisions, best interests assessments</p>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Systematic Assessment of Dying Process</h4>
        <div class="space-y-4">
          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">Clinical Indicators of Last Days/Hours</h5>
            <div class="text-sm text-blue-700 space-y-2">
              <p><strong>Cardiovascular:</strong> Peripheral shutdown, mottling, weak pulse, hypotension, tachycardia</p>
              <p><strong>Respiratory:</strong> Cheyne-Stokes breathing, apneic episodes, increased secretions, cyanosis</p>
              <p><strong>Neurological:</strong> Reduced consciousness (GCS), minimal response to stimuli, loss of reflexes</p>
              <p><strong>Renal:</strong> Oliguria/anuria, fluid retention, metabolic disturbances</p>
              <p><strong>Gastrointestinal:</strong> Inability to swallow, reduced bowel sounds, incontinence</p>
            </div>
          </div>

          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Prognostic Tools and Assessment</h5>
            <div class="text-sm text-orange-700 space-y-2">
              <p><strong>Palliative Performance Scale (PPS):</strong> PPS ≤20% indicates days to weeks prognosis</p>
              <p><strong>Surprise Question:</strong> "Would I be surprised if this patient died in the next 48 hours?"</p>
              <p><strong>Clinical signs:</strong> Combination of indicators more predictive than individual signs</p>
              <p><strong>Documentation:</strong> Clear rationale for recognizing dying process, review frequency</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Comprehensive Anticipatory Prescribing Protocol</h4>
        <div class="bg-yellow-50 border-l-4 border-yellow-600 p-4 mb-4">
          <h5 class="font-semibold text-yellow-800 mb-2">Clinical Rationale for Anticipatory Prescribing</h5>
          <p class="text-yellow-700 text-sm mb-2">
            Anticipatory prescribing ensures rapid symptom relief without delays for prescription writing, drug procurement, or out-of-hours medical review.
          </p>
          <p class="text-yellow-600 text-xs">
            Legal requirement: Prescriptions must specify indication, dose, route, frequency, maximum dose limits, and review criteria under Misuse of Drugs regulations.
          </p>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50">
            <h5 class="font-semibold text-red-800 mb-2">Pain Management - Clinical Protocols</h5>
            <div class="text-sm text-red-700 space-y-2">
              <p><strong>Opioid-naive patients:</strong> Morphine 2.5-5mg SC PRN 1-hourly (max 30mg/24h)</p>
              <p><strong>Already on opioids:</strong> 1/6 of total 24-hour dose SC PRN 1-hourly</p>
              <p><strong>Elderly/frail:</strong> Morphine 1.25-2.5mg SC PRN 1-hourly</p>
              <p><strong>Renal impairment:</strong> Oxycodone 1-2mg SC PRN or seek specialist advice</p>
              <div class="text-xs text-red-600 space-y-1">
                <p><strong>Prescription format:</strong> "Morphine 5mg subcutaneous injection. Give for pain relief if patient shows signs of discomfort. Maximum 1-hourly. Maximum 6 doses in 24 hours. Contact doctor if >2 doses required in 4 hours."</p>
                <p><strong>Monitoring:</strong> Document dose, time, indication, effect, side effects</p>
              </div>
            </div>
          </div>

          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">Agitation and Terminal Restlessness</h5>
            <div class="text-sm text-blue-700 space-y-2">
              <p><strong>First-line:</strong> Midazolam 2.5-5mg SC PRN 1-hourly (max 30mg/24h)</p>
              <p><strong>Alternative:</strong> Lorazepam 0.5-1mg SC PRN 2-hourly</p>
              <p><strong>Severe agitation:</strong> Haloperidol 1.5-3mg SC PRN 4-hourly + midazolam</p>
              <div class="text-xs text-blue-600 space-y-1">
                <p><strong>Clinical assessment:</strong> Exclude reversible causes (urinary retention, constipation, uncontrolled pain)</p>
                <p><strong>Prescription rationale:</strong> Document specific behaviours warranting medication</p>
                <p><strong>Family counseling:</strong> Explain terminal restlessness, medication purpose, natural dying process</p>
              </div>
            </div>
          </div>

          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Respiratory Tract Secretions Management</h5>
            <div class="text-sm text-green-700 space-y-2">
              <p><strong>Hyoscine butylbromide 20mg SC PRN 1-hourly:</strong> First-line, peripheral action</p>
              <p><strong>Hyoscine hydrobromide 400mcg SC PRN 4-hourly:</strong> Central action, more sedating</p>
              <p><strong>Glycopyrronium 200mcg SC PRN 4-hourly:</strong> Longer duration, less sedation</p>
              <div class="text-xs text-green-600 space-y-1">
                <p><strong>Clinical approach:</strong> Start early before secretions become excessive</p>
                <p><strong>Positioning:</strong> Semi-prone position aids drainage</p>
                <p><strong>Family education:</strong> More distressing for relatives than patient, avoid aggressive suction</p>
              </div>
            </div>
          </div>

          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Nausea and Vomiting in Dying Phase</h5>
            <div class="text-sm text-purple-700 space-y-2">
              <p><strong>Haloperidol 1.5mg SC PRN 8-hourly:</strong> Broad spectrum, minimal sedation</p>
              <p><strong>Cyclizine 50mg SC PRN 8-hourly:</strong> If bowel obstruction suspected</p>
              <p><strong>Levomepromazine 6.25mg SC PRN 8-hourly:</strong> Multiple symptoms, terminal phase</p>
              <div class="text-xs text-purple-600">
                <p><strong>Clinical note:</strong> N&V less common in final hours; review need for continued anti-emetics</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Continuous Subcutaneous Infusion (CSCI) Prescribing</h4>
        <div class="space-y-4">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Clinical Indications for CSCI</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li>• Patient requiring ≥2 PRN doses of same medication in 24 hours</li>
              <li>• Unable to swallow oral medications</li>
              <li>• Frequent breakthrough symptoms despite PRN medications</li>
              <li>• Patient/family preference for continuous symptom control</li>
              <li>• Professional nursing assessment of symptom burden</li>
            </ul>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">CSCI Prescribing Protocol</h5>
            <div class="text-sm space-y-2">
              <p><strong>Starting dose calculation:</strong> Sum PRN doses used in previous 24 hours</p>
              <p><strong>Breakthrough prescribing:</strong> 1/6 of 24-hour CSCI dose PRN 1-hourly</p>
              <p><strong>Common combinations:</strong> Morphine + Midazolam, Morphine + Hyoscine butylbromide</p>
              <p><strong>Diluent:</strong> Water for injection or 0.9% saline (total volume 12-20ml/24h)</p>
              <p><strong>Compatibility:</strong> Check Palliative Care Formulary for drug interactions</p>
              <p><strong>Review frequency:</strong> Daily assessment, dose adjustment based on breakthrough usage</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Clinical Decision-Making and Treatment Withdrawal</h4>
        <div class="space-y-4">
          <div class="bg-red-50 p-4 rounded-lg">
            <h5 class="font-semibold text-red-800 mb-2">Medication Review and Discontinuation</h5>
            <ul class="text-red-700 text-sm space-y-1 ml-4">
              <li><strong>Stop:</strong> Vitamins, preventive medications, disease-modifying treatments</li>
              <li><strong>Consider stopping:</strong> Antihypertensives, statins, diabetic medications</li>
              <li><strong>Continue:</strong> Symptom control medications, anti-epileptics, corticosteroids for symptom relief</li>
              <li><strong>Clinical assessment:</strong> Risk-benefit analysis, family discussion, documentation</li>
            </ul>
          </div>

          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Artificial Hydration and Nutrition</h5>
            <div class="text-sm space-y-1">
              <p><strong>Evidence base:</strong> Systematic reviews show no benefit from artificial hydration in last days of life</p>
              <p><strong>Potential harms:</strong> Increased respiratory secretions, peripheral edema, prolonged dying</p>
              <p><strong>Clinical approach:</strong> Explain natural reduction in appetite/thirst as part of dying process</p>
              <p><strong>Family counseling:</strong> Address concerns about "starving" or "dehydrating" loved one</p>
            </div>
          </div>

          <div class="bg-orange-50 p-4 rounded-lg">
            <h5 class="font-semibold text-orange-800 mb-2">DNACPR and Treatment Limitation Decisions</h5>
            <div class="text-sm space-y-1">
              <p><strong>Clinical indication:</strong> CPR would not restart heart and breathing</p>
              <p><strong>Best interests:</strong> Consider overall benefit, quality of life, patient preferences</p>
              <p><strong>Communication:</strong> Discuss with patient if possible, then family</p>
              <p><strong>Documentation:</strong> Clear rationale, who was consulted, review date</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Professional and Legal Considerations</h4>
        <div class="space-y-4">
          <div class="bg-purple-50 p-4 rounded-lg">
            <h5 class="font-semibold text-purple-800 mb-2">Medical Certification and Death Verification</h5>
            <ul class="text-purple-700 text-sm space-y-1 ml-4">
              <li>• Verify death: absent heart sounds, pupil response, respiratory effort</li>
              <li>• Time certification: note time of verification, not time of death</li>
              <li>• Medical certificate: cause of death, duration, contributory factors</li>
              <li>• Coroner referral: sudden death, unknown cause, treatment-related</li>
              <li>• Family support: explain process, timeline for registration</li>
            </ul>
          </div>

          <div class="bg-yellow-50 p-4 rounded-lg">
            <h5 class="font-semibold text-yellow-800 mb-2">Quality Assurance and Governance</h5>
            <ul class="text-yellow-700 text-sm space-y-1 ml-4">
              <li>• Case review: discuss complex deaths at MDT meetings</li>
              <li>• Audit cycles: anticipatory prescribing, symptom control, family satisfaction</li>
              <li>• Incident reporting: medication errors, communication failures</li>
              <li>• Continuous learning: reflect on practice, seek feedback, professional development</li>
              <li>• Team support: debrief difficult cases, support colleague wellbeing</li>
            </ul>
          </div>
        </div>
      </div>
    `,
    carerContent: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">End-of-Life Care - Providing Comfort</h3>
      
      <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-pink-800 mb-2">Supporting People at the End of Life</h4>
        <p class="text-pink-700 mb-2">
          Your role in end-of-life care is to provide comfort, dignity, and support to both the person and their family during this sacred time.
        </p>
        <p class="text-pink-600 text-sm">
          <strong>Remember:</strong> Every person deserves to be treated with respect and compassion in their final days.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Recognizing When Death is Near</h4>
        <div class="bg-blue-50 p-4 rounded-lg">
          <h5 class="font-semibold text-blue-800 mb-2">Physical Changes You Might Notice</h5>
          <ul class="text-blue-700 text-sm space-y-1 ml-4">
            <li>• Breathing may become irregular or have long pauses</li>
            <li>• Skin might feel cool or change color</li>
            <li>• Person may sleep more and be less responsive</li>
            <li>• Appetite and thirst may decrease significantly</li>
            <li>• They might seem confused or talk to people who aren't there</li>
          </ul>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Providing Comfort Care</h4>
        <div class="space-y-4">
          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800 mb-2">Ways to Provide Comfort</h5>
            <ul class="text-green-700 text-sm space-y-1 ml-4">
              <li>• Keep the person clean and comfortable</li>
              <li>• Change position gently to prevent pressure sores</li>
              <li>• Keep their mouth moist with small ice chips or mouth swabs</li>
              <li>• Play their favorite music or read to them</li>
              <li>• Hold their hand or provide gentle touch if they find it comforting</li>
              <li>• Speak to them normally - they may still hear you</li>
            </ul>
          </div>

          <div class="bg-yellow-50 p-4 rounded-lg">
            <h5 class="font-semibold text-yellow-800 mb-2">Supporting Family Members</h5>
            <ul class="text-yellow-700 text-sm space-y-1 ml-4">
              <li>• Help them understand what's happening</li>
              <li>• Encourage them to spend time and talk with their loved one</li>
              <li>• Give them permission to take breaks when needed</li>
              <li>• Connect them with spiritual care if desired</li>
              <li>• Provide practical support like meals or rest spaces</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">After Death Occurs</h4>
        <div class="bg-purple-50 p-4 rounded-lg">
          <h5 class="font-semibold text-purple-800 mb-2">Immediate Steps</h5>
          <ul class="text-purple-700 text-sm space-y-1 ml-4">
            <li>• Allow family time to be with their loved one</li>
            <li>• Contact the healthcare team or doctor</li>
            <li>• Help with any immediate practical needs</li>
            <li>• Provide information about next steps for the family</li>
            <li>• Connect them with bereavement support services</li>
            <li>• Document the care provided and time of death</li>
          </ul>
        </div>
      </div>
    `
  }
];

export { roleModules as roleSpecificModules };

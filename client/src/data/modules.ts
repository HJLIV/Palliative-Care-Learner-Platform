import { 
  Heart, 
  Stethoscope, 
  Users, 
  MessageCircle, 
  Clock, 
  Shield, 
  Pill, 
  Brain,
  Activity,
  HandHeart
} from "lucide-react";

export interface Module {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  content: string;
}

export const modules: Module[] = [
  {
    id: 1,
    title: "End of Life Care Fundamentals",
    subtitle: "Understanding palliative and end of life care principles",
    description: "Core concepts of palliative care including identification, assessment, and holistic approach to care.",
    icon: Heart,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">End of Life Care Fundamentals</h3>
      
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
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Gold Standards Framework (GSF) Prognostic Indicators</h4>
        <div class="bg-green-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-green-800 mb-2">Three Key Triggers for End of Life Identification:</h5>
          <ol class="text-green-700 text-sm space-y-2 ml-4">
            <li><strong>1. The Surprise Question:</strong> "Would you be surprised if this patient were to die in the next few months, weeks, days?"</li>
            <li><strong>2. General Indicators:</strong> Deterioration, increasing need, or choice for no further active care</li>
            <li><strong>3. Specific Clinical Indicators:</strong> Disease-specific prognostic markers</li>
          </ol>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Quality Standards for End of Life Care</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Quality Statement 1: Identification</h5>
            <p class="text-gray-700 text-sm mb-2">
              People approaching the end of life are identified in a timely way and their needs are assessed.
            </p>
            <p class="text-xs text-gray-600">Includes use of prognostic indicators and systematic identification processes.</p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Quality Statement 2: Advance Care Planning</h5>
            <p class="text-gray-700 text-sm mb-2">
              People identified as approaching the end of life and their families and carers are offered advance care planning.
            </p>
            <p class="text-xs text-gray-600">Including discussions about preferences, values, and goals of care.</p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Quality Statement 3: Coordinated Care</h5>
            <p class="text-gray-700 text-sm mb-2">
              People approaching the end of life receive coordinated care that meets their individual needs.
            </p>
            <p class="text-xs text-gray-600">Multi-disciplinary approach with clear communication pathways.</p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Quality Statement 4: Out-of-Hours Care</h5>
            <p class="text-gray-700 text-sm mb-2">
              People approaching the end of life have access to high-quality care at all times.
            </p>
            <p class="text-xs text-gray-600">24/7 access to specialist advice and emergency care plans.</p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Disease Trajectories and Prognostication</h4>
        <div class="space-y-4">
          <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50">
            <h5 class="font-semibold text-red-800 mb-2">Cancer Trajectory (Typical 20% of deaths)</h5>
            <p class="text-red-700 text-sm mb-2">Characterised by relatively high function until rapid decline in final weeks/months.</p>
            <div class="text-xs text-red-600 space-y-1">
              <p><strong>Prognostic Indicators:</strong> Progressive weight loss >10%, performance status decline, disease progression despite treatment</p>
              <p><strong>Timeline:</strong> Often 2-6 months from diagnosis of advanced disease</p>
              <p><strong>Management:</strong> Symptom control, treatment decision-making, psychosocial support</p>
            </div>
          </div>
          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Organ Failure Trajectory (Typical 20% of deaths)</h5>
            <p class="text-orange-700 text-sm mb-2">Gradual decline with periodic acute exacerbations and recovery.</p>
            <div class="text-xs text-orange-600 space-y-1">
              <p><strong>Examples:</strong> Heart failure, COPD, chronic kidney disease, liver disease</p>
              <p><strong>Challenges:</strong> Uncertain prognosis, frequent hospital admissions</p>
              <p><strong>Management:</strong> Optimise medical management, advance care planning, rehabilitation</p>
            </div>
          </div>
          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">Frailty/Dementia Trajectory (Typical 40% of deaths)</h5>
            <p class="text-blue-700 text-sm mb-2">Prolonged gradual decline with increasing dependency over years.</p>
            <div class="text-xs text-blue-600 space-y-1">
              <p><strong>Characteristics:</strong> Progressive functional decline, recurrent infections, swallowing difficulties</p>
              <p><strong>Prognosis:</strong> Very unpredictable timing, often years of decline</p>
              <p><strong>Management:</strong> Comfort care, family support, dignity preservation</p>
            </div>
          </div>
          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Sudden Death (Typical 20% of deaths)</h5>
            <p class="text-purple-700 text-sm mb-2">Unexpected death with little or no warning period.</p>
            <div class="text-xs text-purple-600 space-y-1">
              <p><strong>Examples:</strong> Sudden cardiac death, stroke, major trauma, pulmonary embolism</p>
              <p><strong>Preparation:</strong> General advance care planning for high-risk patients</p>
              <p><strong>Support:</strong> Immediate bereavement support for families</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Key Performance Indicators for Quality Care</h4>
        <div class="bg-amber-50 p-4 rounded-lg">
          <h5 class="font-semibold text-amber-800 mb-2">Measurable Outcomes:</h5>
          <ul class="text-amber-700 text-sm space-y-1 ml-4">
            <li>• Proportion of patients with advance care plans documented</li>
            <li>• Percentage of patients dying in their preferred place of care</li>
            <li>• Hospital admission rates in last month of life</li>
            <li>• Family satisfaction with care coordination</li>
            <li>• Time from identification to specialist palliative care referral</li>
            <li>• Documentation of spiritual and cultural needs assessment</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 2,
    title: "Pain Assessment and Management",
    subtitle: "Comprehensive approach to pain in palliative care",
    description: "Understanding pain types, assessment tools, and the WHO analgesic ladder for effective pain management.",
    icon: Stethoscope,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Pain Assessment and Management</h3>
      
      <div class="bg-red-50 border-l-4 border-red-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-red-800 mb-2">Fundamental Pain Principles</h4>
        <p class="text-red-700 mb-2">
          "Pain is what the patient says hurts" - Pain is a complex, subjective experience requiring comprehensive assessment and individualised treatment.
        </p>
        <p class="text-red-600 text-sm">
          <strong>Total Pain Concept:</strong> Physical, psychological, social, and spiritual dimensions must all be addressed for effective pain management.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Comprehensive Pain Assessment Framework</h4>
        <div class="space-y-4">
          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">PQRST Assessment Method</h5>
            <div class="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>P - Provocation/Palliation:</strong> What makes it better/worse?</p>
                <p><strong>Q - Quality:</strong> Describe the pain (sharp, dull, burning, cramping)</p>
                <p><strong>R - Radiation:</strong> Where does the pain travel?</p>
              </div>
              <div>
                <p><strong>S - Severity:</strong> 0-10 scale, functional impact</p>
                <p><strong>T - Timing:</strong> Onset, duration, frequency, pattern</p>
              </div>
            </div>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Multidimensional Assessment Requirements</h5>
            <ul class="text-gray-700 text-sm space-y-1 ml-4">
              <li><strong>Physical:</strong> Disease-related, treatment-related, associated factors (constipation, pressure sores)</li>
              <li><strong>Psychological:</strong> Anxiety, depression, fear, pain-related beliefs, coping styles</li>
              <li><strong>Social:</strong> Support network, daily living impact, medication management capacity</li>
              <li><strong>Spiritual:</strong> Self-image, hope, meaning, forgiveness, religious beliefs</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Pain Classification and Mechanisms</h4>
        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Nociceptive Pain</h5>
            <p class="text-green-700 text-sm mb-2">Results from tissue damage with intact nervous system. Responds well to conventional analgesics.</p>
            <div class="grid md:grid-cols-2 gap-4 text-xs text-green-600">
              <div>
                <p><strong>Somatic Pain:</strong></p>
                <ul class="ml-4 space-y-1">
                  <li>• Well-localised, aching, gnawing</li>
                  <li>• Bone, muscle, joint involvement</li>
                  <li>• Examples: bone metastases, arthritis</li>
                  <li>• Treatment: NSAIDs, opioids effective</li>
                </ul>
              </div>
              <div>
                <p><strong>Visceral Pain:</strong></p>
                <ul class="ml-4 space-y-1">
                  <li>• Poorly localised, cramping, squeezing</li>
                  <li>• Hollow viscus or solid organ</li>
                  <li>• Examples: bowel obstruction, liver capsule</li>
                  <li>• Treatment: Opioids, antispasmodics</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="border-2 border-yellow-200 rounded-lg p-4 bg-yellow-50">
            <h5 class="font-semibold text-yellow-800 mb-2">Neuropathic Pain</h5>
            <p class="text-yellow-700 text-sm mb-2">Results from nerve damage in peripheral or central nervous system.</p>
            <div class="text-xs text-yellow-600 space-y-2">
              <p><strong>Characteristics:</strong> Burning, shooting, electric shock-like, pins and needles, follows dermatomal distribution</p>
              <p><strong>Subtypes:</strong></p>
              <ul class="ml-4 space-y-1">
                <li>• <strong>Deafferentation pain:</strong> Peripheral nerve damage</li>
                <li>• <strong>Central pain:</strong> Spinal cord or brain injury</li>
                <li>• <strong>Sympathetic-maintained pain:</strong> Related to sympathetic nervous system</li>
                <li>• <strong>Complex Regional Pain Syndrome (CRPS):</strong> Pain with temperature/colour changes</li>
              </ul>
              <p><strong>First-line treatments:</strong> Gabapentin, pregabalin, amitriptyline, duloxetine</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Mixed Pain Syndromes</h5>
            <p class="text-gray-700 text-sm">Many cancer patients have both nociceptive and neuropathic components requiring combination approaches.</p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">WHO Analgesic Ladder - Evidence-Based Approach</h4>
        <div class="bg-gray-100 p-4 rounded-lg mb-4">
          <p class="text-gray-800 font-medium text-sm mb-2">Core Principles: "By the clock, By the mouth, By the ladder"</p>
          <ul class="text-gray-700 text-xs space-y-1 ml-4">
            <li>• Regular dosing prevents pain rather than treating established pain</li>
            <li>• Oral route preferred when possible</li>
            <li>• Systematic progression through analgesic steps</li>
            <li>• Adjuvant analgesics at any step when appropriate</li>
          </ul>
        </div>

        <div class="grid md:grid-cols-3 gap-4 mb-4">
          <div class="bg-green-50 p-4 rounded-lg border-2 border-green-300">
            <h5 class="font-semibold text-green-800">Step 1: Mild Pain (0-3/10)</h5>
            <p class="text-green-700 text-sm mb-2">Non-opioid ± adjuvant</p>
            <div class="text-xs text-green-600 space-y-1">
              <p><strong>Paracetamol:</strong> 1g QDS (max 4g/24h)</p>
              <p><strong>NSAIDs:</strong> Ibuprofen 400mg TDS, Diclofenac 50mg TDS</p>
              <p><strong>Considerations:</strong> Renal function, GI risk, cardiovascular risk</p>
            </div>
          </div>
          <div class="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-300">
            <h5 class="font-semibold text-yellow-800">Step 2: Moderate Pain (4-6/10)</h5>
            <p class="text-yellow-700 text-sm mb-2">Weak opioid + non-opioid ± adjuvant</p>
            <div class="text-xs text-yellow-600 space-y-1">
              <p><strong>Codeine:</strong> 30-60mg QDS (max 240mg/24h)</p>
              <p><strong>Tramadol:</strong> 50-100mg QDS (max 400mg/24h)</p>
              <p><strong>Combinations:</strong> Co-codamol 30/500 (max 8 tablets/24h)</p>
              <p><strong>Note:</strong> Consider direct step 1→3 for severe cancer pain</p>
            </div>
          </div>
          <div class="bg-red-50 p-4 rounded-lg border-2 border-red-300">
            <h5 class="font-semibold text-red-800">Step 3: Severe Pain (7-10/10)</h5>
            <p class="text-red-700 text-sm mb-2">Strong opioid + non-opioid ± adjuvant</p>
            <div class="text-xs text-red-600 space-y-1">
              <p><strong>Morphine:</strong> First-line strong opioid</p>
              <p><strong>Alternatives:</strong> Oxycodone, fentanyl patches, buprenorphine</p>
              <p><strong>Starting doses:</strong> Previous weak opioid guides initial dose</p>
              <p><strong>Titration:</strong> Regular assessment and dose adjustment</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Morphine Prescribing - Detailed Protocol</h4>
        <div class="space-y-4">
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Initial Dosing Guidelines</h5>
            <div class="text-sm text-blue-700 space-y-2">
              <p><strong>Opioid-naive patients:</strong> Morphine 2.5-5mg 4-hourly + PRN</p>
              <p><strong>Converting from weak opioids:</strong> Codeine 240mg/24h = Morphine 24mg/24h</p>
              <p><strong>Elderly/frail patients:</strong> Start 1.25-2.5mg, careful titration</p>
              <p><strong>Renal impairment:</strong> Reduce dose, seek specialist advice for moderate-severe impairment</p>
            </div>
          </div>

          <div class="bg-orange-50 p-4 rounded-lg">
            <h5 class="font-semibold text-orange-800 mb-2">Dose Titration Protocol</h5>
            <div class="text-sm text-orange-700 space-y-2">
              <p><strong>Assessment frequency:</strong> Daily review until pain controlled</p>
              <p><strong>Dose increments:</strong> 33-50% increase maximum every 24 hours</p>
              <p><strong>PRN usage guide:</strong> ≥2 doses/day indicates need for background dose increase</p>
              <p><strong>Breakthrough dose:</strong> 1/10 to 1/6 of total 24-hour dose</p>
              <p><strong>Frequency:</strong> 2-4 hourly PRN (up to hourly in last days of life)</p>
            </div>
          </div>

          <div class="bg-red-50 p-4 rounded-lg">
            <h5 class="font-semibold text-red-800 mb-2">Side Effect Management</h5>
            <div class="text-sm text-red-700 space-y-2">
              <p><strong>Nausea (50% incidence):</strong> Usually transient (5-7 days). Prescribe metoclopramide 10mg TDS for first week</p>
              <p><strong>Constipation:</strong> Universal - start laxatives with opioid (senna 15mg BD)</p>
              <p><strong>Drowsiness:</strong> Usually improves within days, consider dose reduction if persistent</p>
              <p><strong>Respiratory depression:</strong> Rare in cancer patients, more common in acute pain</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Opioid Conversion Guidelines</h4>
        <div class="bg-gray-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-gray-800 mb-2">Key Conversion Ratios (PCF7 Guidelines)</h5>
          <div class="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p><strong>Oral to Subcutaneous:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Morphine: divide by 2 (oral:SC = 2:1)</li>
                <li>• Oxycodone: divide by 2</li>
              </ul>
              <p><strong>Opioid Switching:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Morphine:Oxycodone = 1.5:1</li>
                <li>• Reduce dose by 25-50% when switching</li>
                <li>• Higher reductions (≥50%) for elderly/frail</li>
              </ul>
            </div>
            <div>
              <p><strong>Patch Conversions:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Fentanyl: Morphine 100:1 ratio</li>
                <li>• Buprenorphine: similar potency to fentanyl</li>
                <li>• Don't start patches for acute/uncontrolled pain</li>
                <li>• Reserve significant amount remains ≥24h after removal</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="bg-amber-50 p-4 rounded-lg">
          <h5 class="font-semibold text-amber-800 mb-2">Clinical Conversion Example</h5>
          <p class="text-amber-700 text-sm">
            Patient on morphine 60mg BD (120mg/24h oral) needs subcutaneous route: 120mg ÷ 2 = 60mg/24h subcutaneous + 6-10mg PRN doses
          </p>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Adjuvant Analgesics - Mechanism-Based Selection</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Neuropathic Pain Adjuvants</h5>
            <div class="text-sm space-y-2">
              <p><strong>First-line (NICE recommendations):</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• <strong>Gabapentin:</strong> Start 300mg ON, increase to 300mg TDS, max 3.6g/day</li>
                <li>• <strong>Pregabalin:</strong> Start 75mg BD, increase to 150-300mg BD</li>
                <li>• <strong>Amitriptyline:</strong> Start 10-25mg ON, increase to 75mg maximum</li>
                <li>• <strong>Duloxetine:</strong> 60mg daily (licensed for diabetic neuropathy)</li>
              </ul>
              <p class="text-xs text-gray-600 mt-2"><strong>Note:</strong> Avoid morphine as first-line for neuropathic pain in non-specialist settings</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Condition-Specific Adjuvants</h5>
            <div class="grid md:grid-cols-2 gap-4 text-xs">
              <div>
                <p><strong>Bone Pain:</strong></p>
                <ul class="ml-4 space-y-1">
                  <li>• NSAIDs (if no contraindications)</li>
                  <li>• Bisphosphonates (zoledronic acid)</li>
                  <li>• Radiotherapy for localised disease</li>
                  <li>• Corticosteroids for acute episodes</li>
                </ul>
              </div>
              <div>
                <p><strong>Raised Intracranial Pressure:</strong></p>
                <ul class="ml-4 space-y-1">
                  <li>• Dexamethasone 4-16mg daily</li>
                  <li>• Consider radiotherapy</li>
                  <li>• Monitor for steroid side effects</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Breakthrough Pain Management</h4>
        <div class="bg-purple-50 p-4 rounded-lg">
          <h5 class="font-semibold text-purple-800 mb-2">Definition and Classification</h5>
          <p class="text-purple-700 text-sm mb-2">
            "Transient exacerbation of pain occurring either spontaneously or in relation to specific triggers, despite relatively stable and adequately controlled background pain"
          </p>
          <div class="text-xs text-purple-600 space-y-1">
            <p><strong>Types:</strong> Spontaneous pain, Incident pain (voluntary/involuntary movement)</p>
            <p><strong>Not breakthrough pain:</strong> End-of-dose failure (requires background dose adjustment)</p>
            <p><strong>Characteristics:</strong> Rapid onset (3-5 min), short duration (30-60 min), moderate-severe intensity</p>
            <p><strong>Management:</strong> Individualised titration, consider rapid-acting formulations for appropriate episodes</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 3,
    title: "Advance Care Planning",
    subtitle: "Supporting patient choices and preferences",
    description: "Understanding advance directives, care planning discussions, and supporting patient autonomy in end-of-life decisions.",
    icon: Users,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Advance Care Planning</h3>
      
      <div class="bg-green-50 border-l-4 border-green-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-green-800 mb-2">Definition</h4>
        <p class="text-green-700">
          Advance care planning is a process that supports adults at any age or stage of health in understanding and sharing their personal values, life goals, and preferences regarding future medical care.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Key Components</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Advance Directives</h5>
            <p class="text-gray-700 text-sm">
              Legal documents that specify what actions should be taken for health if the person becomes unable to make decisions.
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Preferred Priorities for Care (PPC)</h5>
            <p class="text-gray-700 text-sm">
              Document outlining patient preferences for place of care and treatment decisions.
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Lasting Power of Attorney</h5>
            <p class="text-gray-700 text-sm">
              Legal appointment of someone to make health and welfare decisions when capacity is lost.
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">DNACPR Decisions</h5>
            <p class="text-gray-700 text-sm">
              Do Not Attempt Cardiopulmonary Resuscitation - specific medical decision about CPR.
            </p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Communication Principles</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Start Early</h5>
            <p class="text-gray-700 text-sm">Initiate conversations when patients are well and have capacity.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Listen Actively</h5>
            <p class="text-gray-700 text-sm">Understand what matters most to the patient and their values.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Review Regularly</h5>
            <p class="text-gray-700 text-sm">Preferences may change as illness progresses or circumstances alter.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 4,
    title: "Symptom Management",
    subtitle: "Managing common symptoms in palliative care",
    description: "Comprehensive approach to managing nausea, breathlessness, constipation, and other common symptoms.",
    icon: Pill,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Comprehensive Symptom Management</h3>
      
      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-blue-800 mb-2">Principles of Symptom Management</h4>
        <ul class="text-blue-700 text-sm space-y-1">
          <li>• Systematic assessment of all symptoms using validated tools</li>
          <li>• Identify and treat reversible causes where appropriate</li>
          <li>• Multi-modal approach combining pharmacological and non-pharmacological interventions</li>
          <li>• Regular review and adjustment based on response</li>
          <li>• Consider symptom interactions and medication burden</li>
        </ul>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Nausea and Vomiting - Pathway-Based Management</h4>
        <div class="bg-yellow-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-yellow-800 mb-2">Common Causes and Mechanisms</h5>
          <div class="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
            <div>
              <p><strong>Gastric Stasis/Motility:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Opioids, anticholinergics</li>
                <li>• Gastric outflow obstruction</li>
                <li>• Diabetic gastroparesis</li>
                <li>• Treatment: Metoclopramide, domperidone</li>
              </ul>
            </div>
            <div>
              <p><strong>Chemoreceptor Trigger Zone:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Medications, metabolic disturbances</li>
                <li>• Toxins, hypercalcemia, uremia</li>
                <li>• Treatment: Haloperidol, ondansetron</li>
              </ul>
            </div>
            <div>
              <p><strong>Raised Intracranial Pressure:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Brain metastases, meningeal disease</li>
                <li>• Often projectile, worse in morning</li>
                <li>• Treatment: Dexamethasone + anti-emetic</li>
              </ul>
            </div>
            <div>
              <p><strong>Bowel Obstruction:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Mechanical or functional</li>
                <li>• Associated with abdominal pain, distension</li>
                <li>• Treatment: Cyclizine, hyoscine butylbromide</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">First-Line Anti-emetics by Mechanism</h5>
            <div class="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Metoclopramide 10mg TDS PO/SC:</strong></p>
                <ul class="text-green-700 text-xs ml-4 space-y-1">
                  <li>• Prokinetic + D2 antagonist</li>
                  <li>• First-line for gastric stasis</li>
                  <li>• Avoid in bowel obstruction</li>
                  <li>• Max 5 days continuous use (EPS risk)</li>
                </ul>
                <p><strong>Haloperidol 1.5-3mg ON PO/SC:</strong></p>
                <ul class="text-green-700 text-xs ml-4 space-y-1">
                  <li>• D2 antagonist at CTZ</li>
                  <li>• Drug-induced, metabolic causes</li>
                  <li>• Low side effect profile</li>
                </ul>
              </div>
              <div>
                <p><strong>Ondansetron 4-8mg TDS PO/SC:</strong></p>
                <ul class="text-green-700 text-xs ml-4 space-y-1">
                  <li>• 5HT3 antagonist</li>
                  <li>• Chemotherapy, radiotherapy</li>
                  <li>• Can worsen constipation</li>
                </ul>
                <p><strong>Cyclizine 50mg TDS PO/SC:</strong></p>
                <ul class="text-green-700 text-xs ml-4 space-y-1">
                  <li>• H1 antihistamine + anticholinergic</li>
                  <li>• Vestibular causes, bowel obstruction</li>
                  <li>• Can cause sedation, dry mouth</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Second-Line and Combination Therapy</h5>
            <div class="text-sm space-y-2">
              <p><strong>Levomepromazine 6.25-12.5mg SC/24h:</strong> Broad-spectrum, multiple receptors, sedating</p>
              <p><strong>Dexamethasone 4-8mg daily:</strong> Raised ICP, bowel obstruction, chemotherapy</p>
              <p><strong>Combination therapy:</strong> Different mechanisms (e.g., metoclopramide + haloperidol)</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Breathlessness (Dyspnea) Management</h4>
        <div class="bg-blue-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-blue-800 mb-2">Assessment and Reversible Causes</h5>
          <div class="text-sm text-blue-700 space-y-2">
            <p><strong>Consider treating if appropriate:</strong> Pleural effusion, pneumonia, anemia, heart failure, pulmonary embolism</p>
            <p><strong>Functional assessment:</strong> Exercise tolerance, activities of daily living impact</p>
            <p><strong>Psychological component:</strong> Anxiety often co-exists and compounds breathlessness</p>
          </div>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Non-Pharmacological Interventions (First-Line)</h5>
            <div class="grid md:grid-cols-2 gap-4 text-sm text-purple-700">
              <div>
                <p><strong>Positioning and Environment:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Upright position, well-supported</li>
                  <li>• Open windows, reduce room temperature</li>
                  <li>• Fan therapy (cool air flow over face)</li>
                  <li>• Reduce clutter, calm environment</li>
                </ul>
              </div>
              <div>
                <p><strong>Breathing Techniques:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Pursed lip breathing</li>
                  <li>• Diaphragmatic breathing</li>
                  <li>• Paced breathing during activity</li>
                  <li>• Energy conservation strategies</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Pharmacological Management</h5>
            <div class="space-y-3 text-sm">
              <div>
                <p><strong>Opioids (First-line pharmacological):</strong></p>
                <ul class="text-orange-700 text-xs ml-4 space-y-1">
                  <li>• <strong>Morphine 2.5-5mg PO 4-hourly PRN</strong> (start dose for opioid-naive)</li>
                  <li>• If already on opioids: 25% of 4-hourly background dose</li>
                  <li>• Subcutaneous route if unable to swallow</li>
                  <li>• Mechanism: Central respiratory drive modulation, anxiety reduction</li>
                  <li>• Evidence: Systematic reviews show significant benefit</li>
                </ul>
              </div>
              <div>
                <p><strong>Anxiolytics (if anxiety component):</strong></p>
                <ul class="text-orange-700 text-xs ml-4 space-y-1">
                  <li>• <strong>Lorazepam 0.5-1mg PRN</strong> (short-acting, less accumulation)</li>
                  <li>• Consider regular dosing if persistent anxiety</li>
                  <li>• Midazolam 2.5-5mg SC for acute episodes</li>
                </ul>
              </div>
              <div>
                <p><strong>Oxygen Therapy:</strong></p>
                <ul class="text-orange-700 text-xs ml-4 space-y-1">
                  <li>• Only beneficial if hypoxic (SaO2 <90%)</li>
                  <li>• No evidence for symptomatic relief in non-hypoxic patients</li>
                  <li>• Consider air flow via nasal cannula for placebo effect</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Constipation - Prevention and Management</h4>
        <div class="bg-red-50 border-l-4 border-red-600 p-4 mb-4">
          <h5 class="font-semibold text-red-800 mb-2">Universal Opioid Effect</h5>
          <p class="text-red-700 text-sm mb-2">
            <strong>Prevention is essential:</strong> Start laxatives with all opioids - constipation does not develop tolerance
          </p>
          <p class="text-red-600 text-xs">
            Mechanism: μ-opioid receptors in GI tract reduce motility, increase water absorption, increase anal sphincter tone
          </p>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">First-Line Laxative Combinations</h5>
            <div class="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Stimulant Laxatives:</strong></p>
                <ul class="text-green-700 text-xs ml-4 space-y-1">
                  <li>• <strong>Senna 15mg BD</strong> (increase gut motility)</li>
                  <li>• Bisacodyl 5-10mg ON</li>
                  <li>• Sodium picosulfate 5-10mg ON</li>
                  <li>• Mechanism: Stimulate colonic muscle contraction</li>
                </ul>
              </div>
              <div>
                <p><strong>Softening Agents:</strong></p>
                <ul class="text-green-700 text-xs ml-4 space-y-1">
                  <li>• <strong>Docusate 100mg BD</strong> (stool softener)</li>
                  <li>• Lactulose 15ml BD (osmotic)</li>
                  <li>• Mechanism: Increase water content in stool</li>
                </ul>
              </div>
            </div>
            <p class="text-green-700 text-xs mt-2">
              <strong>Combination approach:</strong> Most patients need both stimulant and softening effects (e.g., senna + docusate)
            </p>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Second-Line and Rescue Therapy</h5>
            <div class="text-sm space-y-2">
              <p><strong>Movicol (macrogol) 1-3 sachets daily:</strong> Osmotic laxative, better tolerated than lactulose</p>
              <p><strong>Methylnaltrexone (peripheral opioid antagonist):</strong> Specialist use for refractory opioid-induced constipation</p>
              <p><strong>Rescue therapy:</strong> Phosphate enema, manual evacuation (if appropriate)</p>
              <p><strong>Assessment:</strong> Rectal examination if no bowel movement >3 days despite laxatives</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Additional Common Symptoms</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Oral Problems</h5>
            <div class="text-sm space-y-1">
              <p><strong>Dry mouth (xerostomia):</strong> Frequent sips, ice chips, saliva substitutes, pilocarpine if severe</p>
              <p><strong>Oral thrush:</strong> Nystatin 1ml QDS, fluconazole 50mg daily for systemic</p>
              <p><strong>Mouth ulcers:</strong> Benzydamine mouthwash, topical analgesics</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Fatigue and Weakness</h5>
            <div class="text-sm space-y-1">
              <p><strong>Assessment:</strong> Distinguish from depression, treat reversible causes (anemia, hypothyroidism)</p>
              <p><strong>Management:</strong> Energy conservation, graded activity, corticosteroids for short-term improvement</p>
              <p><strong>Methylphenidate:</strong> Specialist use for severe fatigue</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Delirium and Confusion</h5>
            <div class="text-sm space-y-1">
              <p><strong>Assessment:</strong> Confusion Assessment Method (CAM), identify precipitants</p>
              <p><strong>Non-pharmacological:</strong> Reorientation, familiar objects, consistent staff</p>
              <p><strong>Pharmacological:</strong> Haloperidol 0.5-2mg, avoid if Lewy body dementia</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Bowel Obstruction (Malignant)</h5>
            <div class="text-sm space-y-1">
              <p><strong>Assessment:</strong> Clinical diagnosis, consider imaging if management unclear</p>
              <p><strong>Medical management:</strong> Cyclizine, hyoscine butylbromide, corticosteroids</p>
              <p><strong>Avoid:</strong> Stimulant laxatives, nasogastric suction unless short-term</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Symptom Assessment Tools</h4>
        <div class="bg-gray-50 p-4 rounded-lg">
          <h5 class="font-semibold text-gray-800 mb-2">Validated Assessment Instruments</h5>
          <ul class="text-gray-700 text-sm space-y-1">
            <li><strong>Edmonton Symptom Assessment Scale (ESAS):</strong> 0-10 scales for 9 common symptoms</li>
            <li><strong>Palliative Care Outcome Scale (POS):</strong> Patient and family-reported outcomes</li>
            <li><strong>Hospital Anxiety and Depression Scale (HADS):</strong> Psychological distress screening</li>
            <li><strong>Distress Thermometer:</strong> Simple 0-10 scale for overall distress</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 5,
    title: "Communication Skills",
    subtitle: "Effective communication in palliative care",
    description: "Breaking bad news, difficult conversations, and supporting patients and families through challenging times.",
    icon: MessageCircle,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Communication Skills</h3>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Breaking Bad News - SPIKES Framework</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">S - Setting</h5>
            <p class="text-gray-700 text-sm">Private space, appropriate time, minimise interruptions</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">P - Perception</h5>
            <p class="text-gray-700 text-sm">Find out what the patient already knows or suspects</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">I - Invitation</h5>
            <p class="text-gray-700 text-sm">Ask how much the patient wants to know</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">K - Knowledge</h5>
            <p class="text-gray-700 text-sm">Share information clearly, avoid jargon</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">E - Emotions</h5>
            <p class="text-gray-700 text-sm">Respond to emotions with empathy</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">S - Strategy</h5>
            <p class="text-gray-700 text-sm">Discuss next steps and support available</p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Key Communication Principles</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800 mb-2">Active Listening</h5>
            <p class="text-green-700 text-sm">
              Give full attention, use silence appropriately, reflect back what you hear.
            </p>
          </div>
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800 mb-2">Empathy</h5>
            <p class="text-blue-700 text-sm">
              Acknowledge and validate emotions without trying to fix everything.
            </p>
          </div>
          <div class="bg-purple-50 p-4 rounded-lg">
            <h5 class="font-semibold text-purple-800 mb-2">Honesty</h5>
            <p class="text-purple-700 text-sm">
              Be truthful while maintaining hope and focusing on what can be done.
            </p>
          </div>
          <div class="bg-orange-50 p-4 rounded-lg">
            <h5 class="font-semibold text-orange-800 mb-2">Cultural Sensitivity</h5>
            <p class="text-orange-700 text-sm">
              Respect different cultural approaches to illness, death, and decision-making.
            </p>
          </div>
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
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Care of the Dying - Last Days and Hours</h3>
      
      <div class="bg-purple-50 border-l-4 border-purple-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-purple-800 mb-2">Recognition of Dying Process</h4>
        <p class="text-purple-700 mb-3">
          The dying process represents irreversible clinical decline where active treatment is no longer appropriate and comfort becomes the primary goal.
        </p>
        <div class="text-purple-600 text-sm space-y-1">
          <p><strong>Key indicators:</strong> Irreversible decline, declining day by day or faster, limited response to treatment, patient choosing comfort over cure</p>
          <p><strong>Time frame:</strong> Usually hours to days, rarely weeks</p>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Comprehensive Clinical Assessment of Dying</h4>
        <div class="space-y-4">
          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">Cardiovascular Changes</h5>
            <div class="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
              <div>
                <p><strong>Peripheral circulation:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Cool, mottled extremities (cyanosis)</li>
                  <li>• Capillary refill time >3 seconds</li>
                  <li>• Peripheral edema may increase</li>
                  <li>• Skin becomes pale, waxy appearance</li>
                </ul>
              </div>
              <div>
                <p><strong>Central circulation:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Weak, thready, irregular pulse</li>
                  <li>• Progressive hypotension</li>
                  <li>• Reduced cardiac output</li>
                  <li>• Blood pooling in dependent areas</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Respiratory Changes</h5>
            <div class="text-sm text-green-700 space-y-2">
              <p><strong>Breathing patterns:</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• <strong>Cheyne-Stokes breathing:</strong> Cyclical pattern of deep breaths followed by apnea</li>
                <li>• <strong>Ataxic breathing:</strong> Irregular, unpredictable pattern</li>
                <li>• <strong>Apneic episodes:</strong> Periods of no breathing, gradually increasing</li>
                <li>• <strong>Mouth breathing:</strong> Due to nasal congestion, muscle weakness</li>
              </ul>
              <p><strong>Respiratory secretions ('death rattle'):</strong></p>
              <ul class="ml-4 space-y-1 text-xs">
                <li>• Due to inability to clear oral/bronchial secretions</li>
                <li>• More distressing for families than patient</li>
                <li>• Consider positioning, suction if appropriate</li>
              </ul>
            </div>
          </div>

          <div class="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
            <h5 class="font-semibold text-orange-800 mb-2">Neurological Changes</h5>
            <div class="grid md:grid-cols-2 gap-4 text-sm text-orange-700">
              <div>
                <p><strong>Consciousness levels:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Progressive reduction in awareness</li>
                  <li>• Difficulty arousing patient</li>
                  <li>• Periods of restlessness alternating with drowsiness</li>
                  <li>• Loss of ability to concentrate</li>
                </ul>
              </div>
              <div>
                <p><strong>Communication changes:</strong></p>
                <ul class="ml-4 space-y-1 text-xs">
                  <li>• Reduced verbal communication</li>
                  <li>• Difficulty understanding speech</li>
                  <li>• Non-verbal communication may persist</li>
                  <li>• Hearing often last sense to fade</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Other Physical Changes</h5>
            <div class="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Gastrointestinal:</strong></p>
                <ul class="ml-4 space-y-1 text-xs text-gray-700">
                  <li>• Reduced oral intake (food and fluids)</li>
                  <li>• Difficulty swallowing (dysphagia)</li>
                  <li>• Reduced bowel sounds</li>
                  <li>• Possible incontinence</li>
                </ul>
              </div>
              <div>
                <p><strong>Genitourinary:</strong></p>
                <ul class="ml-4 space-y-1 text-xs text-gray-700">
                  <li>• Reduced urine output (oliguria)</li>
                  <li>• Urinary retention</li>
                  <li>• Possible incontinence</li>
                  <li>• Dark, concentrated urine</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Comprehensive Anticipatory Prescribing Protocol</h4>
        <div class="bg-yellow-50 border-l-4 border-yellow-600 p-4 mb-4">
          <h5 class="font-semibold text-yellow-800 mb-2">Anticipatory Prescribing Rationale</h5>
          <p class="text-yellow-700 text-sm mb-2">
            Prescribe medications in advance to ensure rapid symptom relief without delays for prescription writing or medication procurement.
          </p>
          <p class="text-yellow-600 text-xs">
            Review and document clearly: indication, dose, route, frequency, maximum doses in 24 hours, and when to seek review.
          </p>
        </div>

        <div class="space-y-4">
          <div class="border-2 border-red-200 rounded-lg p-4 bg-red-50">
            <h5 class="font-semibold text-red-800 mb-2">Pain Management</h5>
            <div class="text-sm text-red-700 space-y-2">
              <p><strong>Opioid-naive patients:</strong> Morphine 2.5-5mg SC PRN 1-hourly (max 6 doses/24h)</p>
              <p><strong>Already on opioids:</strong> 1/6 of total 24-hour dose SC PRN 1-hourly</p>
              <p><strong>Alternative:</strong> Oxycodone 1.5-2.5mg SC PRN 1-hourly</p>
              <div class="text-xs text-red-600 space-y-1">
                <p><strong>Documentation:</strong> "For pain relief. Administer if patient shows signs of discomfort, grimacing, or restlessness suggesting pain. Maximum 6 doses in 24 hours. Contact doctor if >2 doses needed in 4 hours."</p>
              </div>
            </div>
          </div>

          <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h5 class="font-semibold text-blue-800 mb-2">Agitation and Restlessness</h5>
            <div class="text-sm text-blue-700 space-y-2">
              <p><strong>First-line:</strong> Midazolam 2.5-5mg SC PRN 1-hourly (max 6 doses/24h)</p>
              <p><strong>Alternative:</strong> Lorazepam 0.5-1mg SC PRN 2-hourly</p>
              <p><strong>Severe agitation:</strong> Haloperidol 1.5-3mg SC PRN 4-hourly</p>
              <div class="text-xs text-blue-600 space-y-1">
                <p><strong>Indications:</strong> Restlessness, agitation, terminal anguish, distress not clearly due to pain</p>
                <p><strong>Assessment:</strong> Exclude urinary retention, constipation, uncontrolled pain before attributing to dying process</p>
              </div>
            </div>
          </div>

          <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h5 class="font-semibold text-green-800 mb-2">Respiratory Tract Secretions</h5>
            <div class="text-sm text-green-700 space-y-2">
              <p><strong>First-line:</strong> Hyoscine butylbromide 20mg SC PRN 1-hourly (max 6 doses/24h)</p>
              <p><strong>Alternative:</strong> Hyoscine hydrobromide 400mcg SC PRN 4-hourly</p>
              <p><strong>Glycopyrronium:</strong> 200mcg SC PRN 4-hourly (longer duration)</p>
              <div class="text-xs text-green-600 space-y-1">
                <p><strong>Non-pharmacological:</strong> Positioning (on side, head elevated), gentle oral suction if accessible</p>
                <p><strong>Family education:</strong> Secretions more distressing for family than patient; avoid aggressive suctioning</p>
              </div>
            </div>
          </div>

          <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
            <h5 class="font-semibold text-purple-800 mb-2">Nausea and Vomiting</h5>
            <div class="text-sm text-purple-700 space-y-2">
              <p><strong>First-line:</strong> Metoclopramide 10mg SC PRN 8-hourly</p>
              <p><strong>If bowel obstruction suspected:</strong> Cyclizine 50mg SC PRN 8-hourly</p>
              <p><strong>Broad spectrum:</strong> Levomepromazine 6.25mg SC PRN 8-hourly</p>
              <div class="text-xs text-purple-600">
                <p><strong>Note:</strong> Less common in last hours of life; consider discontinuing non-essential medications</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Continuous Subcutaneous Infusions (CSCI)</h4>
        <div class="bg-gray-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-gray-800 mb-2">When to Consider CSCI</h5>
          <ul class="text-gray-700 text-sm space-y-1">
            <li>• Patient requiring ≥2 PRN doses of same medication in 24 hours</li>
            <li>• Unable to take oral medications</li>
            <li>• Frequent breakthrough symptoms requiring regular intervention</li>
            <li>• Patient/family preference for continuous comfort</li>
          </ul>
        </div>

        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Common CSCI Combinations</h5>
            <div class="text-sm space-y-2">
              <p><strong>Pain + Agitation:</strong> Morphine + Midazolam (most common combination)</p>
              <p><strong>Pain + Secretions:</strong> Morphine + Hyoscine butylbromide</p>
              <p><strong>Symptom control:</strong> Up to 3 compatible medications can usually be mixed</p>
              <p><strong>Diluent:</strong> Water for injection or 0.9% saline (total volume 12-20ml over 24h)</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">CSCI Dose Calculations</h5>
            <div class="text-sm space-y-1">
              <p><strong>Starting CSCI dose:</strong> Sum of PRN doses used in previous 24 hours</p>
              <p><strong>Breakthrough doses:</strong> 1/6 of 24-hour CSCI dose PRN 1-hourly</p>
              <p><strong>Dose titration:</strong> Increase by 30-50% if ≥3 breakthrough doses in 24h</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Practical Care Considerations</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Medication Review</h5>
            <div class="text-sm space-y-1">
              <p><strong>Stop non-essential medications:</strong> Vitamins, preventive medications, antihypertensives</p>
              <p><strong>Continue comfort medications:</strong> Analgesics, anti-emetics, anxiolytics</p>
              <p><strong>Consider stopping:</strong> Antibiotics, diabetic medications, cardiac medications (case by case)</p>
              <p><strong>Maintain:</strong> Medications for symptom control, anti-epileptics</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Hydration and Nutrition</h5>
            <div class="text-sm space-y-1">
              <p><strong>Natural process:</strong> Reduced intake is normal part of dying</p>
              <p><strong>Artificial hydration:</strong> Usually not beneficial, may increase secretions/edema</p>
              <p><strong>Mouth care:</strong> Regular cleaning, moistening lips, ice chips if desired</p>
              <p><strong>Family concerns:</strong> Explain natural reduction in appetite/thirst</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Environmental and Comfort Care</h5>
            <div class="text-sm space-y-1">
              <p><strong>Positioning:</strong> Frequent turning, pressure care, dignified positioning</p>
              <p><strong>Skin care:</strong> Keep clean and dry, barrier creams if appropriate</p>
              <p><strong>Environment:</strong> Quiet, peaceful, appropriate lighting, personal items</p>
              <p><strong>Privacy:</strong> Respect for dignity, cultural and religious preferences</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Comprehensive Family Support</h4>
        <div class="space-y-4">
          <div class="border-2 border-pink-200 rounded-lg p-4 bg-pink-50">
            <h5 class="font-semibold text-pink-800 mb-2">Communication and Information Needs</h5>
            <div class="text-sm text-pink-700 space-y-2">
              <p><strong>What to expect:</strong> Explain normal dying process, timeline uncertainty, comfort measures</p>
              <p><strong>Permission giving:</strong> It's okay to stay, okay to leave, okay to talk, okay to be quiet</p>
              <p><strong>Practical guidance:</strong> How to provide comfort, when to call for help</p>
              <p><strong>Addressing fears:</strong> Pain control, breathing changes, secretions, timing</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Immediate Practical Support</h5>
            <div class="text-sm space-y-1">
              <p><strong>Contact information:</strong> 24-hour access to healthcare team</p>
              <p><strong>Emergency plans:</strong> Clear instructions on when/who to call</p>
              <p><strong>Basic needs:</strong> Food, rest facilities, parking, accommodation</p>
              <p><strong>Cultural/spiritual support:</strong> Chaplain, religious leaders, cultural practices</p>
            </div>
          </div>

          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800 mb-2">Preparing for Death and After</h5>
            <div class="text-sm space-y-1">
              <p><strong>Death verification:</strong> Process, documentation, timing</p>
              <p><strong>Viewing arrangements:</strong> Time with deceased, cultural practices</p>
              <p><strong>Practical arrangements:</strong> Funeral directors, registrar, certificates</p>
              <p><strong>Bereavement support:</strong> Follow-up arrangements, support services</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Quality Indicators for End of Life Care</h4>
        <div class="bg-blue-50 p-4 rounded-lg">
          <h5 class="font-semibold text-blue-800 mb-2">Measurable Outcomes</h5>
          <ul class="text-blue-700 text-sm space-y-1">
            <li>• Proportion of patients with anticipatory medications prescribed</li>
            <li>• Time from recognition of dying to symptom control</li>
            <li>• Family satisfaction with communication and support</li>
            <li>• Achievement of preferred place of death</li>
            <li>• Absence of inappropriate interventions (CPR, intensive care)</li>
            <li>• Documentation of individual care preferences</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 7,
    title: "Ethical and Legal Considerations",
    subtitle: "Decision-making capacity, consent, and end-of-life ethics",
    description: "Understanding capacity assessment, best interests decisions, and ethical frameworks in palliative care.",
    icon: Shield,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Ethical and Legal Considerations</h3>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Mental Capacity Act Principles</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">1. Presumption of Capacity</h5>
            <p class="text-gray-700 text-sm">Every adult has the right to make their own decisions unless proven otherwise.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">2. Right to Make Unwise Decisions</h5>
            <p class="text-gray-700 text-sm">People can make decisions others consider unwise or irrational.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">3. Maximise Decision-Making</h5>
            <p class="text-gray-700 text-sm">Support people to make their own decisions wherever possible.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">4. Best Interests</h5>
            <p class="text-gray-700 text-sm">If someone lacks capacity, act in their best interests.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">5. Least Restrictive Option</h5>
            <p class="text-gray-700 text-sm">Choose the option that least restricts their rights and freedoms.</p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Assessing Capacity</h4>
        <div class="bg-blue-50 p-4 rounded-lg mb-4">
          <p class="text-blue-800 font-medium">Can the person understand, retain, use, and communicate their decision?</p>
        </div>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Understand</h5>
            <p class="text-gray-700 text-sm">
              Comprehend information about the decision in question.
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Retain</h5>
            <p class="text-gray-700 text-sm">
              Hold the information long enough to make the decision.
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Use/Weigh</h5>
            <p class="text-gray-700 text-sm">
              Consider the information and use it to arrive at a choice.
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Communicate</h5>
            <p class="text-gray-700 text-sm">
              Express their decision by any means.
            </p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Ethical Frameworks</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Autonomy</h5>
            <p class="text-gray-700 text-sm">Respect for self-determination and the right to make decisions.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Beneficence</h5>
            <p class="text-gray-700 text-sm">Acting in the patient's best interests and promoting wellbeing.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Non-maleficence</h5>
            <p class="text-gray-700 text-sm">"Do no harm" - avoiding unnecessary suffering or intervention.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Justice</h5>
            <p class="text-gray-700 text-sm">Fair distribution of resources and equal treatment.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 8,
    title: "Bereavement and Support",
    subtitle: "Supporting families through grief and loss",
    description: "Understanding grief processes, providing bereavement support, and recognizing complicated grief.",
    icon: HandHeart,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Bereavement and Support</h3>
      
      <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-pink-800 mb-2">Understanding Grief</h4>
        <p class="text-pink-700">
          Grief is a natural response to loss that affects people physically, emotionally, cognitively, behaviourally, and spiritually.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Normal Grief Responses</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Emotional</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Sadness, anger, guilt</li>
              <li>• Anxiety, fear</li>
              <li>• Relief (especially after prolonged illness)</li>
              <li>• Numbness</li>
            </ul>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Physical</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Fatigue, sleep disturbance</li>
              <li>• Loss of appetite</li>
              <li>• Headaches, body aches</li>
              <li>• Immune system changes</li>
            </ul>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Cognitive</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Difficulty concentrating</li>
              <li>• Memory problems</li>
              <li>• Confusion, disbelief</li>
              <li>• Intrusive thoughts</li>
            </ul>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Behavioural</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Social withdrawal</li>
              <li>• Restlessness</li>
              <li>• Searching behaviours</li>
              <li>• Avoiding reminders</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Supporting the Bereaved</h4>
        <div class="space-y-4">
          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800">Immediate Support (0-6 weeks)</h5>
            <ul class="text-green-700 text-sm space-y-1">
              <li>• Practical support with arrangements</li>
              <li>• Information about normal grief</li>
              <li>• Check-in calls or visits</li>
              <li>• Connect with support services</li>
            </ul>
          </div>
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800">Ongoing Support (6 weeks - 1 year)</h5>
            <ul class="text-blue-700 text-sm space-y-1">
              <li>• Regular contact and availability</li>
              <li>• Remember significant dates</li>
              <li>• Encourage social connections</li>
              <li>• Monitor for complicated grief</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Warning Signs - Complicated Grief</h4>
        <div class="bg-red-50 border-l-4 border-red-600 p-4">
          <h5 class="font-semibold text-red-800 mb-2">Refer if:</h5>
          <ul class="text-red-700 text-sm space-y-1">
            <li>• Intense grief persisting beyond 12 months</li>
            <li>• Significant functional impairment</li>
            <li>• Suicidal ideation</li>
            <li>• Substance abuse as coping mechanism</li>
            <li>• Complete inability to accept the death</li>
          </ul>
        </div>
      </div>
    `
  }
];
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
        <h4 class="text-lg font-semibold text-blue-800 mb-2">Definition of End of Life Care</h4>
        <p class="text-blue-700">
          People are 'approaching the end of life' when they are likely to die within the next 12 months. This includes people whose death is imminent (expected within a few hours or days) and those with advanced, progressive, incurable conditions.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Key Principles</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Early Identification</h5>
            <p class="text-gray-700 text-sm">
              Use the "Surprise Question": Would you be surprised if this patient were to die in the next few months, weeks, days?
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Holistic Assessment</h5>
            <p class="text-gray-700 text-sm">
              Consider physical, psychological, social, and spiritual dimensions of suffering.
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Patient-Centered Care</h5>
            <p class="text-gray-700 text-sm">
              Respect patient preferences, values, and goals of care throughout the journey.
            </p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Family Support</h5>
            <p class="text-gray-700 text-sm">
              Provide comprehensive support for families and caregivers during and after death.
            </p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Common Disease Trajectories</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Cancer Trajectory</h5>
            <p class="text-gray-700 text-sm">Rapid decline over weeks to months, usually predictable.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Organ Failure</h5>
            <p class="text-gray-700 text-sm">Gradual decline with acute exacerbations, less predictable timing.</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Frailty/Dementia</h5>
            <p class="text-gray-700 text-sm">Prolonged gradual decline over years, very unpredictable.</p>
          </div>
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
        <h4 class="text-lg font-semibold text-red-800 mb-2">Pain Definition</h4>
        <p class="text-red-700">
          "Pain is what the patient says hurts" - Pain is a complex, subjective experience that requires comprehensive assessment and individualized treatment.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Types of Pain</h4>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Nociceptive Pain</h5>
            <p class="text-gray-700 text-sm">Results from tissue damage. Responds well to opioids and NSAIDs.</p>
            <ul class="text-gray-600 text-sm mt-2 ml-4 list-disc">
              <li>Somatic: bone, muscle pain - well localized, aching</li>
              <li>Visceral: organ pain - poorly localized, cramping</li>
            </ul>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Neuropathic Pain</h5>
            <p class="text-gray-700 text-sm">Nerve damage causing burning, shooting, electric shock-like pain.</p>
            <ul class="text-gray-600 text-sm mt-2 ml-4 list-disc">
              <li>Requires adjuvant medications (gabapentin, pregabalin)</li>
              <li>Often follows dermatomal distribution</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">WHO Analgesic Ladder</h4>
        <div class="grid md:grid-cols-3 gap-4">
          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800">Step 1: Mild Pain</h5>
            <p class="text-green-700 text-sm">Non-opioid ± adjuvant</p>
            <ul class="text-green-600 text-xs mt-2">
              <li>Paracetamol</li>
              <li>NSAIDs</li>
            </ul>
          </div>
          <div class="bg-yellow-50 p-4 rounded-lg">
            <h5 class="font-semibold text-yellow-800">Step 2: Moderate Pain</h5>
            <p class="text-yellow-700 text-sm">Weak opioid + non-opioid ± adjuvant</p>
            <ul class="text-yellow-600 text-xs mt-2">
              <li>Codeine</li>
              <li>Tramadol</li>
            </ul>
          </div>
          <div class="bg-red-50 p-4 rounded-lg">
            <h5 class="font-semibold text-red-800">Step 3: Severe Pain</h5>
            <p class="text-red-700 text-sm">Strong opioid + non-opioid ± adjuvant</p>
            <ul class="text-red-600 text-xs mt-2">
              <li>Morphine (1st line)</li>
              <li>Oxycodone</li>
              <li>Fentanyl</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Pain Assessment Tools</h4>
        <div class="space-y-4">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800">Numerical Rating Scale (0-10)</h5>
            <p class="text-gray-700 text-sm">0 = No pain, 10 = Worst possible pain</p>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800">PQRST Assessment</h5>
            <p class="text-gray-700 text-sm">Provocation, Quality, Radiation, Severity, Timing</p>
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
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Symptom Management</h3>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Nausea and Vomiting</h4>
        <div class="bg-yellow-50 p-4 rounded-lg mb-4">
          <h5 class="font-semibold text-yellow-800 mb-2">Common Causes</h5>
          <ul class="text-yellow-700 text-sm space-y-1">
            <li>• Medications (especially opioids)</li>
            <li>• Bowel obstruction</li>
            <li>• Raised intracranial pressure</li>
            <li>• Metabolic disturbances</li>
          </ul>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">First Line</h5>
            <p class="text-gray-700 text-sm">Metoclopramide 10mg TDS (gut motility)</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Alternative</h5>
            <p class="text-gray-700 text-sm">Ondansetron 4-8mg TDS (5HT3 antagonist)</p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Breathlessness</h4>
        <div class="space-y-4">
          <div class="bg-blue-50 p-4 rounded-lg">
            <h5 class="font-semibold text-blue-800">Non-pharmacological</h5>
            <ul class="text-blue-700 text-sm space-y-1">
              <li>• Positioning (upright, supported)</li>
              <li>• Fan therapy (cool air on face)</li>
              <li>• Breathing techniques</li>
              <li>• Energy conservation</li>
            </ul>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800">Pharmacological</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Morphine 2.5-5mg 4-hourly (first line)</li>
              <li>• Lorazepam 0.5mg PRN (if anxious component)</li>
              <li>• Oxygen only if hypoxic</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Constipation</h4>
        <div class="bg-red-50 border-l-4 border-red-600 p-4 mb-4">
          <p class="text-red-800 font-medium">Prevention is better than cure - start laxatives with opioids</p>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Stimulant</h5>
            <p class="text-gray-700 text-sm">Senna 15mg BD (increases gut motility)</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Softener</h5>
            <p class="text-gray-700 text-sm">Docusate 100mg BD (softens stool)</p>
          </div>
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
            <p class="text-gray-700 text-sm">Private space, appropriate time, minimize interruptions</p>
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
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Care of the Dying</h3>
      
      <div class="bg-purple-50 border-l-4 border-purple-600 p-6 mb-6">
        <h4 class="text-lg font-semibold text-purple-800 mb-2">Recognizing Dying</h4>
        <p class="text-purple-700">
          Irreversible decline with limited reversibility of underlying condition, declining day by day or faster, and limited response to treatment.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Physical Signs of Dying</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Circulation</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Cool, mottled extremities</li>
              <li>• Weak, thready pulse</li>
              <li>• Reduced blood pressure</li>
            </ul>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Breathing</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Irregular breathing pattern</li>
              <li>• Cheyne-Stokes breathing</li>
              <li>• Respiratory secretions</li>
            </ul>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Consciousness</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Reduced consciousness level</li>
              <li>• Difficulty arousing</li>
              <li>• Changes in communication</li>
            </ul>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg">
            <h5 class="font-semibold text-gray-800 mb-2">Other Signs</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Reduced oral intake</li>
              <li>• Difficulty swallowing</li>
              <li>• Skin color changes</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Anticipatory Prescribing</h4>
        <div class="bg-yellow-50 p-4 rounded-lg mb-4">
          <p class="text-yellow-800 font-medium">Prescribe medications in advance for common symptoms in last days of life</p>
        </div>
        <div class="space-y-4">
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Pain</h5>
            <p class="text-gray-700 text-sm">Morphine 2.5-5mg SC PRN 1-hourly</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Agitation/Restlessness</h5>
            <p class="text-gray-700 text-sm">Midazolam 2.5-5mg SC PRN 1-hourly</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Respiratory Secretions</h5>
            <p class="text-gray-700 text-sm">Hyoscine butylbromide 20mg SC PRN 1-hourly</p>
          </div>
          <div class="border rounded-lg p-4">
            <h5 class="font-semibold text-gray-800">Nausea/Vomiting</h5>
            <p class="text-gray-700 text-sm">Metoclopramide 10mg SC PRN 8-hourly</p>
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Family Support</h4>
        <div class="space-y-4">
          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800">What Families Need</h5>
            <ul class="text-green-700 text-sm space-y-1">
              <li>• Clear, honest information about what to expect</li>
              <li>• Permission to stay or take breaks</li>
              <li>• Practical support and guidance</li>
              <li>• Spiritual/cultural support as appropriate</li>
            </ul>
          </div>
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
            <h5 class="font-semibold text-gray-800">3. Maximize Decision-Making</h5>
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
          Grief is a natural response to loss that affects people physically, emotionally, cognitively, behaviorally, and spiritually.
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
            <h5 class="font-semibold text-gray-800 mb-2">Behavioral</h5>
            <ul class="text-gray-700 text-sm space-y-1">
              <li>• Social withdrawal</li>
              <li>• Restlessness</li>
              <li>• Searching behaviors</li>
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
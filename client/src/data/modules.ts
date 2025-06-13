import { Users, Eye, Star, Shield, Handshake, MessageCircle, Home, UserShield, RefreshCw, Rocket } from "lucide-react";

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
    title: "The Team Comes First",
    subtitle: "We keep our house in order",
    description: "Maintain absolute loyalty and professionalism when representing our team.",
    icon: Users,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">The Team Comes First</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"We keep our house in order"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We maintain absolute loyalty and professionalism when representing our team. We never discuss internal challenges, staffing issues, or colleague disagreements with patients or their families.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Truly exceptional care providers present a unified front of seamless professionalism. Internal processes and challenges remain invisible to those we serve, protecting their confidence in the entire care team.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">In Practice</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-red-50 p-4 rounded-lg">
            <h5 class="font-semibold text-red-800 mb-2">❌ Avoid Saying</h5>
            <ul class="text-red-700 space-y-1 text-sm">
              <li>"The nurse before me didn't..."</li>
              <li>"I wasn't told about..."</li>
            </ul>
          </div>
          <div class="bg-green-50 p-4 rounded-lg">
            <h5 class="font-semibold text-green-800 mb-2">✅ Instead Say</h5>
            <ul class="text-green-700 space-y-1 text-sm">
              <li>"I'm currently addressing..."</li>
              <li>"We're working together to ensure..."</li>
              <li>"I'll resolve this for you right away"</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <h5 class="font-semibold text-amber-800 mb-2">💡 Key Takeaway</h5>
        <p class="text-amber-700">The patient should never feel they are caught in the middle of internal team dynamics or communications issues.</p>
      </div>
    `
  },
  {
    id: 2,
    title: "Anticipatory Excellence",
    subtitle: "The Art of Predicting Needs",
    description: "We anticipate patient needs before they arise, planning proactively rather than responding reactively.",
    icon: Eye,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Anticipatory Excellence</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"The Art of Predicting Needs"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We anticipate patient needs before they arise, planning proactively rather than responding reactively.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Excellence in care means identifying and addressing needs before they become requests. This proactive approach demonstrates both clinical expertise and genuine attentiveness to the individual's journey.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">In Practice</h4>
        <div class="space-y-4">
          <div class="flex items-start space-x-3">
            <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span class="text-white text-sm">📋</span>
            </div>
            <div>
              <h5 class="font-semibold text-gray-900">Thorough Review of Patient Notes</h5>
              <p class="text-gray-600 text-sm">Review patient notes thoroughly before visits to anticipate potential needs</p>
            </div>
          </div>
          <div class="flex items-start space-x-3">
            <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span class="text-white text-sm">💡</span>
            </div>
            <div>
              <h5 class="font-semibold text-gray-900">Preparing for Likely Scenarios</h5>
              <p class="text-gray-600 text-sm">Prepare for likely scenarios based on condition progressions</p>
            </div>
          </div>
          <div class="flex items-start space-x-3">
            <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span class="text-white text-sm">📦</span>
            </div>
            <div>
              <h5 class="font-semibold text-gray-900">Bringing Additional Supplies</h5>
              <p class="text-gray-600 text-sm">Bring additional relevant supplies that might be needed, not just what's scheduled</p>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-green-50 border border-green-200 rounded-lg p-6">
        <h5 class="font-semibold text-green-800 mb-2">🌟 Excellence Standard</h5>
        <p class="text-green-700 italic">"I noticed your prescription will need renewal next week, so I've already coordinated with your GP to ensure there's no interruption."</p>
      </div>
    `
  },
  {
    id: 3,
    title: "Immaculate Presentation",
    subtitle: "The Visual Promise of Excellence",
    description: "Our physical presentation and materials reflect our commitment to excellence.",
    icon: Star,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Immaculate Presentation</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"The Visual Promise of Excellence"</p>
        </div>
        <p class="text-gray-700 mb-4">
          Our physical presentation and the presentation of our materials, equipment, and documentation reflect our commitment to excellence.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Precision in presentation directly correlates with precision in clinical care. The visual aspects of our service create immediate confidence in our professional standards and attention to detail.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Presentation Standards</h4>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse border border-gray-300 rounded-lg">
            <thead>
              <tr class="bg-gray-50">
                <th class="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Area</th>
                <th class="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Standard</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="border border-gray-300 px-4 py-3 font-medium">Personal Presentation</td>
                <td class="border border-gray-300 px-4 py-3 text-gray-700">Impeccable, clean, proper uniform, appropriate grooming</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-3 font-medium">Work Area</td>
                <td class="border border-gray-300 px-4 py-3 text-gray-700">Organised, never cluttered or chaotic</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-3 font-medium">Clinical Equipment</td>
                <td class="border border-gray-300 px-4 py-3 text-gray-700">Clean and well-maintained</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-3 font-medium">Documentation</td>
                <td class="border border-gray-300 px-4 py-3 text-gray-700">Pristine, professional, no errors or messiness</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <h5 class="font-semibold text-amber-800 mb-2">💡 Remember</h5>
        <p class="text-amber-700">First impressions set expectations for clinical competence. Presentation isn't superficial—it's a promise of the standard of care you deliver.</p>
      </div>
    `
  },
  {
    id: 4,
    title: "Absolute Discretion",
    subtitle: "Privacy Beyond Compliance",
    description: "We exceed basic confidentiality requirements, understanding that discretion is about dignity as much as data protection.",
    icon: Shield,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Absolute Discretion</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"Privacy Beyond Compliance"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We exceed basic confidentiality requirements, understanding that discretion is about dignity as much as data protection.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Exceptional care providers recognise that privacy extends beyond legal requirements to encompass the protection of dignity and personal circumstances. True discretion means the patient controls their own narrative and information.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Discretion Guidelines</h4>
        <div class="space-y-4">
          <div class="bg-white border border-gray-200 rounded-lg p-4">
            <h5 class="font-semibold text-gray-900 mb-2">🚫 Public Discussions</h5>
            <p class="text-gray-700 text-sm">Never discuss patients in public spaces, even without naming them</p>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-4">
            <h5 class="font-semibold text-gray-900 mb-2">👀 Visible Identification</h5>
            <p class="text-gray-700 text-sm">Be mindful of visible badges, paperwork, or equipment that identifies your role</p>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-4">
            <h5 class="font-semibold text-gray-900 mb-2">🏠 Privacy Implications</h5>
            <p class="text-gray-700 text-sm">Consider where you park, make calls, and transport materials</p>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-4">
            <h5 class="font-semibold text-gray-900 mb-2">🤝 Public Interactions</h5>
            <p class="text-gray-700 text-sm">Never acknowledge your relationship with a patient in public unless they acknowledge you first</p>
          </div>
        </div>
      </div>

      <div class="bg-red-50 border border-red-200 rounded-lg p-6">
        <h5 class="font-semibold text-red-800 mb-2">⚠️ Important</h5>
        <p class="text-red-700">Never contact patients outside of Livaware hours or knowledge, even with good intentions. Use only authorized channels for communication.</p>
      </div>
    `
  },
  {
    id: 5,
    title: "Uncompromising Reliability",
    subtitle: "The Foundation of Trust",
    description: "We do what we say we will do, when we say we will do it, without exception.",
    icon: Handshake,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Uncompromising Reliability</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"The Foundation of Trust"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We do what we say we will do, when we say we will do it, without exception. If circumstances prevent this, we communicate proactively.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Perfect reliability creates the foundation upon which all other care is built. When reliability is absolute, patients can focus on their health journey rather than monitoring whether commitments will be kept.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Reliability Standards</h4>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="space-y-4">
            <div class="bg-white border-l-4 border-blue-600 p-4 rounded">
              <h5 class="font-semibold text-gray-900 mb-1">⏰ Punctuality</h5>
              <p class="text-gray-700 text-sm">Arrive at the exact time promised, not just within a window</p>
            </div>
            <div class="bg-white border-l-4 border-blue-600 p-4 rounded">
              <h5 class="font-semibold text-gray-900 mb-1">✅ Promise Fulfilment</h5>
              <p class="text-gray-700 text-sm">Complete all promised actions without fail</p>
            </div>
            <div class="bg-white border-l-4 border-blue-600 p-4 rounded">
              <h5 class="font-semibold text-gray-900 mb-1">🎯 Commitment</h5>
              <p class="text-gray-700 text-sm">Follow through on every commitment, no matter how small</p>
            </div>
          </div>
          <div class="space-y-4">
            <div class="bg-white border-l-4 border-green-500 p-4 rounded">
              <h5 class="font-semibold text-gray-900 mb-1">📢 Communication</h5>
              <p class="text-gray-700 text-sm">Communicate before deadlines, not after, if issues arise</p>
            </div>
            <div class="bg-white border-l-4 border-green-500 p-4 rounded">
              <h5 class="font-semibold text-gray-900 mb-1">📝 Documentation</h5>
              <p class="text-gray-700 text-sm">Maintain perfect documentation completion rates</p>
            </div>
            <div class="bg-white border-l-4 border-green-500 p-4 rounded">
              <h5 class="font-semibold text-gray-900 mb-1">🚀 Proactivity</h5>
              <p class="text-gray-700 text-sm">Never require patients to remind you of agreed actions</p>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <h5 class="font-semibold text-amber-800 mb-2">💡 Remember</h5>
        <p class="text-amber-700">In healthcare, reliability isn't just about satisfaction—it's about safety and trust. A forgotten follow-up call can have serious consequences.</p>
      </div>
    `
  },
  {
    id: 6,
    title: "Perfect Communication",
    subtitle: "Clear, Compassionate, Complete",
    description: "We communicate with a level of clarity, empathy, and thoroughness that leaves no room for misunderstanding.",
    icon: MessageCircle,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Perfect Communication</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"Clear, Compassionate, Complete"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We communicate with a level of clarity, empathy, and thoroughness that leaves no room for misunderstanding or anxiety.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Communication excellence in healthcare means ensuring understanding while preserving dignity. Information delivered with both precision and compassion becomes therapeutic in itself, reducing uncertainty and building confidence.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Communication Best Practices</h4>
        <div class="space-y-6">
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-blue-600 text-lg">🧠</span>
              </div>
              <div>
                <h5 class="font-semibold text-gray-900 mb-2">Explaining Clinical Matters</h5>
                <p class="text-gray-700 text-sm">Use accessible language without talking down. Explain in terms patients can understand while maintaining professionalism.</p>
              </div>
            </div>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-green-600 text-lg">✔️</span>
              </div>
              <div>
                <h5 class="font-semibold text-gray-900 mb-2">Confirming Understanding</h5>
                <p class="text-gray-700 text-sm">Don't assume understanding; actively confirm. Ask "What questions do you have?" rather than "Do you understand?"</p>
              </div>
            </div>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-orange-600 text-lg">❤️</span>
              </div>
              <div>
                <h5 class="font-semibold text-gray-900 mb-2">Non-Verbal Communication</h5>
                <p class="text-gray-700 text-sm">Maintain warm, attentive demeanour despite time pressures. Your body language speaks as loudly as your words.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-green-50 border border-green-200 rounded-lg p-6">
        <h5 class="font-semibold text-green-800 mb-2">🌟 Excellence Standard</h5>
        <p class="text-green-700">After your interaction, the patient should feel both fully informed and emotionally supported, with absolute clarity about what happens next.</p>
      </div>
    `
  },
  {
    id: 7,
    title: "Sovereign Territory Respect",
    subtitle: "Their Home, Their Rules",
    description: "We recognise that we work in the patient's domain, adapting to their environment and preferences.",
    icon: Home,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Sovereign Territory Respect</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"Their Home, Their Rules"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We recognise that we work in the patient's domain, not ours. Their preferences about how things are done in their home take precedence over our convenience.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Delivering exceptional care means adapting to the patient's environment rather than imposing our systems. Respecting their domain acknowledges their autonomy and dignity even amidst complex care needs.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Respect in Practice</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="space-y-4">
            <div class="bg-white border border-gray-200 rounded-lg p-4">
              <h5 class="font-semibold text-gray-900 mb-2 flex items-center">
                <span class="text-blue-600 mr-2">🚪</span>
                Facilities & Items
              </h5>
              <p class="text-gray-700 text-sm">Ask permission before using facilities or moving items, even for clinical purposes</p>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-4">
              <h5 class="font-semibold text-gray-900 mb-2 flex items-center">
                <span class="text-blue-600 mr-2">👞</span>
                Household Customs
              </h5>
              <p class="text-gray-700 text-sm">Learn and respect customs like shoes on/off, preferred entrance, etc.</p>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-4">
              <h5 class="font-semibold text-gray-900 mb-2 flex items-center">
                <span class="text-blue-600 mr-2">🩺</span>
                Clinical Procedures
              </h5>
              <p class="text-gray-700 text-sm">Adapt clinical procedures to home routines when safe to do so</p>
            </div>
          </div>
          <div class="space-y-4">
            <div class="bg-white border border-gray-200 rounded-lg p-4">
              <h5 class="font-semibold text-gray-900 mb-2 flex items-center">
                <span class="text-blue-600 mr-2">🙏</span>
                Cultural Considerations
              </h5>
              <p class="text-gray-700 text-sm">Be mindful of cultural and religious considerations specific to the home</p>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-4">
              <h5 class="font-semibold text-gray-900 mb-2 flex items-center">
                <span class="text-blue-600 mr-2">👥</span>
                Patient Preferences
              </h5>
              <p class="text-gray-700 text-sm">Respect preferences for how they're addressed, when care is delivered, and who is present</p>
            </div>
            <div class="bg-white border border-gray-200 rounded-lg p-4">
              <h5 class="font-semibold text-gray-900 mb-2 flex items-center">
                <span class="text-blue-600 mr-2">🤝</span>
                Guest Etiquette
              </h5>
              <p class="text-gray-700 text-sm">Acknowledge that you are a guest in their space, regardless of clinical authority</p>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h5 class="font-semibold text-blue-800 mb-2">💬 Instead of saying:</h5>
        <p class="text-blue-700 mb-2">"I need to set up my equipment here"</p>
        <h5 class="font-semibold text-blue-800 mb-2">✨ Try saying:</h5>
        <p class="text-blue-700">"Would it work for you if I set up here, or would another spot be better?"</p>
      </div>
    `
  },
  {
    id: 8,
    title: "Ownership of Outcomes",
    subtitle: "No Passing the Buck",
    description: "We take complete responsibility for patient outcomes within our sphere of influence.",
    icon: UserShield,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Ownership of Outcomes</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"No Passing the Buck"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We take complete responsibility for patient outcomes within our sphere of influence, never attributing challenges to external factors or other services. One person's mistake is all of our mistake.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Superior care providers serve as advocates and problem-solvers within complex healthcare systems. Taking ownership means the patient experiences a seamless service regardless of the internal or external challenges being navigated.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Ownership in Action</h4>
        <div class="space-y-6">
          <div class="bg-white border-l-4 border-blue-600 p-6 rounded-lg">
            <h5 class="font-semibold text-gray-900 mb-3 flex items-center">
              <span class="text-blue-600 mr-3 text-lg">👨‍💼</span>
              Personal Responsibility
            </h5>
            <p class="text-gray-700">Coordinate with other services rather than leaving it to the patient. Be the bridge between different healthcare providers.</p>
          </div>
          
          <div class="bg-white border-l-4 border-green-500 p-6 rounded-lg">
            <h5 class="font-semibold text-gray-900 mb-3 flex items-center">
              <span class="text-green-500 mr-3 text-lg">💡</span>
              Solution-Oriented Approach
            </h5>
            <p class="text-gray-700">Focus on solutions when faced with system barriers. Look for ways around obstacles rather than explaining why something can't be done.</p>
          </div>
          
          <div class="bg-white border-l-4 border-orange-500 p-6 rounded-lg">
            <h5 class="font-semibold text-gray-900 mb-3 flex items-center">
              <span class="text-orange-500 mr-3 text-lg">🛡️</span>
              Patient Advocate
            </h5>
            <p class="text-gray-700">View yourself as the patient's advocate within the healthcare system. Fight for their needs and navigate complexity on their behalf.</p>
          </div>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
          <h5 class="font-semibold text-red-800 mb-2">❌ Avoid</h5>
          <ul class="text-red-700 text-sm space-y-1">
            <li>"This happened because the pharmacy..."</li>
            <li>"The GP didn't respond to..."</li>
            <li>"It's not our responsibility to..."</li>
          </ul>
        </div>
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h5 class="font-semibold text-green-800 mb-2">✅ Instead</h5>
          <ul class="text-green-700 text-sm space-y-1">
            <li>"I will resolve this for you"</li>
            <li>"Let me coordinate this directly"</li>
            <li>"I'll follow up until this is sorted"</li>
          </ul>
        </div>
      </div>

      <div class="bg-green-50 border border-green-200 rounded-lg p-6">
        <h5 class="font-semibold text-green-800 mb-2">🌟 Excellence Standard</h5>
        <p class="text-green-700">The patient should never feel they are navigating complex systems alone or hearing excuses rather than receiving solutions.</p>
      </div>
    `
  },
  {
    id: 9,
    title: "Flawless Transitions",
    subtitle: "Seamless Continuity of Care",
    description: "We ensure transitions between nurses, shifts, or services are invisible to the patient.",
    icon: RefreshCw,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Flawless Transitions</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"Seamless Continuity of Care"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We ensure transitions between nurses, shifts, or services are invisible to the patient in terms of quality and consistency.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          Excellence in complex care requires that transitions between providers remain imperceptible to the patient. The comprehensive transfer of both clinical information and personal preferences enables a continuous experience of the highest quality care.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Seamless Handovers</h4>
        <div class="space-y-4">
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-blue-600 text-lg">📋</span>
              </div>
              <div>
                <h5 class="font-semibold text-gray-900 mb-2">Comprehensive Documentation</h5>
                <p class="text-gray-700 text-sm mb-3">Document patient preferences and important details meticulously for colleagues</p>
                <div class="bg-blue-50 p-3 rounded text-xs text-blue-800">
                  <strong>Example:</strong> "Prefers tea with one sugar at 9 AM, likes bedroom window slightly open, enjoys discussing gardening"
                </div>
              </div>
            </div>
          </div>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-green-600 text-lg">👥</span>
              </div>
              <div>
                <h5 class="font-semibold text-gray-900 mb-2">Team Consistency</h5>
                <p class="text-gray-700 text-sm mb-3">Maintain consistency in how care is delivered across the team</p>
                <div class="bg-green-50 p-3 rounded text-xs text-green-800">
                  <strong>Key:</strong> Never contradict a colleague's approach in front of a patient—discuss differences privately
                </div>
              </div>
            </div>
          </div>
          
          <div class="bg-white border border-gray-200 rounded-lg p-6">
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-orange-600 text-lg">☕</span>
              </div>
              <div>
                <h5 class="font-semibold text-gray-900 mb-2">Personal Touch Details</h5>
                <p class="text-gray-700 text-sm mb-3">Document every personal preference with the same attention as clinical requirements</p>
                <div class="bg-amber-50 p-3 rounded text-xs text-amber-800">
                  <strong>Details matter:</strong> Morning coffee preparation, newspaper placement, magazine sections, bedtime routines
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-blue-600 text-white rounded-lg p-6">
        <h5 class="font-semibold mb-2 flex items-center">
          <span class="mr-2">⭐</span>
          Remember
        </h5>
        <p class="text-blue-100">To the patient, we are Livaware, not individual practitioners. The experience should be consistently excellent regardless of which nurse visits.</p>
      </div>
    `
  },
  {
    id: 10,
    title: "Beyond Expectations",
    subtitle: "The Defining Difference",
    description: "We consistently go beyond basic requirements to deliver unexpected touches that elevate the care experience.",
    icon: Rocket,
    content: `
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Beyond Expectations</h3>
      <div class="mb-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
          <p class="text-blue-800 font-medium">"The Defining Difference"</p>
        </div>
        <p class="text-gray-700 mb-4">
          We consistently go beyond basic requirements to deliver unexpected touches that elevate the care experience.
        </p>
      </div>
      
      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">World-Class Care Principle</h4>
        <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">
          The hallmark of truly exceptional care is not merely meeting needs but creating moments of unexpected excellence. These thoughtful extensions of service demonstrate profound attention to the individual's holistic wellbeing.
        </p>
      </div>

      <div class="mb-8">
        <h4 class="text-xl font-semibold text-gray-900 mb-4">Excellence in Action</h4>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="space-y-4">
            <div class="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-5">
              <div class="flex items-center mb-3">
                <span class="text-blue-600 text-xl mr-3">🎂</span>
                <h5 class="font-semibold text-gray-900">Personal Milestones</h5>
              </div>
              <p class="text-gray-700 text-sm">Remember and acknowledge important personal events and milestones</p>
            </div>
            
            <div class="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-5">
              <div class="flex items-center mb-3">
                <span class="text-green-500 text-xl mr-3">❤️</span>
                <h5 class="font-semibold text-gray-900">Unspoken Needs</h5>
              </div>
              <p class="text-gray-700 text-sm">Notice and respond to unspoken needs or concerns</p>
            </div>
            
            <div class="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-lg p-5">
              <div class="flex items-center mb-3">
                <span class="text-orange-500 text-xl mr-3">☀️</span>
                <h5 class="font-semibold text-gray-900">Comfort & Joy</h5>
              </div>
              <p class="text-gray-700 text-sm">Find opportunities to make difficult healthcare journeys more comfortable</p>
            </div>
          </div>
          
          <div class="space-y-4">
            <div class="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-5">
              <div class="flex items-center mb-3">
                <span class="text-purple-600 text-xl mr-3">😊</span>
                <h5 class="font-semibold text-gray-900">Quality of Life</h5>
              </div>
              <p class="text-gray-700 text-sm">Personalise care beyond clinical requirements to address quality of life</p>
            </div>
            
            <div class="bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg p-5">
              <div class="flex items-center mb-3">
                <span class="text-indigo-600 text-xl mr-3">⚙️</span>
                <h5 class="font-semibold text-gray-900">System Improvements</h5>
              </div>
              <p class="text-gray-700 text-sm">Don't just solve problems—improve systems so they don't reoccur</p>
            </div>
            
            <div class="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-lg p-5">
              <div class="flex items-center mb-3">
                <span class="text-teal-600 text-xl mr-3">🌐</span>
                <h5 class="font-semibold text-gray-900">Additional Resources</h5>
              </div>
              <p class="text-gray-700 text-sm">Connect patients with additional resources that could benefit them</p>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-xl p-8 text-center">
        <div class="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span class="text-white text-2xl">⭐</span>
        </div>
        <h5 class="text-xl font-semibold mb-3">The Livaware Difference</h5>
        <p class="text-blue-100 text-lg">Excellence is not a destination but a way of being. Every interaction is an opportunity to create an exceptional experience that patients remember and value.</p>
      </div>
    `
  }
];

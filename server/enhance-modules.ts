import { enhanceContentWithAI } from './ai-content-generator';

// Enhanced nursing-focused content for modules
export async function createEnhancedModuleContent() {
  
  // Module 1: End of Life Care Fundamentals - Enhanced for both audiences
  const module1ClinicianEnhanced = `
    <h3 class="text-2xl font-bold text-gray-900 mb-6">End of Life Care Fundamentals - Clinical Nursing Practice</h3>
    
    <div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
      <h4 class="text-lg font-semibold text-blue-800 mb-2">Nursing Leadership in End of Life Care</h4>
      <p class="text-blue-700 mb-3">
        As registered nurses, we are uniquely positioned to provide compassionate, evidence-based care that honors dignity while managing complex clinical needs. Nurses spend the most time with patients and families, making our observations and interventions crucial for quality end-of-life care.
      </p>
      <div class="bg-blue-100 p-4 rounded-lg mt-4">
        <p class="text-blue-800 font-medium text-sm"><strong>Nursing Principle:</strong> "Our presence is as important as our clinical skills - sometimes the most therapeutic intervention is simply being there."</p>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Comprehensive Nursing Assessment Framework</h4>
      <div class="bg-green-50 p-4 rounded-lg mb-4">
        <h5 class="font-semibold text-green-800 mb-2">The Nursing "COMFORT" Assessment Model:</h5>
        <div class="grid md:grid-cols-2 gap-4 text-sm">
          <div class="space-y-2">
            <p><strong>C - Communication:</strong> How is the patient expressing their needs? Non-verbal cues?</p>
            <p><strong>O - Oxygenation:</strong> Breathing patterns, oxygen saturation, respiratory distress signs</p>
            <p><strong>M - Mobility:</strong> Functional status, pressure area risks, positioning needs</p>
            <p><strong>F - Functioning:</strong> ADLs, cognitive function, swallowing ability</p>
          </div>
          <div class="space-y-2">
            <p><strong>O - Oral intake:</strong> Appetite, hydration status, nutritional needs</p>
            <p><strong>R - Rest and sleep:</strong> Sleep patterns, fatigue levels, day/night confusion</p>
            <p><strong>T - Total pain:</strong> Physical, emotional, social, spiritual dimensions</p>
          </div>
        </div>
      </div>
      
      <div class="bg-orange-50 p-4 rounded-lg">
        <h5 class="font-semibold text-orange-800 mb-2">Essential Nursing Observations:</h5>
        <ul class="text-orange-700 text-sm space-y-1 ml-4">
          <li>• <strong>Behavioral changes:</strong> Withdrawal, agitation, calling out for deceased relatives</li>
          <li>• <strong>Physical changes:</strong> Skin mottling, decreased urine output, temperature variations</li>
          <li>• <strong>Breathing patterns:</strong> Cheyne-Stokes breathing, apnea periods, secretions</li>
          <li>• <strong>Family dynamics:</strong> Coping mechanisms, cultural practices, support systems</li>
          <li>• <strong>Environmental factors:</strong> Noise levels, lighting, privacy needs</li>
        </ul>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Evidence-Based Nursing Interventions</h4>
      <div class="space-y-4">
        <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
          <h5 class="font-semibold text-purple-800 mb-2">Physical Comfort Measures</h5>
          <div class="text-sm text-purple-700 space-y-2">
            <p><strong>Positioning:</strong> Turn every 2 hours, use pressure-relieving mattress, support with pillows</p>
            <p><strong>Mouth care:</strong> Gentle cleaning every 2-4 hours, lip balm, ice chips if appropriate</p>
            <p><strong>Skin integrity:</strong> Barrier creams, gentle cleansing, monitor for breakdown</p>
            <p><strong>Temperature regulation:</strong> Lightweight blankets, fan for air circulation, cooling measures</p>
          </div>
        </div>
        
        <div class="border-2 border-indigo-200 rounded-lg p-4 bg-indigo-50">
          <h5 class="font-semibold text-indigo-800 mb-2">Emotional and Spiritual Support</h5>
          <div class="text-sm text-indigo-700 space-y-2">
            <p><strong>Therapeutic presence:</strong> Active listening, sitting with patient, maintaining eye contact</p>
            <p><strong>Family education:</strong> Explain what's happening, normalize grief responses, provide resources</p>
            <p><strong>Cultural sensitivity:</strong> Respect religious practices, dietary requirements, family customs</p>
            <p><strong>Memory making:</strong> Facilitate hand/footprints, photos, letter writing when appropriate</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibant text-gray-900 mb-4">Nursing Documentation and Communication</h4>
      <div class="bg-gray-50 p-4 rounded-lg">
        <h5 class="font-semibold text-gray-800 mb-2">Essential Documentation Elements:</h5>
        <div class="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <p><strong>Clinical observations:</strong> Vital signs trends, symptom assessment scores</p>
            <p><strong>Interventions provided:</strong> Medications given, comfort measures applied</p>
            <p><strong>Patient responses:</strong> Effectiveness of interventions, side effects</p>
          </div>
          <div>
            <p><strong>Family interactions:</strong> Information shared, concerns raised, support provided</p>
            <p><strong>Advance directives:</strong> DNR status, treatment preferences documented</p>
            <p><strong>MDT communication:</strong> Handovers to colleagues, specialist referrals</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Self-Care for Nursing Staff</h4>
      <div class="bg-amber-50 border-l-4 border-amber-500 p-4">
        <h5 class="font-semibold text-amber-800 mb-2">Recognizing Compassion Fatigue:</h5>
        <div class="text-amber-700 text-sm space-y-2">
          <p><strong>Early signs:</strong> Emotional exhaustion, cynicism, feeling overwhelmed by patient needs</p>
          <p><strong>Physical symptoms:</strong> Sleep disturbances, headaches, frequent illnesses</p>
          <p><strong>Professional impact:</strong> Avoiding certain patients, decreased empathy, job dissatisfaction</p>
        </div>
        <div class="mt-4 p-3 bg-amber-100 rounded-lg">
          <p class="text-amber-800 font-medium text-sm"><strong>Remember:</strong> Seeking support is not a sign of weakness - it's essential for providing quality care. Use clinical supervision, employee assistance programs, and peer support networks.</p>
        </div>
      </div>
    </div>
  `;

  const module1CarerEnhanced = `
    <h3 class="text-2xl font-bold text-gray-900 mb-6">End of Life Care Fundamentals - Compassionate Caring</h3>
    
    <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
      <h4 class="text-lg font-semibold text-pink-800 mb-2">Your Important Role in End of Life Care</h4>
      <p class="text-pink-700 mb-3">
        As a carer, you provide something irreplaceable - your gentle presence, kindness, and dedication to making someone's final journey as comfortable and dignified as possible. Every small act of care you provide makes a meaningful difference.
      </p>
      <div class="bg-pink-100 p-4 rounded-lg mt-4">
        <p class="text-pink-800 font-medium text-sm"><strong>Core Principle:</strong> "Sometimes the most important thing you can do is simply be there - your presence brings comfort even when words aren't enough."</p>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Understanding What End of Life Looks Like</h4>
      <div class="bg-blue-50 p-4 rounded-lg mb-4">
        <h5 class="font-semibold text-blue-800 mb-2">Changes You Might Notice (And How to Help):</h5>
        <div class="space-y-3 text-sm">
          <div class="border-l-2 border-blue-400 pl-3">
            <p class="text-blue-800 font-medium">Sleeping More Often</p>
            <p class="text-blue-700">This is normal. Let them rest, but talk gently when providing care - they may still hear you. Keep the room peaceful and comfortable.</p>
          </div>
          <div class="border-l-2 border-blue-400 pl-3">
            <p class="text-blue-800 font-medium">Less Interest in Food or Drink</p>
            <p class="text-blue-700">Don't worry if they eat very little. Offer small sips of water or ice chips. Focus on keeping their mouth clean and comfortable.</p>
          </div>
          <div class="border-l-2 border-blue-400 pl-3">
            <p class="text-blue-800 font-medium">Changes in Breathing</p>
            <p class="text-blue-700">Breathing may become irregular or noisy. Position them comfortably, stay calm, and call for a nurse if you're concerned.</p>
          </div>
        </div>
      </div>
      
      <div class="bg-yellow-50 p-4 rounded-lg">
        <h5 class="font-semibold text-yellow-800 mb-2">When to Ask for Help:</h5>
        <ul class="text-yellow-700 text-sm space-y-1 ml-4">
          <li>• The person seems to be in pain or distress</li>
          <li>• Family members are upset and need support</li>
          <li>• You're unsure about what's happening or what to do</li>
          <li>• You feel overwhelmed or sad - this is completely normal</li>
        </ul>
        <div class="mt-3 p-3 bg-yellow-100 rounded-lg">
          <p class="text-yellow-800 text-sm"><strong>Remember:</strong> There's always someone to help you. Never hesitate to call a nurse or your supervisor if you need guidance or support.</p>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Simple Ways to Provide Comfort</h4>
      <div class="space-y-4">
        <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
          <h5 class="font-semibold text-green-800 mb-2">Physical Comfort</h5>
          <div class="text-sm text-green-700 space-y-2">
            <p><strong>Gentle touch:</strong> Hold their hand, stroke their arm gently - human touch is very comforting</p>
            <p><strong>Positioning:</strong> Help them find a comfortable position with pillows and blankets</p>
            <p><strong>Personal care:</strong> Keep them clean and dry with gentle, respectful care</p>
            <p><strong>Environment:</strong> Adjust lighting, reduce noise, play soft music if they enjoy it</p>
          </div>
        </div>
        
        <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
          <h5 class="font-semibold text-blue-800 mb-2">Emotional Support</h5>
          <div class="text-sm text-blue-700 space-y-2">
            <p><strong>Listen:</strong> If they want to talk, listen without judging or trying to fix things</p>
            <p><strong>Reassure:</strong> Let them know they're not alone and that you're there to help</p>
            <p><strong>Respect wishes:</strong> Honor their preferences about visitors, activities, or routines</p>
            <p><strong>Share memories:</strong> If appropriate, talk about happy memories or read favorite stories</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Supporting Families During Difficult Times</h4>
      <div class="bg-purple-50 p-4 rounded-lg">
        <h5 class="font-semibold text-purple-800 mb-2">How You Can Help Families:</h5>
        <ul class="text-purple-700 text-sm space-y-2 ml-4">
          <li>• <strong>Be a calm presence:</strong> Your steady, gentle manner helps everyone feel more at ease</li>
          <li>• <strong>Share observations:</strong> Tell them about peaceful moments or small improvements you've noticed</li>
          <li>• <strong>Practical support:</strong> Offer tea, tissues, or help with making phone calls</li>
          <li>• <strong>Respect their grief:</strong> It's okay if people cry, get angry, or need space</li>
          <li>• <strong>Include them in care:</strong> Show family members how they can help with simple comfort measures</li>
        </ul>
        <div class="mt-4 p-3 bg-purple-100 rounded-lg">
          <p class="text-purple-800 font-medium text-sm"><strong>Important:</strong> Every family is different. Some want to be very involved, others prefer to step back. Follow their lead and respect their choices.</p>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Looking After Yourself</h4>
      <div class="bg-amber-50 border-l-4 border-amber-500 p-4">
        <h5 class="font-semibold text-amber-800 mb-2">Your Wellbeing Matters Too:</h5>
        <div class="text-amber-700 text-sm space-y-2">
          <p><strong>It's normal to feel sad:</strong> Caring for someone who is dying can be emotionally challenging</p>
          <p><strong>Take breaks:</strong> Step outside for fresh air, have a cup of tea, talk to a colleague</p>
          <p><strong>Talk about your feelings:</strong> Share your experiences with your supervisor or trusted colleagues</p>
          <p><strong>Remember the positive:</strong> You're providing comfort and dignity when it matters most</p>
        </div>
        <div class="mt-4 p-3 bg-amber-100 rounded-lg">
          <p class="text-amber-800 font-medium text-sm"><strong>Remember:</strong> Taking care of yourself isn't selfish - it helps you give better care to others. Ask for support when you need it.</p>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Working as Part of the Care Team</h4>
      <div class="bg-indigo-50 p-4 rounded-lg">
        <h5 class="font-semibold text-indigo-800 mb-2">Your Valuable Contribution:</h5>
        <ul class="text-indigo-700 text-sm space-y-1 ml-4">
          <li>• <strong>Share what you notice:</strong> You spend time with patients and see changes that others might miss</li>
          <li>• <strong>Follow care plans:</strong> Work with nurses and doctors to provide consistent care</li>
          <li>• <strong>Document important changes:</strong> Write notes about how the person is doing</li>
          <li>• <strong>Learn from others:</strong> Ask questions and learn from experienced team members</li>
          <li>• <strong>Be proud of your role:</strong> The compassionate care you provide makes a real difference</li>
        </ul>
      </div>
    </div>
  `;

  return {
    module1Clinician: module1ClinicianEnhanced,
    module1Carer: module1CarerEnhanced
  };
}

// Pain Management Module Enhanced Content
export async function createPainManagementContent() {
  
  const painClinicianEnhanced = `
    <h3 class="text-2xl font-bold text-gray-900 mb-6">Pain Assessment and Management - Advanced Nursing Practice</h3>
    
    <div class="bg-red-50 border-l-4 border-red-600 p-6 mb-6">
      <h4 class="text-lg font-semibold text-red-800 mb-2">Nursing Excellence in Pain Management</h4>
      <p class="text-red-700 mb-3">
        As nurses, we are the frontline defenders against unnecessary suffering. Our comprehensive pain assessment skills, combined with evidence-based interventions and compassionate advocacy, ensure patients receive optimal pain relief while maintaining their dignity and autonomy.
      </p>
      <div class="bg-red-100 p-4 rounded-lg mt-4">
        <p class="text-red-800 font-medium text-sm"><strong>Nursing Responsibility:</strong> "Pain assessment is our professional duty; pain relief is our moral imperative; pain prevention is our clinical excellence."</p>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Advanced Nursing Pain Assessment Protocol</h4>
      <div class="bg-blue-50 p-4 rounded-lg mb-4">
        <h5 class="font-semibold text-blue-800 mb-2">The "NOURISH" Assessment Framework:</h5>
        <div class="grid md:grid-cols-2 gap-4 text-sm">
          <div class="space-y-2">
            <p><strong>N - Nature of pain:</strong> Sharp, burning, cramping, throbbing - use patient's words</p>
            <p><strong>O - Onset and duration:</strong> When did it start? How long does it last?</p>
            <p><strong>U - Understanding impact:</strong> How does pain affect daily activities, sleep, mood?</p>
            <p><strong>R - Relief measures:</strong> What helps? What makes it worse? Previous treatments?</p>
          </div>
          <div class="space-y-2">
            <p><strong>I - Intensity scoring:</strong> Use validated scales appropriate for patient population</p>
            <p><strong>S - Site and radiation:</strong> Exact location, does it spread? Use body maps</p>
            <p><strong>H - Holistic factors:</strong> Fear, anxiety, cultural beliefs, family concerns</p>
          </div>
        </div>
      </div>
      
      <div class="bg-orange-50 p-4 rounded-lg">
        <h5 class="font-semibold text-orange-800 mb-2">Specialized Assessment Considerations:</h5>
        <div class="text-sm text-orange-700 space-y-2">
          <p><strong>Cognitive impairment:</strong> Use behavioral pain indicators (PAINAD scale), observe facial expressions, vocalizations</p>
          <p><strong>Cultural sensitivity:</strong> Understand different expressions of pain, family involvement preferences, religious considerations</p>
          <p><strong>Age-specific approaches:</strong> Pediatric pain scales, geriatric polypharmacy considerations, developmental understanding</p>
          <p><strong>Communication barriers:</strong> Language differences, hearing impairments, intubated patients</p>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Evidence-Based Nursing Interventions</h4>
      <div class="space-y-4">
        <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
          <h5 class="font-semibold text-green-800 mb-2">Pharmacological Management - Nursing Responsibilities</h5>
          <div class="text-sm text-green-700 space-y-2">
            <p><strong>Medication administration:</strong> Right drug, dose, route, time, patient - plus right documentation</p>
            <p><strong>Monitoring effectiveness:</strong> Regular pain scores, functional improvement, quality of life measures</p>
            <p><strong>Side effect management:</strong> Anticipate constipation, nausea, sedation - implement prevention strategies</p>
            <p><strong>Patient education:</strong> Explain medications, address fears about addiction, demonstrate proper use</p>
          </div>
        </div>
        
        <div class="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
          <h5 class="font-semibold text-purple-800 mb-2">Non-Pharmacological Interventions</h5>
          <div class="text-sm text-purple-700 space-y-2">
            <p><strong>Positioning and movement:</strong> Proper body alignment, pressure relief, gentle mobilization</p>
            <p><strong>Heat and cold therapy:</strong> Warm compresses for muscle pain, cold packs for inflammation</p>
            <p><strong>Relaxation techniques:</strong> Deep breathing, progressive muscle relaxation, guided imagery</p>
            <p><strong>Distraction methods:</strong> Music therapy, conversation, activities, television, reading</p>
            <p><strong>Massage and touch:</strong> Gentle therapeutic touch, family involvement in comfort measures</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Complex Pain Scenarios - Nursing Protocols</h4>
      <div class="space-y-4">
        <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <h5 class="font-semibold text-red-800 mb-2">Breakthrough Pain Management</h5>
          <div class="text-sm text-red-700 space-y-2">
            <p><strong>Assessment priority:</strong> Rapid onset (15-30 minutes), severe intensity, impacts function</p>
            <p><strong>Nursing actions:</strong> Immediate comfort measures, notify prescriber, document triggers</p>
            <p><strong>Patient education:</strong> Early reporting, rescue medication use, activity modification</p>
          </div>
        </div>
        
        <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <h5 class="font-semibold text-yellow-800 mb-2">Total Pain Assessment</h5>
          <div class="text-sm text-yellow-700 space-y-2">
            <p><strong>Physical dimension:</strong> Disease progression, treatment side effects, co-morbidities</p>
            <p><strong>Emotional dimension:</strong> Anxiety, depression, fear of death, loss of control</p>
            <p><strong>Social dimension:</strong> Family burden, financial concerns, role changes, isolation</p>
            <p><strong>Spiritual dimension:</strong> Loss of meaning, religious doubts, existential distress</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Quality Improvement and Documentation</h4>
      <div class="bg-gray-50 p-4 rounded-lg">
        <h5 class="font-semibold text-gray-800 mb-2">Nursing Documentation Standards:</h5>
        <div class="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <p><strong>Assessment data:</strong> Pain scores, behavioral observations, functional impact</p>
            <p><strong>Interventions provided:</strong> Medications, position changes, comfort measures</p>
            <p><strong>Patient responses:</strong> Effectiveness ratings, side effects, satisfaction</p>
          </div>
          <div>
            <p><strong>Education provided:</strong> Information shared with patient/family, understanding demonstrated</p>
            <p><strong>Communication:</strong> Provider notifications, family conferences, care plan updates</p>
            <p><strong>Outcomes:</strong> Goal achievement, quality of life improvements, complications prevented</p>
          </div>
        </div>
        <div class="mt-4 p-3 bg-gray-100 rounded-lg">
          <p class="text-gray-800 text-sm"><strong>Quality Metrics:</strong> Pain assessment within 30 minutes of reporting, interventions within 60 minutes, reassessment within 2 hours of intervention.</p>
        </div>
      </div>
    </div>
  `;

  const painCarerEnhanced = `
    <h3 class="text-2xl font-bold text-gray-900 mb-6">Pain Assessment and Management - Compassionate Care Approach</h3>
    
    <div class="bg-pink-50 border-l-4 border-pink-600 p-6 mb-6">
      <h4 class="text-lg font-semibold text-pink-800 mb-2">Understanding Pain When Someone Can't Tell You</h4>
      <p class="text-pink-700 mb-3">
        Sometimes people experiencing pain can't tell us directly - they might be too weak, confused, or unconscious. As a carer, you become their voice. Learning to recognize pain and knowing how to help makes you an essential part of their comfort and dignity.
      </p>
      <div class="bg-pink-100 p-4 rounded-lg mt-4">
        <p class="text-pink-800 font-medium text-sm"><strong>Your Role:</strong> "You are often the first to notice when someone is in pain and the last to leave their side. Your observations and gentle care make all the difference."</p>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Recognizing Pain When Words Aren't Enough</h4>
      <div class="bg-blue-50 p-4 rounded-lg mb-4">
        <h5 class="font-semibold text-blue-800 mb-2">What to Look For:</h5>
        <div class="space-y-3 text-sm">
          <div class="border-l-2 border-blue-400 pl-3">
            <p class="text-blue-800 font-medium">Facial Expressions</p>
            <p class="text-blue-700">Frowning, grimacing, clenched teeth, tense forehead, closed eyes tightly</p>
          </div>
          <div class="border-l-2 border-blue-400 pl-3">
            <p class="text-blue-800 font-medium">Body Language</p>
            <p class="text-blue-700">Restlessness, guarding (protecting) a body part, tense muscles, curled up position</p>
          </div>
          <div class="border-l-2 border-blue-400 pl-3">
            <p class="text-blue-800 font-medium">Sounds and Breathing</p>
            <p class="text-blue-700">Moaning, crying out, rapid breathing, holding breath, sighing frequently</p>
          </div>
          <div class="border-l-2 border-blue-400 pl-3">
            <p class="text-blue-800 font-medium">Behavior Changes</p>
            <p class="text-blue-700">More confused, not eating, trouble sleeping, not wanting to move, becoming withdrawn</p>
          </div>
        </div>
      </div>
      
      <div class="bg-yellow-50 p-4 rounded-lg">
        <h5 class="font-semibold text-yellow-800 mb-2">Important Things to Remember:</h5>
        <ul class="text-yellow-700 text-sm space-y-1 ml-4">
          <li>• People show pain differently - some cry, others become very quiet</li>
          <li>• Just because someone isn't complaining doesn't mean they're not in pain</li>
          <li>• Changes in behavior often mean something is wrong</li>
          <li>• Trust your instincts - if you think someone is uncomfortable, they probably are</li>
        </ul>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Simple Ways to Help with Pain</h4>
      <div class="space-y-4">
        <div class="border-2 border-green-200 rounded-lg p-4 bg-green-50">
          <h5 class="font-semibold text-green-800 mb-2">Comfort Measures You Can Provide</h5>
          <div class="text-sm text-green-700 space-y-2">
            <p><strong>Gentle positioning:</strong> Help them find a comfortable position, use pillows for support</p>
            <p><strong>Warmth and cooling:</strong> Warm blanket for aches, cool cloth for fever or headache</p>
            <p><strong>Gentle massage:</strong> Light rubbing of hands, feet, or shoulders if they enjoy it</p>
            <p><strong>Soothing environment:</strong> Dim lights, reduce noise, play calming music</p>
            <p><strong>Distraction:</strong> Gentle conversation, reading aloud, looking at photos together</p>
          </div>
        </div>
        
        <div class="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
          <h5 class="font-semibold text-blue-800 mb-2">When Someone Can Still Communicate</h5>
          <div class="text-sm text-blue-700 space-y-2">
            <p><strong>Ask gently:</strong> "Are you comfortable?" or "Where does it hurt?" rather than "Are you in pain?"</p>
            <p><strong>Listen carefully:</strong> They might use words like "sore," "tight," "burning," or "pressure"</p>
            <p><strong>Help them describe it:</strong> "Can you point to where it hurts?" or "Is it sharp or dull?"</p>
            <p><strong>Ask about what helps:</strong> "What position feels better?" or "Would you like me to adjust your pillows?"</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Working with Medications Safely</h4>
      <div class="bg-purple-50 p-4 rounded-lg">
        <h5 class="font-semibold text-purple-800 mb-2">Important Guidelines for Carers:</h5>
        <div class="text-sm text-purple-700 space-y-2">
          <p><strong>Never give medication without permission:</strong> Always check with a nurse first</p>
          <p><strong>Follow timing exactly:</strong> If medication is due, tell the nurse - don't wait</p>
          <p><strong>Watch for changes:</strong> Notice if pain relief seems to help or if there are side effects</p>
          <p><strong>Report everything:</strong> Tell nurses what you've observed, even small changes matter</p>
        </div>
        <div class="mt-4 p-3 bg-purple-100 rounded-lg">
          <p class="text-purple-800 font-medium text-sm"><strong>Remember:</strong> Some people worry about pain medication, but managing pain properly is important for comfort and healing. Your support helps them feel safer.</p>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Supporting Families When Someone Is in Pain</h4>
      <div class="bg-orange-50 p-4 rounded-lg">
        <h5 class="font-semibold text-orange-800 mb-2">How to Help Worried Families:</h5>
        <ul class="text-orange-700 text-sm space-y-2 ml-4">
          <li>• <strong>Reassure them:</strong> Explain that pain can be managed and that help is available</li>
          <li>• <strong>Share positive observations:</strong> "They seemed more comfortable after the position change"</li>
          <li>• <strong>Teach simple comfort measures:</strong> Show family how to hold hands gently or speak soothingly</li>
          <li>• <strong>Encourage communication:</strong> "It's okay to tell them you love them, even if they seem asleep"</li>
          <li>• <strong>Get professional help:</strong> Call a nurse if family members are very distressed</li>
        </ul>
        <div class="mt-4 p-3 bg-orange-100 rounded-lg">
          <p class="text-orange-800 font-medium text-sm"><strong>Important:</strong> Sometimes families feel helpless watching their loved one in pain. Showing them ways to help gives them comfort too.</p>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">When to Call for Help Immediately</h4>
      <div class="bg-red-50 border-l-4 border-red-500 p-4">
        <h5 class="font-semibold text-red-800 mb-2">Urgent Signs That Need Immediate Attention:</h5>
        <ul class="text-red-700 text-sm space-y-1 ml-4">
          <li>• Sudden, severe pain that seems much worse than before</li>
          <li>• Person crying out or seeming very distressed</li>
          <li>• Difficulty breathing along with pain</li>
          <li>• Person becomes unresponsive but seems to be in pain</li>
          <li>• Family becomes very upset and needs support</li>
        </ul>
        <div class="mt-4 p-3 bg-red-100 rounded-lg">
          <p class="text-red-800 font-medium text-sm"><strong>Don't worry about "bothering" anyone:</strong> Nurses and doctors want to know when someone might be in pain. It's always better to ask for help than to wait.</p>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-semibold text-gray-900 mb-4">Taking Care of Yourself</h4>
      <div class="bg-amber-50 border-l-4 border-amber-500 p-4">
        <h5 class="font-semibold text-amber-800 mb-2">It's Hard to Watch Someone in Pain:</h5>
        <div class="text-amber-700 text-sm space-y-2">
          <p><strong>Your feelings are normal:</strong> It's natural to feel sad, worried, or frustrated when caring for someone in pain</p>
          <p><strong>You're making a difference:</strong> Even when pain can't be completely eliminated, your care brings comfort</p>
          <p><strong>Ask for support:</strong> Talk to your supervisor, colleagues, or counselor about how you're feeling</p>
          <p><strong>Take breaks:</strong> Step away when you need to - this helps you give better care</p>
        </div>
        <div class="mt-4 p-3 bg-amber-100 rounded-lg">
          <p class="text-amber-800 font-medium text-sm"><strong>Remember:</strong> By helping manage pain, you're giving someone the chance to have peaceful moments with their loved ones. This is one of the most important gifts you can give.</p>
        </div>
      </div>
    </div>
  `;

  return {
    painClinician: painClinicianEnhanced,
    painCarer: painCarerEnhanced
  };
}
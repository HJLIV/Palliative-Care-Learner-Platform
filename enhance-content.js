// Script to enhance content using both AI models
import { enhanceContentWithAI } from './server/ai-content-generator.js';
import fs from 'fs';

// Sample content to enhance
const sampleContent = `
<h3 class="text-2xl font-bold text-gray-900 mb-6">End of Life Care Fundamentals</h3>

<div class="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
  <h4 class="text-lg font-semibold text-blue-800 mb-2">Definition of End of Life Care (GMC 2010)</h4>
  <p class="text-blue-700 mb-3">
    People are 'approaching the end of life' when they are likely to die within the next 12 months.
  </p>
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
`;

async function enhanceContent() {
  try {
    console.log('Enhancing content for clinicians...');
    const clinicianContent = await enhanceContentWithAI({
      originalContent: sampleContent,
      targetAudience: 'clinician',
      module: 'End of Life Care Fundamentals',
      style: 'macmillan'
    });

    console.log('Enhancing content for carers...');
    const carerContent = await enhanceContentWithAI({
      originalContent: sampleContent,
      targetAudience: 'carer',
      module: 'End of Life Care Fundamentals',
      style: 'macmillan'
    });

    // Save enhanced content
    fs.writeFileSync('enhanced-clinician-content.html', clinicianContent.consolidatedVersion);
    fs.writeFileSync('enhanced-carer-content.html', carerContent.consolidatedVersion);
    
    console.log('Enhanced content saved to files');
    console.log('Clinician version nursing focus:', clinicianContent.nursingFocus);
    console.log('Carer version Macmillan elements:', carerContent.macmillanElements);

  } catch (error) {
    console.error('Enhancement failed:', error);
  }
}

enhanceContent();
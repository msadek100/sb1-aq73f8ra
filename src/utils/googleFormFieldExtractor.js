/**
 * GOOGLE FORM ENTRY ID EXTRACTOR
 * 
 * This script helps you find the correct entry IDs from your Google Form.
 * 
 * INSTRUCTIONS:
 * 1. Open your Google Form: https://docs.google.com/forms/d/e/1FAIpQLSfe_ryF6JZ9bitrlU2WvQ8MCfyflAknB7cTG4FuDE5w-4w-5g/viewform
 * 2. Open browser Developer Tools (F12)
 * 3. Go to Console tab
 * 4. Copy and paste this entire script
 * 5. Run: startEntryIdExtraction()
 * 6. Fill out and submit the form
 * 7. Copy the entry IDs from the console
 */

function startEntryIdExtraction() {
  console.log('🚀 GOOGLE FORM ENTRY ID EXTRACTOR STARTED');
  console.log('📋 This will help you find the correct entry IDs for your form fields');
  console.log('');

  // Method 1: Extract from existing form elements
  extractFromFormElements();
  
  // Method 2: Monitor form submission
  monitorFormSubmission();
  
  console.log('✅ Extractor is ready!');
  console.log('👉 Now fill out the form completely and submit it');
  console.log('📝 The entry IDs will appear in the console');
}

function extractFromFormElements() {
  console.log('🔍 METHOD 1: Extracting from form elements...');
  
  const inputs = document.querySelectorAll('input[name*="entry."], select[name*="entry."], textarea[name*="entry."]');
  
  if (inputs.length === 0) {
    console.log('⚠️ No entry fields found in current form state');
    console.log('💡 Try filling out the form first, then run this again');
    return;
  }
  
  console.log(`📋 Found ${inputs.length} form fields:`);
  console.log('');
  
  const mappings = {};
  
  inputs.forEach((input, index) => {
    const entryId = input.getAttribute('name');
    const label = getFieldLabel(input);
    const type = input.type || input.tagName.toLowerCase();
    
    console.log(`${index + 1}. Field: "${label}"`);
    console.log(`   Entry ID: ${entryId}`);
    console.log(`   Type: ${type}`);
    console.log('');
    
    // Try to map to our form fields
    const fieldName = guessFieldName(label);
    if (fieldName) {
      mappings[fieldName] = entryId;
    }
  });
  
  if (Object.keys(mappings).length > 0) {
    console.log('🎯 SUGGESTED FIELD MAPPINGS:');
    console.log('Copy this to your googleFormSubmission.ts file:');
    console.log('');
    console.log('fieldMappings: {');
    Object.entries(mappings).forEach(([field, entryId]) => {
      console.log(`  ${field}: '${entryId}',`);
    });
    console.log('}');
    console.log('');
  }
}

function monitorFormSubmission() {
  console.log('🎯 METHOD 2: Setting up form submission monitor...');
  
  // Override fetch to intercept form submissions
  const originalFetch = window.fetch;
  window.fetch = function(...args) {
    const [url, options] = args;
    
    if (url && url.includes('formResponse')) {
      console.log('');
      console.log('🎉 FORM SUBMISSION DETECTED!');
      console.log('📤 URL:', url);
      console.log('');
      
      if (options && options.body) {
        console.log('📋 CAPTURED ENTRY IDs AND VALUES:');
        console.log('');
        
        const mappings = {};
        
        if (options.body instanceof FormData) {
          for (let [key, value] of options.body.entries()) {
            if (key.startsWith('entry.')) {
              console.log(`${key}: "${value}"`);
              
              // Try to guess field name based on value
              const fieldName = guessFieldNameFromValue(value);
              if (fieldName) {
                mappings[fieldName] = key;
              }
            }
          }
        } else if (typeof options.body === 'string') {
          console.log('Body (URL encoded):', options.body);
          
          const params = new URLSearchParams(options.body);
          for (let [key, value] of params.entries()) {
            if (key.startsWith('entry.')) {
              console.log(`${key}: "${value}"`);
              
              const fieldName = guessFieldNameFromValue(value);
              if (fieldName) {
                mappings[fieldName] = key;
              }
            }
          }
        }
        
        console.log('');
        console.log('🔧 FINAL FIELD MAPPINGS FOR YOUR CODE:');
        console.log('Copy this to your googleFormSubmission.ts file:');
        console.log('');
        console.log('fieldMappings: {');
        
        // Ensure we have all required fields
        const requiredFields = ['name', 'phone', 'email', 'petType', 'location'];
        const entryIds = Object.keys(mappings).length > 0 ? 
          Object.values(mappings) : 
          Array.from(document.querySelectorAll('input[name*="entry."]')).map(el => el.getAttribute('name')).filter(Boolean);
        
        requiredFields.forEach((field, index) => {
          const entryId = mappings[field] || entryIds[index] || `entry.UNKNOWN_${index}`;
          console.log(`  ${field}: '${entryId}',`);
        });
        
        console.log('}');
        console.log('');
        console.log('✅ Copy the above mapping to fix your empty fields issue!');
      }
    }
    
    return originalFetch.apply(this, args);
  };
  
  // Also monitor XMLHttpRequest for older forms
  const originalXHR = window.XMLHttpRequest.prototype.send;
  window.XMLHttpRequest.prototype.send = function(data) {
    if (this._url && this._url.includes('formResponse')) {
      console.log('📤 XHR Form submission detected:', data);
    }
    return originalXHR.call(this, data);
  };
}

function getFieldLabel(input) {
  // Try different methods to find the label
  const ariaLabel = input.getAttribute('aria-label');
  if (ariaLabel) return ariaLabel;
  
  const dataLabel = input.getAttribute('data-label');
  if (dataLabel) return dataLabel;
  
  // Look for nearby label elements
  const wrapper = input.closest('[role="listitem"], .freebirdFormviewerViewItemsItemItem, .Qr7Oae');
  if (wrapper) {
    const labelElement = wrapper.querySelector('[role="heading"], .freebirdFormviewerViewItemsItemItemTitle, .M7eMe');
    if (labelElement) return labelElement.textContent.trim();
  }
  
  // Try to find label by ID
  const id = input.getAttribute('id');
  if (id) {
    const label = document.querySelector(`label[for="${id}"]`);
    if (label) return label.textContent.trim();
  }
  
  return 'Unknown Field';
}

function guessFieldName(label) {
  const lowerLabel = label.toLowerCase();
  
  if (lowerLabel.includes('name')) return 'name';
  if (lowerLabel.includes('email')) return 'email';
  if (lowerLabel.includes('phone') || lowerLabel.includes('number')) return 'phone';
  if (lowerLabel.includes('pet') || lowerLabel.includes('animal') || lowerLabel.includes('type')) return 'petType';
  if (lowerLabel.includes('location') || lowerLabel.includes('city') || lowerLabel.includes('address')) return 'location';
  
  return null;
}

function guessFieldNameFromValue(value) {
  if (!value || typeof value !== 'string') return null;
  
  const trimmedValue = value.trim().toLowerCase();
  
  // Email pattern
  if (trimmedValue.includes('@') && trimmedValue.includes('.')) return 'email';
  
  // Phone pattern
  if (/^[\+]?[\d\s\-\(\)]{10,}$/.test(value)) return 'phone';
  
  // Pet type pattern
  if (trimmedValue === 'cat' || trimmedValue === 'dog') return 'petType';
  
  // Name pattern (longer text without special characters)
  if (value.length > 2 && value.length < 50 && /^[a-zA-Z\s]+$/.test(value)) return 'name';
  
  // Location pattern (could be anything, so this is last)
  if (value.length > 2 && value.length < 100) return 'location';
  
  return null;
}

// Auto-start if we're on a Google Form
if (window.location.hostname === 'docs.google.com' && window.location.pathname.includes('/forms/')) {
  console.log('🎯 Google Form detected! Starting entry ID extraction...');
  setTimeout(() => {
    startEntryIdExtraction();
  }, 2000);
} else {
  console.log('📋 To use this extractor:');
  console.log('1. Navigate to your Google Form');
  console.log('2. Run: startEntryIdExtraction()');
}

// Make functions available globally
window.startEntryIdExtraction = startEntryIdExtraction;
window.extractFromFormElements = extractFromFormElements;
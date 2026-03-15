/**
 * Google Form Field Extraction Utility
 * 
 * This script helps you extract the entry IDs from your Google Form.
 * Run this in the browser console while viewing your Google Form.
 */

// Method 1: Extract from form HTML
function extractFormFields() {
  console.log('🔍 Extracting Google Form field information...\n');
  
  // Find all input elements with entry names
  const inputs = document.querySelectorAll('input[name*="entry."], select[name*="entry."], textarea[name*="entry."]');
  
  if (inputs.length === 0) {
    console.log('❌ No entry fields found. Make sure you\'re on the Google Form page.');
    return;
  }
  
  console.log('📋 Found the following form fields:\n');
  
  inputs.forEach((input, index) => {
    const entryId = input.getAttribute('name');
    const label = getFieldLabel(input);
    const type = input.type || input.tagName.toLowerCase();
    
    console.log(`${index + 1}. Field: "${label}"`);
    console.log(`   Entry ID: ${entryId}`);
    console.log(`   Type: ${type}`);
    console.log('');
  });
  
  // Generate mapping object
  console.log('🔧 Suggested fieldMappings object:');
  console.log(generateMappingObject(inputs));
}

// Helper function to get field label
function getFieldLabel(input) {
  // Try different methods to find the label
  const ariaLabel = input.getAttribute('aria-label');
  if (ariaLabel) return ariaLabel;
  
  const dataLabel = input.getAttribute('data-label');
  if (dataLabel) return dataLabel;
  
  // Look for nearby label elements
  const wrapper = input.closest('[role="listitem"], .freebirdFormviewerViewItemsItemItem');
  if (wrapper) {
    const labelElement = wrapper.querySelector('[role="heading"], .freebirdFormviewerViewItemsItemItemTitle');
    if (labelElement) return labelElement.textContent.trim();
  }
  
  return 'Unknown Field';
}

// Generate mapping object code
function generateMappingObject(inputs) {
  let mapping = '{\n';
  
  inputs.forEach((input, index) => {
    const entryId = input.getAttribute('name');
    const label = getFieldLabel(input).toLowerCase();
    
    // Try to guess the field purpose
    let fieldName = 'unknown';
    if (label.includes('name')) fieldName = 'name';
    else if (label.includes('email')) fieldName = 'email';
    else if (label.includes('phone')) fieldName = 'phone';
    else if (label.includes('pet') || label.includes('animal')) fieldName = 'petType';
    else if (label.includes('location') || label.includes('city') || label.includes('address')) fieldName = 'location';
    
    mapping += `  ${fieldName}: '${entryId}',\n`;
  });
  
  mapping += '}';
  return mapping;
}

// Method 2: Monitor form submission
function monitorFormSubmission() {
  console.log('🎯 Monitoring form submissions...');
  console.log('Fill out and submit the form to see the entry IDs.');
  
  // Override fetch to intercept form submissions
  const originalFetch = window.fetch;
  window.fetch = function(...args) {
    const [url, options] = args;
    
    if (url.includes('formResponse')) {
      console.log('📤 Form submission detected!');
      console.log('URL:', url);
      
      if (options && options.body) {
        console.log('📋 Form data:');
        if (options.body instanceof FormData) {
          for (let [key, value] of options.body.entries()) {
            console.log(`  ${key}: ${value}`);
          }
        } else if (typeof options.body === 'string') {
          console.log('Body:', options.body);
        }
      }
    }
    
    return originalFetch.apply(this, args);
  };
}

// Instructions for use
console.log(`
🚀 Google Form Field Extractor

Instructions:
1. Navigate to your Google Form: https://docs.google.com/forms/d/e/1FAIpQLSfe_ryF6JZ9bitrlU2WvQ8MCfyflAknB7cTG4FuDE5w-4w-5g/viewform
2. Open browser Developer Tools (F12)
3. Paste this entire script in the Console tab
4. Run: extractFormFields()
5. Copy the generated fieldMappings object
6. Update your googleFormSubmission.ts file

Alternative method:
1. Run: monitorFormSubmission()
2. Fill out and submit the form
3. Check the console for the entry IDs
`);

// Auto-run if we're on a Google Form
if (window.location.hostname === 'docs.google.com' && window.location.pathname.includes('/forms/')) {
  setTimeout(() => {
    extractFormFields();
  }, 3000);
}

// Enhanced method to extract entry IDs from form submission
function setupFormSubmissionMonitor() {
  console.log('🎯 Setting up form submission monitor...');
  console.log('Fill out the form completely and submit it to capture entry IDs.');
  
  // Monitor form submissions
  const originalFetch = window.fetch;
  window.fetch = function(...args) {
    const [url, options] = args;
    
    if (url && url.includes('formResponse')) {
      console.log('📤 FORM SUBMISSION DETECTED!');
      console.log('URL:', url);
      
      if (options && options.body) {
        console.log('📋 FORM DATA CAPTURED:');
        
        if (options.body instanceof FormData) {
          const entries = {};
          for (let [key, value] of options.body.entries()) {
            entries[key] = value;
            console.log(`  ${key}: "${value}"`);
          }
          
          // Generate the mapping object
          console.log('\n🔧 COPY THIS MAPPING TO YOUR CODE:');
          console.log('fieldMappings: {');
          
          Object.keys(entries).forEach(key => {
            if (key.startsWith('entry.')) {
              const value = entries[key];
              let fieldName = 'unknown';
              
              // Try to guess field names based on content
              if (value && typeof value === 'string') {
                if (value.includes('@')) fieldName = 'email';
                else if (value.match(/^\+?[\d\s\-\(\)]+$/)) fieldName = 'phone';
                else if (value.toLowerCase().includes('cat') || value.toLowerCase().includes('dog')) fieldName = 'petType';
                else if (value.length > 20) fieldName = 'name';
                else fieldName = 'location';
              }
              
              console.log(`  ${fieldName}: '${key}',`);
            }
          });
          console.log('}');
          
        } else if (typeof options.body === 'string') {
          console.log('Body (string):', options.body);
          
          // Parse URL encoded data
          const params = new URLSearchParams(options.body);
          console.log('\n🔧 PARSED FORM DATA:');
          console.log('fieldMappings: {');
          
          for (let [key, value] of params.entries()) {
            if (key.startsWith('entry.')) {
              let fieldName = 'unknown';
              
              // Try to guess field names
              if (value.includes('@')) fieldName = 'email';
              else if (value.match(/^\+?[\d\s\-\(\)]+$/)) fieldName = 'phone';
              else if (value.toLowerCase().includes('cat') || value.toLowerCase().includes('dog')) fieldName = 'petType';
              else if (value.length > 20) fieldName = 'name';
              else fieldName = 'location';
              
              console.log(`  ${fieldName}: '${key}',`);
            }
          }
          console.log('}');
        }
      }
    }
    
    return originalFetch.apply(this, args);
  };
  
  console.log('✅ Monitor is active. Submit the form now!');
}
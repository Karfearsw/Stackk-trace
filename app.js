// Application State
const appState = {
  currentProperty: {},
  savedLeads: [],
  currentTheme: 'light'
};

// Florida Zipcode to County Mapping
const floridaZipcodes = {
  "33602": "Hillsborough", "33603": "Hillsborough", "33604": "Hillsborough",
  "33605": "Hillsborough", "33606": "Hillsborough", "33607": "Hillsborough",
  "33609": "Hillsborough", "33610": "Hillsborough", "33611": "Hillsborough",
  "33612": "Hillsborough", "33613": "Hillsborough", "33614": "Hillsborough",
  "33615": "Hillsborough", "33616": "Hillsborough", "33617": "Hillsborough",
  "33618": "Hillsborough", "33619": "Hillsborough", "33620": "Hillsborough",
  "33621": "Hillsborough", "33622": "Hillsborough", "33624": "Hillsborough",
  "33625": "Hillsborough", "33626": "Hillsborough", "33627": "Hillsborough",
  "33628": "Hillsborough", "33629": "Hillsborough", "33634": "Hillsborough",
  "33637": "Hillsborough", "33647": "Hillsborough", "33660": "Hillsborough",
  "33672": "Hillsborough", "33673": "Hillsborough", "33674": "Hillsborough",
  "33675": "Hillsborough", "33677": "Hillsborough", "33679": "Hillsborough",
  "33680": "Hillsborough", "33681": "Hillsborough", "33682": "Hillsborough",
  "33684": "Hillsborough", "33685": "Hillsborough", "33686": "Hillsborough",
  "33687": "Hillsborough", "34610": "Citrus", "34630": "Citrus",
  "34669": "Sumter", "34711": "Lake", "34745": "Lake", "34761": "Sumter"
};

// County Public Records Data
const countyRecords = {
  "Hillsborough": {
    appraiser: { name: "Property Appraiser", url: "https://hcpafl.org", instructions: "Search by address to find property details and owner information" },
    taxCollector: { name: "Tax Collector Records", url: "https://hillstaxfl.gov/records-search", instructions: "View tax history and assessment information" },
    clerk: { name: "Clerk of Court", url: "https://publicaccess.hillsclerk.com", instructions: "Access deed records and ownership history" }
  },
  "Pinellas": {
    appraiser: { name: "Property Appraiser", url: "https://pcpao.gov/quick-search", instructions: "Quick property search by address" },
    clerk: { name: "Clerk Records", url: "https://mypinellasclerk.gov/Home/View-Records", instructions: "View official property records" }
  },
  "Pasco": {
    appraiser: { name: "Property Appraiser", url: "https://pascopa.com", instructions: "Search by parcel ID, name, or address" },
    clerk: { name: "Clerk Records", url: "https://pascoclerk.com/232/Search-Official-Records", instructions: "Search official records database" }
  },
  "Citrus": {
    appraiser: { name: "Property Appraiser", url: "https://www.pa.citrus.fl.us", instructions: "Property search and assessment information" }
  },
  "Sumter": {
    appraiser: { name: "Property Appraiser", url: "https://www.sumterpa.com", instructions: "Property records and tax information" }
  },
  "Lake": {
    appraiser: { name: "Property Appraiser", url: "https://www.lakecopropappr.com", instructions: "Search property records by address" }
  }
};

// Skip Tracing Tools
const skipTraceTools = [
  {
    name: "CyberBackgroundChecks",
    url: "https://cyberbackgroundchecks.com",
    cost: "100% FREE",
    accuracy: "85-90%",
    features: "Reverse address, phone lookup, email finder",
    steps: [
      "Visit CyberBackgroundChecks.com",
      "Enter owner name in search box",
      "Add city/state for better results",
      "Review results for phone & email"
    ]
  },
  {
    name: "TruePeopleSearch",
    url: "https://truepeoplesearch.com",
    cost: "FREE",
    accuracy: "80-85%",
    features: "Phone lookup, address history, relatives",
    steps: [
      "Go to TruePeopleSearch.com",
      "Search by name or address",
      "View contact details and relatives",
      "Check alternative addresses"
    ]
  },
  {
    name: "FastPeopleSearch",
    url: "https://fastpeoplesearch.com",
    cost: "FREE",
    accuracy: "80%",
    features: "Phone lookup, address history",
    steps: [
      "Navigate to FastPeopleSearch.com",
      "Enter person's name and location",
      "Browse through results",
      "Note all phone numbers found"
    ]
  },
  {
    name: "Spokeo",
    url: "https://spokeo.com",
    cost: "Limited FREE / Paid upgrade",
    accuracy: "85%",
    features: "Background info, social profiles",
    steps: [
      "Visit Spokeo.com",
      "Search by name, phone, or address",
      "View basic free results",
      "Upgrade for full contact details (optional)"
    ]
  }
];

// Zipcode Lookup Tools
const zipcodeTools = [
  {
    name: "Zipcodestack API",
    url: "https://zipcodestack.com",
    cost: "FREE",
    features: "Zipcode to County, City, State, Coordinates",
    useCase: "Quick location identification"
  },
  {
    name: "Google Maps Geocoding",
    url: "https://developers.google.com/maps",
    cost: "FREE (25k requests/month)",
    features: "Reverse geocoding, address details",
    useCase: "Address verification and validation"
  }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
  populateResourceLibrary();
  loadSavedLeads();
});

function initializeApp() {
  // Check for saved theme preference in localStorage (default to light)
  const savedTheme = localStorage.getItem('theme') || appState.currentTheme || 'light';
  appState.currentTheme = savedTheme;
  document.documentElement.setAttribute('data-color-scheme', savedTheme);
  updateThemeIcon(savedTheme === 'dark' ? '☀️' : '🌙');
}

function setupEventListeners() {
  // Theme Toggle
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  // Tab Navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Start Research Button
  document.getElementById('start-research-btn').addEventListener('click', startNewResearch);

  // Property Form Submission
  document.getElementById('property-form').addEventListener('submit', handlePropertySubmit);

  // Phase Navigation Buttons
  document.getElementById('proceed-to-skip-trace').addEventListener('click', proceedToSkipTrace);
  document.getElementById('proceed-to-report').addEventListener('click', proceedToReport);
  document.getElementById('generate-report-btn').addEventListener('click', generateReport);
  document.getElementById('save-report-btn').addEventListener('click', saveReport);
  document.getElementById('new-property-btn').addEventListener('click', startNewResearch);
}

function toggleTheme() {
  const html = document.documentElement;
  const currentScheme = html.getAttribute('data-color-scheme');
  
  if (currentScheme === 'dark') {
    html.setAttribute('data-color-scheme', 'light');
    appState.currentTheme = 'light';
    updateThemeIcon('🌙');
    localStorage.setItem('theme', 'light');
  } else {
    html.setAttribute('data-color-scheme', 'dark');
    appState.currentTheme = 'dark';
    updateThemeIcon('☀️');
    localStorage.setItem('theme', 'dark');
  }
}

function updateThemeIcon(icon) {
  document.querySelector('.theme-icon').textContent = icon;
}

function switchTab(tabName) {
  // Update active tab button
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  // Update active tab content
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.toggle('active', content.id === `${tabName}-tab`);
  });
}

function startNewResearch() {
  // Reset state
  appState.currentProperty = {};
  
  // Show phase 1, hide others
  document.getElementById('welcome-screen').style.display = 'none';
  document.getElementById('phase1-screen').style.display = 'block';
  document.getElementById('phase2-screen').style.display = 'none';
  document.getElementById('phase3-screen').style.display = 'none';
  
  // Reset forms
  document.getElementById('property-form').reset();
  document.getElementById('county-results').style.display = 'none';
  
  // Switch to workflow tab
  switchTab('workflow');
}

function handlePropertySubmit(e) {
  e.preventDefault();
  
  const address = document.getElementById('property-address').value;
  const zipcode = document.getElementById('zipcode').value;
  const propertyType = document.getElementById('property-type').value;
  
  // Save to state
  appState.currentProperty.address = address;
  appState.currentProperty.zipcode = zipcode;
  appState.currentProperty.propertyType = propertyType;
  
  // Lookup county
  const county = floridaZipcodes[zipcode] || 'Unknown';
  appState.currentProperty.county = county;
  
  // Display county results
  displayCountyResults(county);
}

function displayCountyResults(county) {
  const countyNameEl = document.getElementById('county-name');
  const countyLinksEl = document.getElementById('county-links');
  const countyResultsEl = document.getElementById('county-results');
  
  countyNameEl.textContent = county;
  
  // Clear previous links
  countyLinksEl.innerHTML = '';
  
  if (countyRecords[county]) {
    const records = countyRecords[county];
    
    Object.keys(records).forEach(key => {
      const record = records[key];
      const linkDiv = document.createElement('div');
      linkDiv.className = 'resource-link';
      linkDiv.innerHTML = `
        <div>
          <h4>${record.name}</h4>
          <p>${record.instructions}</p>
        </div>
        <a href="${record.url}" target="_blank">Visit Website →</a>
      `;
      countyLinksEl.appendChild(linkDiv);
    });
  } else {
    countyLinksEl.innerHTML = '<p class="info-text">County records not available in our database. Try searching for "[County Name] property appraiser" online.</p>';
  }
  
  // Show results section
  countyResultsEl.style.display = 'block';
}

function proceedToSkipTrace() {
  const ownerName = document.getElementById('owner-name').value;
  
  if (!ownerName.trim()) {
    alert('Please enter the owner name before proceeding.');
    return;
  }
  
  appState.currentProperty.ownerName = ownerName;
  
  // Show Phase 2
  document.getElementById('phase1-screen').style.display = 'none';
  document.getElementById('phase2-screen').style.display = 'block';
  
  // Display owner name
  document.getElementById('skip-trace-owner').textContent = ownerName;
  
  // Display skip trace tools
  displaySkipTraceTools();
  
  // Scroll to top
  window.scrollTo(0, 0);
}

function displaySkipTraceTools() {
  const toolsContainer = document.getElementById('skip-trace-tools');
  toolsContainer.innerHTML = '';
  
  skipTraceTools.forEach(tool => {
    const toolCard = document.createElement('div');
    toolCard.className = 'tool-card';
    
    const stepsHtml = tool.steps.map(step => `<li>${step}</li>`).join('');
    
    toolCard.innerHTML = `
      <h4>
        ${tool.name}
        <span class="tool-badge">${tool.cost}</span>
      </h4>
      <p class="tool-info"><strong>Accuracy:</strong> ${tool.accuracy}</p>
      <p class="tool-info"><strong>Features:</strong> ${tool.features}</p>
      <ol class="tool-steps">
        ${stepsHtml}
      </ol>
      <a href="${tool.url}" target="_blank">Open ${tool.name} →</a>
    `;
    
    toolsContainer.appendChild(toolCard);
  });
}

function proceedToReport() {
  // Save contact info
  appState.currentProperty.phone = document.getElementById('owner-phone').value;
  appState.currentProperty.email = document.getElementById('owner-email').value;
  appState.currentProperty.altAddress = document.getElementById('owner-alt-address').value;
  
  // Show Phase 3
  document.getElementById('phase2-screen').style.display = 'none';
  document.getElementById('phase3-screen').style.display = 'block';
  
  // Scroll to top
  window.scrollTo(0, 0);
}

function generateReport() {
  // Collect all form data
  appState.currentProperty.bedrooms = document.getElementById('bedrooms').value;
  appState.currentProperty.bathrooms = document.getElementById('bathrooms').value;
  appState.currentProperty.sqft = document.getElementById('sqft').value;
  appState.currentProperty.yearBuilt = document.getElementById('year-built').value;
  appState.currentProperty.marketValue = document.getElementById('market-value').value;
  appState.currentProperty.arv = document.getElementById('arv').value;
  appState.currentProperty.repairEstimate = document.getElementById('repair-estimate').value;
  appState.currentProperty.monthlyRent = document.getElementById('monthly-rent').value;
  appState.currentProperty.offerPrice = document.getElementById('offer-price').value;
  
  // Generate report preview
  const reportPreview = document.getElementById('report-preview');
  
  const prop = appState.currentProperty;
  
  // Calculate deal metrics
  const arv = parseFloat(prop.arv) || 0;
  const repairs = parseFloat(prop.repairEstimate) || 0;
  const offer = parseFloat(prop.offerPrice) || 0;
  const monthlyRent = parseFloat(prop.monthlyRent) || 0;
  
  const maxAllowableOffer = arv * 0.7 - repairs;
  const potentialProfit = arv - offer - repairs;
  const annualRent = monthlyRent * 12;
  const capRate = offer > 0 ? ((annualRent / offer) * 100).toFixed(2) : 0;
  
  reportPreview.innerHTML = `
    <div style="text-align: center; margin-bottom: 20px;">
      <h2 style="color: var(--color-primary);">Investment Analysis Report</h2>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm);">Generated: ${new Date().toLocaleDateString()}</p>
    </div>
    
    <h3>Property Overview</h3>
    <div class="report-field"><span class="field-label">Address:</span><span class="field-value">${prop.address || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Zipcode:</span><span class="field-value">${prop.zipcode || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">County:</span><span class="field-value">${prop.county || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Property Type:</span><span class="field-value">${prop.propertyType || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Bedrooms:</span><span class="field-value">${prop.bedrooms || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Bathrooms:</span><span class="field-value">${prop.bathrooms || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Square Feet:</span><span class="field-value">${prop.sqft || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Year Built:</span><span class="field-value">${prop.yearBuilt || 'N/A'}</span></div>
    
    <h3>Owner Information</h3>
    <div class="report-field"><span class="field-label">Owner Name:</span><span class="field-value">${prop.ownerName || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Phone:</span><span class="field-value">${prop.phone || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Email:</span><span class="field-value">${prop.email || 'N/A'}</span></div>
    <div class="report-field"><span class="field-label">Alt Address:</span><span class="field-value">${prop.altAddress || 'N/A'}</span></div>
    
    <h3>Financial Analysis</h3>
    <div class="report-field"><span class="field-label">Market Value:</span><span class="field-value">$${formatNumber(prop.marketValue)}</span></div>
    <div class="report-field"><span class="field-label">After Repair Value (ARV):</span><span class="field-value">$${formatNumber(prop.arv)}</span></div>
    <div class="report-field"><span class="field-label">Repair Estimate:</span><span class="field-value">$${formatNumber(prop.repairEstimate)}</span></div>
    <div class="report-field"><span class="field-label">Your Offer Price:</span><span class="field-value" style="color: var(--color-primary); font-weight: var(--font-weight-bold);">$${formatNumber(prop.offerPrice)}</span></div>
    
    <h3>Deal Metrics</h3>
    <div class="report-field"><span class="field-label">70% Rule MAO:</span><span class="field-value">$${formatNumber(maxAllowableOffer.toFixed(0))}</span></div>
    <div class="report-field"><span class="field-label">Potential Profit:</span><span class="field-value" style="color: ${potentialProfit > 0 ? 'var(--color-success)' : 'var(--color-error)'};">$${formatNumber(potentialProfit.toFixed(0))}</span></div>
    <div class="report-field"><span class="field-label">Monthly Rent:</span><span class="field-value">$${formatNumber(prop.monthlyRent)}</span></div>
    <div class="report-field"><span class="field-label">Cap Rate:</span><span class="field-value">${capRate}%</span></div>
    
    <h3>Action Items</h3>
    <div style="padding: var(--space-12); background-color: var(--color-bg-8); border-radius: var(--radius-base); margin-top: var(--space-12);">
      <p style="margin: var(--space-8) 0;">✓ Property researched and county records accessed</p>
      <p style="margin: var(--space-8) 0;">✓ Owner contact information obtained</p>
      <p style="margin: var(--space-8) 0;">→ Next: Call owner at ${prop.phone || '[Phone Number]'}</p>
      <p style="margin: var(--space-8) 0;">→ Present offer: $${formatNumber(prop.offerPrice)}</p>
    </div>
  `;
  
  // Show action buttons
  document.getElementById('report-actions').style.display = 'flex';
}

function formatNumber(num) {
  if (!num) return '0';
  return parseFloat(num).toLocaleString('en-US');
}

function saveReport() {
  const prop = appState.currentProperty;
  
  // Add timestamp and status
  prop.dateAdded = new Date().toISOString();
  prop.status = 'researched';
  prop.id = Date.now();
  
  // Add to saved leads
  appState.savedLeads.push({...prop});
  
  // Update lead tracking display
  updateLeadTracking();
  
  // Show success message
  alert('Property saved to Lead Tracking!');
  
  // Switch to tracking tab
  switchTab('tracking');
}

function updateLeadTracking() {
  const leadsContainer = document.getElementById('leads-container');
  
  if (appState.savedLeads.length === 0) {
    leadsContainer.innerHTML = '<p class="placeholder-text">No properties tracked yet. Complete the research workflow to add properties here.</p>';
    return;
  }
  
  leadsContainer.innerHTML = '';
  
  appState.savedLeads.forEach(lead => {
    const leadItem = document.createElement('div');
    leadItem.className = 'lead-item';
    
    const statusClass = lead.status === 'researched' ? 'info' : lead.status === 'contacted' ? 'warning' : 'success';
    
    leadItem.innerHTML = `
      <div class="lead-info">
        <h4>${lead.address}</h4>
        <p><strong>Owner:</strong> ${lead.ownerName} | <strong>Phone:</strong> ${lead.phone || 'N/A'}</p>
        <p><strong>County:</strong> ${lead.county} | <strong>Type:</strong> ${lead.propertyType}</p>
        <p><strong>Offer:</strong> $${formatNumber(lead.offerPrice)} | <strong>ARV:</strong> $${formatNumber(lead.arv)}</p>
      </div>
      <div class="lead-status">
        <span class="status status--${statusClass}">${lead.status}</span>
        <p style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-8);">${new Date(lead.dateAdded).toLocaleDateString()}</p>
      </div>
      <div class="lead-actions">
        <button class="btn btn--sm btn--secondary" onclick="updateLeadStatus(${lead.id}, 'contacted')">Mark Contacted</button>
        <button class="btn btn--sm btn--primary" onclick="updateLeadStatus(${lead.id}, 'closed')">Mark Closed</button>
      </div>
    `;
    
    leadsContainer.appendChild(leadItem);
  });
}

function updateLeadStatus(leadId, newStatus) {
  const lead = appState.savedLeads.find(l => l.id === leadId);
  if (lead) {
    lead.status = newStatus;
    updateLeadTracking();
  }
}

function loadSavedLeads() {
  // In a real app, this would load from localStorage or a database
  // For now, we'll just initialize with empty array
  updateLeadTracking();
}

function populateResourceLibrary() {
  // Populate Skip Trace Resources
  const skipTraceContainer = document.getElementById('skip-trace-resources');
  skipTraceTools.forEach(tool => {
    const resourceCard = createResourceCard(tool);
    skipTraceContainer.appendChild(resourceCard);
  });
  
  // Populate Zipcode Resources
  const zipcodeContainer = document.getElementById('zipcode-resources');
  zipcodeTools.forEach(tool => {
    const resourceCard = createResourceCard(tool);
    zipcodeContainer.appendChild(resourceCard);
  });
  
  // Populate County Resources
  const countyContainer = document.getElementById('county-resources');
  Object.keys(countyRecords).forEach(county => {
    const records = countyRecords[county];
    Object.keys(records).forEach(key => {
      const record = records[key];
      const card = document.createElement('div');
      card.className = 'resource-card';
      card.innerHTML = `
        <h4>${county} - ${record.name}</h4>
        <p class="resource-url">${record.url}</p>
        <p class="resource-features">${record.instructions}</p>
        <a href="${record.url}" target="_blank">Visit Website →</a>
      `;
      countyContainer.appendChild(card);
    });
  });
}

function createResourceCard(tool) {
  const card = document.createElement('div');
  card.className = 'resource-card';
  
  card.innerHTML = `
    <h4>${tool.name}</h4>
    <p class="resource-url">${tool.url}</p>
    <span class="resource-cost">${tool.cost}</span>
    <p class="resource-features"><strong>Features:</strong> ${tool.features}</p>
    ${tool.useCase ? `<p class="resource-features"><strong>Use Case:</strong> ${tool.useCase}</p>` : ''}
    ${tool.accuracy ? `<p class="resource-features"><strong>Accuracy:</strong> ${tool.accuracy}</p>` : ''}
    <a href="${tool.url}" target="_blank">Visit Website →</a>
  `;
  
  return card;
}

// Make updateLeadStatus available globally
window.updateLeadStatus = updateLeadStatus;
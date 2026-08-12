const BASE_URL = 'http://localhost:8080/api/sites';
const ARTIFACT_URL = 'http://localhost:8080/api/artifacts';

// Fetch All Sites
function fetchAllSites() {
    fetch(BASE_URL)
        .then(response => response.json())
        .then(data => displaySites(data))
        .catch(error => console.error('Error fetching sites:', error));
}

// Fetch Sites by Period
function fetchSitesByPeriod(period) {
    fetch(`${BASE_URL}/period/${period}`)
        .then(response => response.json())
        .then(data => displaySites(data))
        .catch(error => console.error('Error filtering sites:', error));
}

// Display Sites in HTML Grid Cards
function displaySites(sites) {
    const container = document.getElementById('sites-container');
    if (!container) return;
    
    container.innerHTML = '';

    if (sites.length === 0) {
        container.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No archaeological sites found.</p>';
        return;
    }

    sites.forEach(site => {

        const card = document.createElement('div');
        card.className = 'site-card';
        card.innerHTML = `
           
            <h3>🏛️ ${site.siteName}</h3>
            <p><strong>District:</strong> ${site.district}</p>
            <p><strong>Period:</strong> ${site.historicalPeriod || 'N/A'}</p>
            <p><strong>Excavation Year:</strong> ${site.excavationYear}</p>
            <p><strong>Significance:</strong> ${site.significance}</p>
        `;
        container.appendChild(card);
    });
}

// Submit Artifact Form
function submitArtifact(event) {
    event.preventDefault();

    const artifactData = {
        name: document.getElementById('name').value,
        era: document.getElementById('era').value,
        description: document.getElementById('description').value,
        site: { id: parseInt(document.getElementById('siteId').value) }
    };

    fetch(ARTIFACT_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(artifactData)
    })

    .then(response => {
        if (response.ok) {
            alert('Artifact added successfully! 🎉');
            document.getElementById('artifactForm').reset();
        } else {
            alert('Failed to add artifact. Check Site ID.');
        }
    })
    
    .catch(error => console.error('Error:', error));
}
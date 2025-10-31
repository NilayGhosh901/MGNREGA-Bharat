// MGNREGA Dashboard - Complete JavaScript (English Only)

// ===== EMBEDDED DATA FOR 75 UP DISTRICTS =====
const DISTRICTS_DATA = {
    "UP_001": { name: "Agra", lat: 27.1767, lon: 78.0081 },
    "UP_002": { name: "Aligarh", lat: 27.8974, lon: 78.0880 },
    "UP_003": { name: "Allahabad", lat: 25.4358, lon: 81.8463 },
    "UP_004": { name: "Ambedkar Nagar", lat: 26.4053, lon: 82.6979 },
    "UP_005": { name: "Amethi", lat: 26.1547, lon: 81.8088 },
    "UP_006": { name: "Amroha", lat: 28.9034, lon: 78.4670 },
    "UP_007": { name: "Auraiya", lat: 26.4647, lon: 79.5131 },
    "UP_008": { name: "Ayodhya", lat: 26.7922, lon: 82.2047 },
    "UP_009": { name: "Azamgarh", lat: 26.0685, lon: 83.1840 },
    "UP_010": { name: "Baghpat", lat: 28.9463, lon: 77.2188 },
    "UP_011": { name: "Bahraich", lat: 27.5744, lon: 81.5945 },
    "UP_012": { name: "Ballia", lat: 25.7648, lon: 84.1497 },
    "UP_013": { name: "Balrampur", lat: 27.4317, lon: 82.1806 },
    "UP_014": { name: "Banda", lat: 25.4766, lon: 80.3347 },
    "UP_015": { name: "Barabanki", lat: 26.9242, lon: 81.1849 },
    "UP_016": { name: "Bareilly", lat: 28.3670, lon: 79.4304 },
    "UP_017": { name: "Basti", lat: 26.7847, lon: 82.7392 },
    "UP_018": { name: "Bhadohi", lat: 25.3953, lon: 82.5710 },
    "UP_019": { name: "Bijnor", lat: 29.3729, lon: 78.1362 },
    "UP_020": { name: "Budaun", lat: 28.0340, lon: 79.1140 },
    "UP_021": { name: "Bulandshahr", lat: 28.4063, lon: 77.8480 },
    "UP_022": { name: "Chandauli", lat: 25.2652, lon: 83.2717 },
    "UP_023": { name: "Chitrakoot", lat: 25.1993, lon: 80.9078 },
    "UP_024": { name: "Deoria", lat: 26.5015, lon: 83.7790 },
    "UP_025": { name: "Etah", lat: 27.5582, lon: 78.6650 },
    "UP_026": { name: "Etawah", lat: 26.7761, lon: 79.0211 },
    "UP_027": { name: "Farrukhabad", lat: 27.3882, lon: 79.5801 },
    "UP_028": { name: "Fatehpur", lat: 25.9280, lon: 80.8120 },
    "UP_029": { name: "Firozabad", lat: 27.1591, lon: 78.3957 },
    "UP_030": { name: "Gautam Buddha Nagar", lat: 28.5355, lon: 77.3910 },
    "UP_031": { name: "Ghaziabad", lat: 28.6692, lon: 77.4538 },
    "UP_032": { name: "Ghazipur", lat: 25.5880, lon: 83.5780 },
    "UP_033": { name: "Gonda", lat: 27.1333, lon: 81.9618 },
    "UP_034": { name: "Gorakhpur", lat: 26.7606, lon: 83.3732 },
    "UP_035": { name: "Hamirpur", lat: 25.9536, lon: 80.1479 },
    "UP_036": { name: "Hapur", lat: 28.7304, lon: 77.7608 },
    "UP_037": { name: "Hardoi", lat: 27.3965, lon: 80.1309 },
    "UP_038": { name: "Hathras", lat: 27.5948, lon: 78.0502 },
    "UP_039": { name: "Jalaun", lat: 26.1446, lon: 79.3353 },
    "UP_040": { name: "Jaunpur", lat: 25.7466, lon: 82.6838 },
    "UP_041": { name: "Jhansi", lat: 25.4484, lon: 78.5685 },
    "UP_042": { name: "Kannauj", lat: 27.0514, lon: 79.9192 },
    "UP_043": { name: "Kanpur Dehat", lat: 26.4638, lon: 79.8333 },
    "UP_044": { name: "Kanpur Nagar", lat: 26.4499, lon: 80.3319 },
    "UP_045": { name: "Kasganj", lat: 27.8088, lon: 78.6447 },
    "UP_046": { name: "Kaushambi", lat: 25.5312, lon: 81.3778 },
    "UP_047": { name: "Kushinagar", lat: 26.7395, lon: 83.8869 },
    "UP_048": { name: "Lakhimpur Kheri", lat: 27.9465, lon: 80.7789 },
    "UP_049": { name: "Lalitpur", lat: 24.6914, lon: 78.4131 },
    "UP_050": { name: "Lucknow", lat: 26.8467, lon: 80.9462 },
    "UP_051": { name: "Maharajganj", lat: 27.1440, lon: 83.5597 },
    "UP_052": { name: "Mahoba", lat: 25.2921, lon: 79.8713 },
    "UP_053": { name: "Mainpuri", lat: 27.2352, lon: 79.0270 },
    "UP_054": { name: "Mathura", lat: 27.4924, lon: 77.6737 },
    "UP_055": { name: "Mau", lat: 25.9417, lon: 83.5611 },
    "UP_056": { name: "Meerut", lat: 28.9845, lon: 77.7064 },
    "UP_057": { name: "Mirzapur", lat: 25.1460, lon: 82.5690 },
    "UP_058": { name: "Moradabad", lat: 28.8389, lon: 78.7768 },
    "UP_059": { name: "Muzaffarnagar", lat: 29.4727, lon: 77.7085 },
    "UP_060": { name: "Pilibhit", lat: 28.6315, lon: 79.8048 },
    "UP_061": { name: "Pratapgarh", lat: 25.8940, lon: 81.9378 },
    "UP_062": { name: "Raebareli", lat: 26.2314, lon: 81.2338 },
    "UP_063": { name: "Rampur", lat: 28.8152, lon: 79.0256 },
    "UP_064": { name: "Saharanpur", lat: 29.9640, lon: 77.5460 },
    "UP_065": { name: "Sambhal", lat: 28.5852, lon: 78.5703 },
    "UP_066": { name: "Sant Kabir Nagar", lat: 26.7649, lon: 83.0363 },
    "UP_067": { name: "Shahjahanpur", lat: 27.8800, lon: 79.9050 },
    "UP_068": { name: "Shamli", lat: 29.4493, lon: 77.3108 },
    "UP_069": { name: "Shravasti", lat: 27.5091, lon: 82.0341 },
    "UP_070": { name: "Siddharthnagar", lat: 27.2573, lon: 83.0709 },
    "UP_071": { name: "Sitapur", lat: 27.5667, lon: 80.6833 },
    "UP_072": { name: "Sonbhadra", lat: 24.6918, lon: 83.0678 },
    "UP_073": { name: "Sultanpur", lat: 26.2646, lon: 82.0739 },
    "UP_074": { name: "Unnao", lat: 26.5464, lon: 80.4879 },
    "UP_075": { name: "Varanasi", lat: 25.3176, lon: 82.9739 }
};

// ===== GENERATE REALISTIC SAMPLE DATA =====
function generateDistrictData(districtCode) {
    const baseWorkers = Math.floor(Math.random() * 500000) + 200000;
    const avgDays = Math.floor(Math.random() * 60) + 35;
    const womenPercent = Math.floor(Math.random() * 20) + 45;
    const scPercent = Math.floor(Math.random() * 15) + 20;
    const stPercent = Math.floor(Math.random() * 10) + 5;
    
    return {
        totalJobCards: Math.floor(baseWorkers * 1.3),
        activeWorkers: baseWorkers,
        persondays: baseWorkers * avgDays,
        avgDays: avgDays,
        expenditure: baseWorkers * avgDays * 250, // Rs 250 per day approx
        womenPercent: womenPercent,
        scPercent: scPercent,
        stPercent: stPercent,
        lastUpdate: "October 2025"
    };
}

function generateMonthlyTrends() {
    const months = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
    return months.map((month, i) => ({
        month: month,
        persondays: Math.floor(Math.random() * 5000000) + 3000000 + (i * 200000)
    }));
}

// ===== GLOBAL STATE =====
let allDistricts = [];
let currentDistrict = null;
let detectedDistrictCode = null;

// ===== INITIALIZATION =====
window.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    allDistricts = Object.entries(DISTRICTS_DATA).map(([code, data]) => ({
        code: code,
        name: data.name,
        lat: data.lat,
        lon: data.lon
    }));
    
    renderDistrictList(allDistricts);
    setupSearchFilter();
}

// ===== DISTRICT SELECTION =====
function renderDistrictList(districts) {
    const listContainer = document.getElementById('districtList');
    listContainer.innerHTML = '';
    
    districts.forEach(district => {
        const btn = document.createElement('button');
        btn.className = 'district-btn';
        btn.textContent = district.name;
        btn.onclick = () => selectDistrict(district.code);
        listContainer.appendChild(btn);
    });
}

function setupSearchFilter() {
    const searchInput = document.getElementById('districtSearch');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = allDistricts.filter(d => 
            d.name.toLowerCase().includes(searchTerm)
        );
        renderDistrictList(filtered);
    });
}

function selectDistrict(districtCode) {
    showLoading(true);
    
    setTimeout(() => {
        currentDistrict = allDistricts.find(d => d.code === districtCode);
        const data = generateDistrictData(districtCode);
        displayDashboard(currentDistrict, data);
        showLoading(false);
        
        // Save to localStorage cache
        localStorage.setItem('lastDistrict', districtCode);
        localStorage.setItem(`district_${districtCode}`, JSON.stringify(data));
    }, 500);
}

function displayDashboard(district, data) {
    // Hide selection, show dashboard
    document.getElementById('districtSelection').style.display = 'none';
    document.getElementById('dashboardView').style.display = 'block';
    
    // Update header
    document.getElementById('districtTitle').textContent = district.name + ' District';
    document.getElementById('lastUpdate').textContent = data.lastUpdate;
    
    // Update metrics
    document.getElementById('jobCards').textContent = formatNumber(data.totalJobCards);
    document.getElementById('activeWorkers').textContent = formatNumber(data.activeWorkers);
    document.getElementById('avgDays').textContent = data.avgDays + ' days';
    document.getElementById('totalExpenditure').textContent = '₹' + formatCurrency(data.expenditure);
    
    // Update demographics
    document.getElementById('womenPercent').textContent = data.womenPercent + '%';
    document.getElementById('scPercent').textContent = data.scPercent + '%';
    document.getElementById('stPercent').textContent = data.stPercent + '%';
    
    // Update performance
    updatePerformance(data.avgDays);
    
    // Render charts
    renderComparison(data.avgDays);
    renderTrends();
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function updatePerformance(avgDays) {
    const fill = document.getElementById('progressFill');
    const text = document.getElementById('performanceText');
    
    const percentage = Math.min((avgDays / 100) * 100, 100);
    fill.style.width = percentage + '%';
    fill.textContent = percentage.toFixed(0) + '%';
    
    if (avgDays >= 80) {
        text.innerHTML = '🌟 Excellent Performance - Exceeding targets!';
    } else if (avgDays >= 50) {
        text.innerHTML = '👍 Good Performance - Above average delivery';
    } else if (avgDays >= 30) {
        text.innerHTML = '📊 Average Performance - Room for improvement';
    } else {
        text.innerHTML = '📈 Needs Improvement - Below state average';
    }
}

function renderComparison(districtDays) {
    const stateAvg = 52; // Sample state average
    const target = 100;
    
    const maxDays = Math.max(districtDays, stateAvg, target);
    
    const html = `
        <div class="comparison-item">
            <div class="comparison-label">Your District</div>
            <div class="comparison-bar-container">
                <div class="comparison-bar district-bar" style="width: ${(districtDays/maxDays)*100}%">
                    ${districtDays} days
                </div>
            </div>
        </div>
        <div class="comparison-item">
            <div class="comparison-label">State Average (UP)</div>
            <div class="comparison-bar-container">
                <div class="comparison-bar state-bar" style="width: ${(stateAvg/maxDays)*100}%">
                    ${stateAvg} days
                </div>
            </div>
        </div>
        <div class="comparison-item">
            <div class="comparison-label">Target (Legal Guarantee)</div>
            <div class="comparison-bar-container">
                <div class="comparison-bar target-bar" style="width: ${(target/maxDays)*100}%">
                    ${target} days
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('comparisonChart').innerHTML = html;
}

function renderTrends() {
    const trends = generateMonthlyTrends();
    const maxPersondays = Math.max(...trends.map(t => t.persondays));
    
    const html = trends.map(trend => `
        <div class="bar-group">
            <div class="bar-label">${trend.month} 2025</div>
            <div class="bar-container">
                <div class="bar" style="width: ${(trend.persondays/maxPersondays)*100}%">
                    ${formatShort(trend.persondays)} person-days
                </div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('trendsChart').innerHTML = html;
}

// ===== LOCATION DETECTION =====
function detectLocation() {
    if (!navigator.geolocation) {
        alert('Your browser does not support location detection');
        return;
    }
    
    showLoading(true);
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            const nearest = findNearestDistrict(latitude, longitude);
            
            showLoading(false);
            
            if (nearest) {
                detectedDistrictCode = nearest.code;
                showLocationBanner(nearest.name);
            } else {
                alert('Could not find nearest district');
            }
        },
        (error) => {
            showLoading(false);
            let message = 'Could not detect location';
            
            if (error.code === error.PERMISSION_DENIED) {
                message = 'Please allow location access in your browser settings';
            } else if (error.code === error.POSITION_UNAVAILABLE) {
                message = 'Location information unavailable';
            } else if (error.code === error.TIMEOUT) {
                message = 'Location request timed out';
            }
            
            alert(message);
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

function findNearestDistrict(lat, lon) {
    let nearest = null;
    let minDistance = Infinity;
    
    allDistricts.forEach(district => {
        const distance = calculateDistance(lat, lon, district.lat, district.lon);
        if (distance < minDistance) {
            minDistance = distance;
            nearest = district;
        }
    });
    
    return nearest;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

function showLocationBanner(districtName) {
    document.getElementById('detectedDistrict').textContent = districtName;
    document.getElementById('locationBanner').style.display = 'block';
}

function confirmLocation() {
    if (detectedDistrictCode) {
        selectDistrict(detectedDistrictCode);
        dismissLocation();
    }
}

function dismissLocation() {
    document.getElementById('locationBanner').style.display = 'none';
    detectedDistrictCode = null;
}

// ===== HELP MODAL =====
function showHelp(type) {
    const modalBody = document.getElementById('modalBody');
    
    const explanations = {
        jobCards: {
            icon: '📋',
            title: 'Job Cards',
            description: 'A Job Card is an official document issued to rural households that entitles them to demand work under MGNREGA. It contains details of all adult members of the household willing to do unskilled manual work. Each household can receive a maximum of 100 days of guaranteed wage employment per financial year.'
        },
        workers: {
            icon: '👷',
            title: 'Active Workers',
            description: 'Active Workers are the total number of individuals who have worked under MGNREGA in the current financial year. This includes all job card holders who have been provided employment, regardless of the number of days worked. Higher numbers indicate better program implementation and demand for employment.'
        },
        days: {
            icon: '📅',
            title: 'Average Work Days',
            description: 'This shows the average number of days of employment provided per household in the district. The MGNREGA Act guarantees 100 days of employment per household per year. A higher average indicates better implementation, while lower numbers suggest either lower demand or implementation challenges.'
        },
        expenditure: {
            icon: '💰',
            title: 'Total Expenditure',
            description: 'Total expenditure includes all money spent on wages paid to workers and materials used in MGNREGA projects. The law mandates that at least 60% of the total expenditure should be spent on wages. All payments are made directly to workers\' bank accounts through the Aadhaar-based payment system.'
        }
    };
    
    const exp = explanations[type];
    modalBody.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 72px; margin-bottom: 20px;">${exp.icon}</div>
            <h2 style="font-size: 28px; margin-bottom: 15px; color: #138808;">${exp.title}</h2>
            <p style="font-size: 18px; color: #212121; line-height: 1.6; text-align: left;">
                ${exp.description}
            </p>
        </div>
    `;
    
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// ===== NAVIGATION =====
function goBack() {
    document.getElementById('dashboardView').style.display = 'none';
    document.getElementById('districtSelection').style.display = 'block';
    currentDistrict = null;
    window.scrollTo(0, 0);
}

// ===== UTILITY FUNCTIONS =====
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function formatCurrency(amount) {
    const crore = amount / 10000000;
    if (crore >= 1) {
        return crore.toFixed(2) + ' Crore';
    }
    const lakh = amount / 100000;
    return lakh.toFixed(2) + ' Lakh';
}

function formatShort(num) {
    if (num >= 10000000) {
        return (num / 10000000).toFixed(1) + ' Cr';
    } else if (num >= 100000) {
        return (num / 100000).toFixed(1) + ' L';
    }
    return formatNumber(num);
}

function showLoading(show) {
    document.getElementById('loading').style.display = show ? 'flex' : 'none';
}

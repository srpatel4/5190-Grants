/* ============================================
   APP.JS — FRC 5190 Falcon Fury Grant Tracker
   ============================================ */

// --- Grant Data (verified as of April 1, 2026) ---
const GRANTS = [
    {
        id: 1,
        name: "Student STEM Enrichment Program (SSEP)",
        funder: "Burroughs Wellcome Fund",
        amount: "Up to $60,000/year (multi-year)",
        deadline: "2026-06-10",
        deadlineLabel: "June 10, 2026",
        status: "open",
        category: "STEM Education",
        scope: "North Carolina",
        eligibility: "Open to NC-based 501(c)(3) non-profits. Supports hands-on, inquiry-based K–12 STEM activities. Partnerships between nonprofits and schools encouraged.",
        url: "https://www.bwfund.org/funding-opportunities/stem-education/",
        detailsUrl: "https://www.bwfund.org/",
        highlight: true
    },
    {
        id: 2,
        name: "Grades 6–12 STEM Grant (Under $5,000)",
        funder: "Toshiba America Foundation",
        amount: "Up to $5,000",
        deadline: "2026-06-01",
        deadlineLabel: "June 1, 2026 (Rolling)",
        status: "open",
        category: "Robotics / STEM",
        scope: "Nationwide",
        eligibility: "For project-based STEM learning in grades 6–12. Requires teacher/educator applicant. Non-profit schools eligible. Community teams may apply in partnership with a school.",
        url: "https://www.toshiba.com/taf/612.jsp",
        detailsUrl: "https://www.toshiba.com/taf/"
    },
    {
        id: 3,
        name: "Grades 6–12 STEM Grant (Over $5,000)",
        funder: "Toshiba America Foundation",
        amount: "Up to $25,000",
        deadline: "2026-05-01",
        deadlineLabel: "May 1, 2026",
        status: "open",
        category: "Robotics / STEM",
        scope: "Nationwide",
        eligibility: "For larger project-based STEM programs in grades 6–12. Must be submitted by classroom teacher. Non-profit organizations should call TAF first to discuss eligibility.",
        url: "https://www.toshiba.com/taf/612.jsp",
        detailsUrl: "https://www.toshiba.com/taf/"
    },
    {
        id: 4,
        name: "NSF STEM K-12 Program",
        funder: "National Science Foundation",
        amount: "Varies (research grants)",
        deadline: null,
        deadlineLabel: "Rolling — Accepts proposals anytime",
        status: "rolling",
        category: "STEM Research",
        scope: "Nationwide",
        eligibility: "Open to U.S.-based 501(c)(3) non-profit organizations. Supports research advancing STEM teaching & learning. Concept paper to STEMK12@nsf.gov recommended first.",
        url: "https://www.nsf.gov/publications/pub_summ.jsp?ods_key=nsf25545",
        detailsUrl: "https://www.nsf.gov/"
    },
    {
        id: 5,
        name: "FIRST Team Grants",
        funder: "FIRST Inspires / Various Sponsors",
        amount: "Varies by sponsor",
        deadline: null,
        deadlineLabel: "Various — Check FIRST Dashboard",
        status: "rolling",
        category: "Robotics",
        scope: "Nationwide",
        eligibility: "Available to registered FIRST teams (FRC, FTC, FLL). Grants posted throughout the year on the FIRST Dashboard under 'Team Finances > Funds & Grants'. Community teams eligible.",
        url: "https://www.firstinspires.org/robotics/frc/team-grants",
        detailsUrl: "https://www.firstinspires.org/"
    },
    {
        id: 6,
        name: "Wake County Community Foundation Grant",
        funder: "NC Community Foundation",
        amount: "Varies",
        deadline: "2026-08-04",
        deadlineLabel: "Aug 4, 2026 (opens Jul 3)",
        status: "upcoming",
        category: "Community",
        scope: "Wake County, NC",
        eligibility: "For 501(c)(3) non-profits with annual budgets under $500,000 serving Wake County. Supports education and community programs. Applications open July 3, 2026.",
        url: "https://www.nccommunityfoundation.org/",
        detailsUrl: "https://www.nccommunityfoundation.org/"
    },
    {
        id: 7,
        name: "Education & Youth Grants",
        funder: "Triangle Community Foundation",
        amount: "Varies",
        deadline: null,
        deadlineLabel: "TBD — Monitor website",
        status: "upcoming",
        category: "Education",
        scope: "Triangle Region (Wake, Durham, Orange, Chatham)",
        eligibility: "For 501(c)(3) non-profits serving youth ages 5–24. Operates every-other-year cycle. Sign up for newsletter and attend monthly office hours for updates.",
        url: "https://trianglecf.org/nonprofits/grants/",
        detailsUrl: "https://trianglecf.org/"
    },
    {
        id: 8,
        name: "State Youth Council Mini Grant",
        funder: "NC Department of Administration",
        amount: "Up to $500",
        deadline: null,
        deadlineLabel: "TBD — Check NC DOA website",
        status: "upcoming",
        category: "Youth Programs",
        scope: "North Carolina",
        eligibility: "Small grants for innovative youth projects. Great for specific project components like competition fees or materials. Check NC DOA website for next application cycle.",
        url: "https://ncadmin.nc.gov/",
        detailsUrl: "https://ncadmin.nc.gov/"
    },
    // --- Corporate Giving from Team Member Employers ---
    {
        id: 9,
        name: "Lenovo Foundation — STEM Partnership",
        funder: "Lenovo (Team Member Employer)",
        amount: "Varies",
        deadline: null,
        deadlineLabel: "Contact giving@lenovo.com",
        status: "corporate",
        category: "Corporate Giving",
        scope: "Cary, NC (HQ)",
        eligibility: "Lenovo Foundation focuses on STEM education for underrepresented populations. Headquartered in Morrisville/Cary. Email giving@lenovo.com to inquire about partnership. Have team member introduce your org internally.",
        url: "https://www.lenovo.com/us/en/about/social-impact/",
        detailsUrl: "https://www.lenovo.com/"
    },
    {
        id: 10,
        name: "Cisco Global Impact Cash Grants & Tech Donations",
        funder: "Cisco (Team Member Employer)",
        amount: "Varies — also tech equipment via TechSoup",
        deadline: null,
        deadlineLabel: "Rolling — Check Cisco Foundation portal",
        status: "corporate",
        category: "Corporate Giving",
        scope: "Nationwide / RTP, NC",
        eligibility: "Cisco provides cash grants and donates networking/comm equipment to 501(c)(3) nonprofits. Must serve 65%+ underserved populations. Apply via Cisco Foundation eligibility quiz. Also request tech equipment through TechSoup.",
        url: "https://www.cisco.com/c/en/us/about/csr/impact/cisco-foundation.html",
        detailsUrl: "https://www.cisco.com/"
    },
    {
        id: 11,
        name: "IBM Employee Matching Gifts & Volunteer Grants",
        funder: "IBM (Team Member Employer)",
        amount: "Matches employee donations + volunteer grants",
        deadline: null,
        deadlineLabel: "Ongoing — via IBM employee portal",
        status: "corporate",
        category: "Employee Match",
        scope: "Nationwide / RTP, NC",
        eligibility: "IBM matches employee donations to educational institutions and 501(c)(3) nonprofits. Employees who volunteer regularly can request cash/tech grants for your org. Ask your IBM team member to use the IBM Giving & Volunteerism portal.",
        url: "https://www.ibm.com/impact",
        detailsUrl: "https://www.ibm.com/"
    },
    {
        id: 12,
        name: "Red Hat Matching Gifts & Volunteer Grants",
        funder: "Red Hat (Team Member Employer)",
        amount: "Matches donations + volunteer hour grants",
        deadline: null,
        deadlineLabel: "Ongoing — via Benevity platform",
        status: "corporate",
        category: "Employee Match",
        scope: "Raleigh, NC (HQ)",
        eligibility: "Red Hat matches employee personal donations and provides grants where employees volunteer regularly. Managed through Benevity platform. Contact redhatcares@redhat.com. Red Hat employees get Volunteer PTO. Headquartered in Raleigh — great local connection.",
        url: "https://www.redhat.com/en/about/social-innovation",
        detailsUrl: "https://www.redhat.com/"
    },
    {
        id: 13,
        name: "SAS Community Donation Request",
        funder: "SAS Institute (Cary, NC HQ)",
        amount: "Varies",
        deadline: null,
        deadlineLabel: "Submit request via SAS.com",
        status: "corporate",
        category: "Corporate Giving",
        scope: "Cary, NC (HQ)",
        eligibility: "SAS is headquartered in Cary, NC — your local corporate neighbor. Submit a donation request through their CSR / community giving page. Emphasis on education initiatives in the local community. Have SAS team members advocate internally.",
        url: "https://www.sas.com/en_us/company-information/corporate-social-responsibility.html",
        detailsUrl: "https://www.sas.com/"
    },
    {
        id: 14,
        name: "Fidelity Employee Matching Gifts to Education",
        funder: "Fidelity Investments (Team Member Employer)",
        amount: "Matches employee donations to education",
        deadline: null,
        deadlineLabel: "Ongoing — via Fidelity employee portal",
        status: "corporate",
        category: "Employee Match",
        scope: "Nationwide / RTP, NC",
        eligibility: "Fidelity matches eligible employee contributions to qualified educational institutions and nonprofits. Ask your Fidelity team members to donate and request the company match. Also explore Fidelity Charitable donor-advised fund engagement.",
        url: "https://www.fidelityfoundation.org/",
        detailsUrl: "https://www.fidelity.com/"
    },
    {
        id: 15,
        name: "Caterpillar Foundation — STEM Education",
        funder: "Caterpillar Inc. (Team Member Employer)",
        amount: "Varies",
        deadline: null,
        deadlineLabel: "Submit inquiry via Caterpillar.com",
        status: "corporate",
        category: "Corporate Giving",
        scope: "Nationwide",
        eligibility: "Caterpillar Foundation supports STEM education and community development. Have team member(s) at Caterpillar bring your robotics team to the attention of their local community engagement coordinator.",
        url: "https://www.caterpillar.com/en/company/caterpillar-foundation.html",
        detailsUrl: "https://www.caterpillar.com/"
    },
    {
        id: 16,
        name: "Infosys Foundation USA — STEM & Maker Education",
        funder: "Infosys (Team Member Employer)",
        amount: "Varies — partnerships & resources",
        deadline: null,
        deadlineLabel: "Monitor infosys.org for partnerships",
        status: "corporate",
        category: "Corporate Giving",
        scope: "Nationwide",
        eligibility: "Infosys Foundation USA supports CS, maker education, and robotics for K-12. Provides professional development for teachers and partners with orgs expanding STEM access for underrepresented communities. Inquire through infosys.org.",
        url: "https://www.infosys.org/infosys-foundation-usa.html",
        detailsUrl: "https://www.infosys.org/"
    },
    {
        id: 17,
        name: "Pentair Employee Matching Gifts",
        funder: "Pentair (Team Member Employer)",
        amount: "Matches employee donations",
        deadline: null,
        deadlineLabel: "Ongoing — via Pentair employee portal",
        status: "corporate",
        category: "Employee Match",
        scope: "Nationwide",
        eligibility: "Pentair matches qualifying employee contributions to nonprofits. Ask your Pentair team member to donate and request the company match through the Team Pentair portal.",
        url: "https://www.pentair.com/en-us/about-pentair/corporate-responsibility.html",
        detailsUrl: "https://www.pentair.com/"
    },
    {
        id: 18,
        name: "American Airlines — Let Good Take Flight (In-Kind)",
        funder: "American Airlines (Team Member Employer)",
        amount: "AAdvantage mileage certificates / in-kind",
        deadline: null,
        deadlineLabel: "Submit request via aa.com",
        status: "corporate",
        category: "In-Kind Donation",
        scope: "Hub cities (Charlotte nearby)",
        eligibility: "American Airlines donates AAdvantage mileage certificates and in-kind support to 501(c)(3) nonprofits near hub cities. Charlotte, NC hub is geographically close. Must be registered nonprofit for 3+ years. Great for covering travel to competitions.",
        url: "https://www.aa.com/i18n/customer-service/about-us/let-good-take-flight/let-good-take-flight.jsp",
        detailsUrl: "https://www.aa.com/"
    }
];

const grantsGrid = document.getElementById('grants-grid');
const searchInput = document.getElementById('search-input');
const emptyState = document.getElementById('empty-state');
const filterBtns = document.querySelectorAll('.filter-btn');

// Modal Elements
const assigneeModal = document.getElementById('assignee-modal');
const modalClose = document.getElementById('modal-close');
const assigneeInput = document.getElementById('assignee-name-input');
const btnAddAssignee = document.getElementById('btn-add-assignee');
const modalGrantTitle = document.getElementById('modal-grant-title');

let activeFilter = 'all';
let currentModalGrantId = null;

// --- Data State (localStorage) ---
let assignments = JSON.parse(localStorage.getItem('frc5190_assignments')) || {};
// e.g. { "1": ["Alice", "Bob"], "2": ["Charlie"] }

// --- Initialize ---
function init() {
    if (grantsGrid && searchInput) {
        updateHeroStats();
        renderGrants();
        bindEvents();
        startCountdownTimers();
    }
}

// --- Hero Stats ---
function updateHeroStats() {
    const openCount = GRANTS.filter(g => g.status === 'open' || g.status === 'rolling').length;
    const upcomingCount = GRANTS.filter(g => g.status === 'upcoming').length;
    const corporateCount = GRANTS.filter(g => g.status === 'corporate').length;

    animateCounter('stat-open', openCount);
    animateCounter('stat-upcoming', upcomingCount);
    animateCounter('stat-corporate', corporateCount);
    animateCounter('stat-total', GRANTS.length);
}

function animateCounter(statId, target) {
    const el = document.querySelector(`#${statId} .stat-number`);
    let current = 0;
    const duration = 1200;
    const step = Math.max(1, Math.floor(target / (duration / 30)));
    const interval = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(interval);
    }, 30);
}

// --- Render ---
function renderGrants() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const filtered = GRANTS.filter(g => {
        const matchesFilter = activeFilter === 'all' || g.status === activeFilter;
        const matchesSearch = !searchTerm ||
            g.name.toLowerCase().includes(searchTerm) ||
            g.funder.toLowerCase().includes(searchTerm) ||
            g.category.toLowerCase().includes(searchTerm) ||
            g.eligibility.toLowerCase().includes(searchTerm) ||
            g.scope.toLowerCase().includes(searchTerm);
        return matchesFilter && matchesSearch;
    });

    grantsGrid.innerHTML = '';

    if (filtered.length === 0) {
        emptyState.hidden = false;
        grantsGrid.style.display = 'none';
        return;
    }

    emptyState.hidden = true;
    grantsGrid.style.display = 'grid';

    filtered.forEach((grant, i) => {
        const card = document.createElement('div');
        card.className = 'grant-card';
        // Remove style animationDelay to let intersection observer handle it
        card.innerHTML = buildCardHTML(grant);
        grantsGrid.appendChild(card);
    });

    setupIntersectionObserver();
}

function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                
                // Animate progress bar widths after card appears
                const fill = entry.target.querySelector('.progress-fill');
                if (fill && fill.dataset.targetWidth) {
                    setTimeout(() => {
                        fill.style.width = fill.dataset.targetWidth;
                    }, 200); // slight delay after card appears
                }
                obs.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -50px 0px", threshold: 0.1 });

    document.querySelectorAll('.grant-card').forEach(card => observer.observe(card));
}

function buildCardHTML(grant) {
    const statusLabels = { open: 'Open Now', upcoming: 'Upcoming', rolling: 'Rolling', corporate: 'Corporate' };
    const countdown = grant.deadline ? getCountdownString(grant.deadline) : null;
    const isUrgent = grant.deadline && getDaysRemaining(grant.deadline) <= 14 && getDaysRemaining(grant.deadline) > 0;
    const assignees = assignments[grant.id] || [];

    let assigneesHTML = assignees.map(name => `
        <span class="assignee-tag">
            ${name}
            <button class="remove-assignee" onclick="removeAssignee(${grant.id}, '${name}')" aria-label="Remove ${name}">&times;</button>
        </span>
    `).join('');

    return `
        <div class="card-header">
            <span class="card-category">${grant.category}</span>
            <span class="card-status ${grant.status}">
                <span class="status-dot"></span>
                ${statusLabels[grant.status]}
            </span>
        </div>
        <h3 class="card-title">${grant.name}</h3>
        <p class="card-funder">By <strong>${grant.funder}</strong> · ${grant.scope}</p>
        
        <!-- Assignees Section -->
        <div class="card-assignees">
            <div class="assignees-header">
                <strong>Assigned:</strong>
                <button class="btn-edit-assignees" onclick="openAssigneeModal(${grant.id}, '${grant.name.replace(/'/g, "\\'")}')">+ Add</button>
            </div>
            <div class="assignees-list">
                ${assignees.length > 0 ? assigneesHTML : '<span class="detail-label" style="text-transform:none">Unassigned</span>'}
            </div>
        </div>

        <div class="card-details">
            <div class="detail-item">
                <span class="detail-label">Amount</span>
                <span class="detail-value amount">${grant.amount}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Deadline</span>
                <span class="detail-value">${grant.deadlineLabel}</span>
            </div>
        </div>
        ${(() => {
            if (!grant.deadline) return '';
            const daysLeft = getDaysRemaining(grant.deadline);
            if (daysLeft < 0) return `<div class="card-countdown"><span class="countdown-value urgent">Deadline Passed</span></div>`;
            
            // Calculate progress (90 days = 100% green, 0 days = 0% red)
            const progress = Math.max(0, Math.min(100, (daysLeft / 90) * 100));
            // Invert the physical bar logic requested: Bar stays full but changes color? 
            // Better: "Time spent": approaches 100% full as deadline nears.
            // Let's make it a shrinking "time remaining" bar (100% when > 90 days, shrinks towards 0)
            const isYellow = daysLeft <= 30 && daysLeft > 14;
            let barColorClass = isUrgent ? 'red' : (isYellow ? 'yellow' : '');

            return `
            <div class="card-countdown" data-deadline="${grant.deadline}">
                <div style="display: flex; justify-content: space-between;">
                    <span class="countdown-label">Time Remaining</span>
                    <span class="countdown-value ${isUrgent ? 'urgent' : ''}">${countdown}</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-fill ${barColorClass}" data-target-width="${progress}%" style="width: 0%;"></div>
                </div>
            </div>`;
        })()}
        <div class="card-eligibility">
            <strong>Eligibility:</strong> ${grant.eligibility}
        </div>
        <div class="card-actions">
            <a href="${grant.url}" target="_blank" rel="noopener noreferrer" class="btn-apply" id="apply-${grant.id}">
                Apply / Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
        </div>
    `;
}

// --- Countdown ---
function getDaysRemaining(dateStr) {
    const target = new Date(dateStr + 'T23:59:59');
    const now = new Date();
    return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
}

function getCountdownString(dateStr) {
    const target = new Date(dateStr + 'T23:59:59');
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) return 'Deadline Passed';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 30) {
        const months = Math.floor(days / 30);
        const remDays = days % 30;
        return `${months}mo ${remDays}d remaining`;
    }
    return `${days}d ${hours}h ${mins}m remaining`;
}

function startCountdownTimers() {
    setInterval(() => {
        document.querySelectorAll('.card-countdown').forEach(el => {
            const deadline = el.dataset.deadline;
            if (deadline) {
                const countdownEl = el.querySelector('.countdown-value');
                countdownEl.textContent = getCountdownString(deadline);
                const days = getDaysRemaining(deadline);
                if (days <= 14 && days > 0) {
                    countdownEl.classList.add('urgent');
                } else {
                    countdownEl.classList.remove('urgent');
                }
            }
        });
    }, 60000); // Update every minute
}

// --- Events ---
function bindEvents() {
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            renderGrants();
        });
    }

    if (filterBtns) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeFilter = btn.dataset.filter;
                renderGrants();
            });
        });
    }

    if (assigneeModal) {
        modalClose.addEventListener('click', closeModal);
        assigneeModal.addEventListener('click', (e) => {
            if (e.target === assigneeModal) closeModal();
        });

        btnAddAssignee.addEventListener('click', handleAddAssignee);
        assigneeInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleAddAssignee();
        });
    }
}

// --- Assignment Modal Logic ---
window.openAssigneeModal = function(grantId, grantName) {
    currentModalGrantId = grantId;
    modalGrantTitle.textContent = `Assign logic: ${grantName}`;
    assigneeInput.value = '';
    assigneeModal.hidden = false;
    assigneeModal.style.display = 'flex';
    setTimeout(() => assigneeInput.focus(), 50);
}

function closeModal() {
    assigneeModal.hidden = true;
    assigneeModal.style.display = 'none';
    currentModalGrantId = null;
}

function handleAddAssignee() {
    const name = assigneeInput.value.trim();
    if (!name || currentModalGrantId === null) return;

    if (!assignments[currentModalGrantId]) {
        assignments[currentModalGrantId] = [];
    }
    
    // Check dupe
    if (!assignments[currentModalGrantId].includes(name)) {
        assignments[currentModalGrantId].push(name);
        saveAssignments();
        renderGrants();
    }
    closeModal();
}

window.removeAssignee = function(grantId, name) {
    if (!assignments[grantId]) return;
    assignments[grantId] = assignments[grantId].filter(n => n !== name);
    saveAssignments();
    renderGrants();
}

function saveAssignments() {
    localStorage.setItem('frc5190_assignments', JSON.stringify(assignments));
}

// --- Boot ---
document.addEventListener('DOMContentLoaded', init);

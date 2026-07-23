// Simple view switching
const navLinks = document.querySelectorAll('.nav-link');
const views = document.querySelectorAll('.view');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links and views
        navLinks.forEach(l => l.classList.remove('active'));
        views.forEach(v => v.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
        
        // Show corresponding view
        const viewName = link.dataset.view + '-view';
        document.getElementById(viewName).classList.add('active');
    });
});

// Button event handlers
const connectBtn = document.getElementById('connectBtn');
if (connectBtn) {
    connectBtn.addEventListener('click', () => {
        console.log('Connect to GitHub clicked');
        alert('GitHub authentication would be initiated here');
    });
}

const newStackBtn = document.getElementById('newStackBtn');
if (newStackBtn) {
    newStackBtn.addEventListener('click', () => {
        console.log('New stack creation initiated');
        alert('Open dialog to create new PR stack');
    });
}

// Delete stack buttons
const deleteButtons = document.querySelectorAll('.btn-danger');
deleteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (btn.textContent.includes('Delete Stack')) {
            e.stopPropagation();
            if (confirm('Are you sure you want to delete this stack?')) {
                console.log('Stack deleted');
                btn.closest('.stack-card').style.opacity = '0.5';
                btn.closest('.stack-card').style.pointerEvents = 'none';
            }
        }
    });
});

// View Details buttons
const detailsButtons = document.querySelectorAll('.stack-card .btn-small:not(.btn-danger)');
detailsButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const stackCard = btn.closest('.stack-card');
        const stackTitle = stackCard.querySelector('.stack-header h3').textContent;
        console.log('Viewing details for:', stackTitle);
        alert(`Details view for: ${stackTitle}\n\nThis would open a detailed view with merge information and dependency analysis.`);
    });
});

// Search functionality
const searchInput = document.querySelector('.search-input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('.pr-table tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });
}

// Filter functionality
const filterSelect = document.querySelector('.filter-select');
if (filterSelect) {
    filterSelect.addEventListener('change', (e) => {
        const filterValue = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('.pr-table tbody tr');
        
        rows.forEach(row => {
            if (filterValue === 'all states') {
                row.style.display = '';
            } else {
                const badgeText = row.querySelector('.badge').textContent.toLowerCase();
                row.style.display = badgeText.includes(filterValue) ? '' : 'none';
            }
        });
    });
}

// Mock data for demo purposes
const mockData = {
    stacks: [
        {
            id: 1,
            title: 'Feature: Dark Mode Support',
            prs: [
                { number: 1234, title: 'Add dark mode toggle to settings', status: 'DRAFT' },
                { number: 1235, title: 'Implement CSS theme variables', status: 'REVIEW' },
                { number: 1236, title: 'Update documentation for themes', status: 'APPROVED' }
            ]
        },
        {
            id: 2,
            title: 'Refactor: API Response Handler',
            prs: [
                { number: 1220, title: 'Refactor error handling middleware', status: 'APPROVED' },
                { number: 1221, title: 'Add retry logic and exponential backoff', status: 'REVIEW' }
            ]
        },
        {
            id: 3,
            title: 'Chore: Update Dependencies',
            prs: [
                { number: 1215, title: 'Update React and TypeScript versions', status: 'DRAFT' }
            ]
        }
    ],
    activity: [
        { type: 'approved', pr: 1236, message: 'PR #1236 was approved' },
        { type: 'comment', pr: 1235, message: 'New comment on PR #1235' },
        { type: 'created', pr: 1234, message: 'PR #1234 created' },
        { type: 'stack', message: 'Stack created: Feature: Dark Mode Support' },
        { type: 'approved', pr: 1220, message: 'PR #1220 was approved' }
    ]
};

// Log mock data availability for debugging
console.log('Frontend app loaded successfully');
console.log('Mock data available:', mockData);

// Initialize tooltips for badges
const badges = document.querySelectorAll('.badge');
badges.forEach(badge => {
    badge.addEventListener('mouseenter', function() {
        const text = this.textContent;
        if (text === 'DRAFT') {
            this.title = 'Pull request is in draft state';
        } else if (text === 'REVIEW') {
            this.title = 'Pull request is under review';
        } else if (text === 'APPROVED') {
            this.title = 'Pull request has been approved';
        }
    });
});
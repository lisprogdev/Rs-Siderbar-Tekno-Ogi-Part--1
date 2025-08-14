// Sidebar submenu toggle active state
const sidebar = document.getElementById('sidebar');
const links = sidebar.querySelectorAll('.components > li > a');

links.forEach(link => {
    link.addEventListener('click', function() {
        links.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Highlight submenu when child is clicked
const subLinks = sidebar.querySelectorAll('.collapse li a');
subLinks.forEach(sublink => {
    sublink.addEventListener('click', function(e) {
        links.forEach(l => l.classList.remove('active'));
        const parent = this.closest('ul.collapse');
        const parentToggle = sidebar.querySelector(`a[data-bs-toggle][href="#${parent.id}"]`);
        if(parentToggle) parentToggle.classList.add('active');
    });
});

// Sidebar open/close toggle for mobile
const sidebarToggle = document.getElementById('sidebarToggle');
let sidebarOverlay = document.querySelector('.sidebar-overlay');
if (!sidebarOverlay) {
    sidebarOverlay = document.createElement('div');
    sidebarOverlay.className = 'sidebar-overlay';
    document.body.appendChild(sidebarOverlay);
}

function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
    document.body.classList.add('sidebar-open');
}

function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    document.body.classList.remove('sidebar-open');
}

if (sidebarToggle) {
    sidebarToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        if (sidebar.classList.contains('open')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });
}

sidebarOverlay.addEventListener('click', closeSidebar);

// Optional: close sidebar on menu click (mobile only)
const allSidebarLinks = sidebar.querySelectorAll('a');
allSidebarLinks.forEach(link => {
    link.addEventListener('click', function() {
        if (window.innerWidth < 992) {
            closeSidebar();
        }
    });
});

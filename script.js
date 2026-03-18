document.querySelectorAll('.three-dots-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation(); // Link click hone se bachane ke liye
        
        // Pehle se khule hue kisi bhi dropdown ko band karein
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            if (menu !== button.nextElementSibling) {
                menu.classList.remove('show');
            }
        });

        // Current dropdown ko toggle karein
        const currentMenu = button.nextElementSibling;
        currentMenu.classList.toggle('show');
    });
});

// Agar screen par kahin bhi bahar click ho to menu band ho jaye
window.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        menu.classList.remove('show');
    });
});






// Sidebar toggle aur hover functionality ke liye JavaScript





const sidebar = document.querySelector('.SideBar');
const sidebarBtn = document.querySelector('.sidebar-icon');
const sidebarImg = sidebarBtn.querySelector('img');

// Images paths
const toggleIconPath = "images/sidebar-icon.png";
const logoIconPath = "images/logo.png"; // Band hone par jo icon dikhana hai

sidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    
    // Icon change logic
    if (sidebar.classList.contains('collapsed')) {
        sidebarImg.src = logoIconPath;
    } else {
        sidebarImg.src = toggleIconPath;
    }
});

// Hover effects
sidebarBtn.addEventListener('mouseenter', () => {
    if (sidebar.classList.contains('collapsed')) {
        sidebarImg.src = toggleIconPath;
    }
});

sidebarBtn.addEventListener('mouseleave', () => {
    if (sidebar.classList.contains('collapsed')) {
        sidebarImg.src = logoIconPath;
    }
});
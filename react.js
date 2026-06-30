// --- Clock Functionality ---
function updateTerminalClock() {
    const now = new Date();
    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
    
    const dayOfWeek = days[now.getDay()];
    const month = months[now.getMonth()];
    const dayOfMonth = now.getDate().toString().padStart(2, '0');
    
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; 
    const strHours = hours.toString().padStart(2, '0');
    
    const dateString = `${dayOfWeek}, ${month} ${dayOfMonth}`;
    const timeString = `${strHours}:${minutes} ${ampm}`;
    
    document.getElementById('datetime').innerHTML = `${dateString}<br>${timeString}`;
}

// Initialize clock
updateTerminalClock();
setInterval(updateTerminalClock, 1000);

// --- View Transition Logic ---
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload
    
    // Hide login view
    document.getElementById('login-view').classList.add('hidden');
    
    // Show dashboard view
    document.getElementById('dashboard-view').classList.remove('hidden');
    
    // Update active nav state
    const navLinks = document.querySelectorAll('footer nav a');
    navLinks.forEach(link => link.classList.remove('active'));
    // Set 'CERTIFICATIONS' as active to match the dashboard view
    navLinks[2].classList.add('active'); 
});
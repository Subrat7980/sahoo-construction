// Automatic theme switching based on time of day
async function getCurrentTheme() {
    try {
        // Try to get theme from backend API
        const response = await fetch('http://localhost:3001/api/theme');
        if (response.ok) {
            const data = await response.json();
            console.log('Using backend theme:', data.theme, data.fallback ? '(fallback)' : '(accurate)');
            return data.theme;
        }
    } catch (error) {
        console.log('Backend not available, using local time calculation');
    }

    // Fallback to local time calculation (6 AM to 6 PM = light, otherwise dark)
    const now = new Date();
    const hour = now.getHours();
    return (hour >= 6 && hour < 18) ? 'light' : 'dark';
}

function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

async function initializeTheme() {
    // Check if user has manually set a theme preference
    const savedTheme = localStorage.getItem('theme');
    const autoTheme = await getCurrentTheme();

    // Use saved theme if it exists and matches current time preference, otherwise use auto theme
    const themeToUse = savedTheme && savedTheme === autoTheme ? savedTheme : autoTheme;

    setTheme(themeToUse);
}

// Initialize theme on page load
initializeTheme();

// Update theme every hour to handle time changes
setInterval(initializeTheme, 60 * 60 * 1000); // Check every hour

// Contact form submission
document.querySelector(".contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! Sahoo Construction will contact you soon.");
});

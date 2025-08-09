document.addEventListener('DOMContentLoaded', () => {
    const themeToggleButton = document.getElementById('theme-toggle');
    const body = document.body;

    // Function to apply the saved theme on page load
    const applySavedTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        // If 'dark' is saved, add the dark-mode class
        if (savedTheme === 'dark') {
            body.classList.add('dark-mode');
        }
    };

    // Function to toggle the theme and save the preference
    const toggleTheme = () => {
        body.classList.toggle('dark-mode');

        // Check if dark mode is active and save the choice to localStorage
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    };

    // Event listener for the toggle button
    themeToggleButton.addEventListener('click', toggleTheme);

    // Apply the saved theme when the page loads
    applySavedTheme();
});

document.addEventListener("DOMContentLoaded", function () {
    const ctx = document.getElementById('salesChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Sales',
                data: [150, 200, 250, 300],
                borderColor: 'blue',
                borderWidth: 2
            }]
        }
    });

    // Sidebar toggle button
    document.getElementById("sidebarToggle").addEventListener("click", function () {
        document.getElementById("collapsibleSidebar").classList.toggle("show");
    });
});


//-------------------loader--------------//
window.onload = function () {
    setTimeout(function () {
        document.querySelector(".loader").classList.add("hidden");
    }, 2000); // 2000 milliseconds = 2 seconds ka extra delay
}; 

// ----------fourth one---------//
function setProgress(percentage) {
    const progressFill = document.getElementById('progressFill');
    const percentageText = document.getElementById('percentageText');

    // Ensure percentage is within 0 - 100
    percentage = Math.max(0, Math.min(percentage, 100));

    // Convert percentage to rotation angle (0° to 180°)
    const rotationAngle = (percentage / 100) * 180;

    // Apply rotation
    progressFill.style.transform = `rotate(${rotationAngle}deg)`;

    // Update text
    percentageText.textContent = `${percentage}%`;
}

// Example: Set progress to 75% after 1 second
setTimeout(() => {
    setProgress(67);
}, 1000);

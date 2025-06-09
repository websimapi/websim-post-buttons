document.addEventListener('DOMContentLoaded', () => {
    const feedButton = document.getElementById('feed-button');
    const indicator = document.getElementById('indicator');

    let notificationCount = 2;

    if (indicator) {
        indicator.textContent = notificationCount;
    }

    if (feedButton) {
        feedButton.addEventListener('click', () => {
            if (notificationCount > 1) {
                notificationCount--;
                if (indicator) {
                    indicator.textContent = notificationCount;
                }
                feedButton.classList.add('clicked');
            }
        });
    }
});


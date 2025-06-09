document.addEventListener('DOMContentLoaded', () => {
    const feedButton = document.getElementById('feed-button');
    const indicator = document.getElementById('indicator');

    let notificationCount = 2;

    if (indicator) {
        indicator.textContent = notificationCount;
    }

    if (feedButton) {
        feedButton.addEventListener('click', () => {
            const postButton = document.getElementById('post-button');
            if (postButton) {
                postButton.remove();
            }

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
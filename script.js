document.addEventListener('DOMContentLoaded', () => {
    const postButton = document.getElementById('post-button');
    const feedButton = document.getElementById('feed-button');
    const indicator = document.getElementById('indicator');

    let notificationCount = 2;

    if (indicator) {
        indicator.textContent = notificationCount;
    }

    if (postButton) {
        postButton.addEventListener('click', () => {
            postButton.remove();
        });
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


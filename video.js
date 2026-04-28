const video = document.getElementById('laptopVideo');

const togglePlay = () => {
    if (video.paused)
    {
        video.play();
    } else
    {
        video.pause();
    }
};

video.addEventListener('click', togglePlay);

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space')
    {
        e.preventDefault();
        togglePlay();
    }
});
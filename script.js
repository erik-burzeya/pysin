const keys = document.querySelectorAll(".pysin-piano__key");

const activePointers = new Map();
const activeCounts = new Map();

function pressKey(key, pointerId) {
    if (activePointers.has(pointerId)) return;

    const audio = new Audio(`sounds/${key.dataset.note}.wav`);
    audio.preload = "auto";

    activePointers.set(pointerId, { key, audio });

    const count = (activeCounts.get(key) || 0) + 1;
    activeCounts.set(key, count);

    key.classList.add("is-pressed");

    audio.play().catch(() => {});
}

function releaseKey(pointerId) {
    const active = activePointers.get(pointerId);

    if (!active) return;

    const { key, audio } = active;

    audio.pause();
    audio.currentTime = 0;

    activePointers.delete(pointerId);

    const count = (activeCounts.get(key) || 1) - 1;

    if (count <= 0) {
        activeCounts.delete(key);
        key.classList.remove("is-pressed");
    } else {
        activeCounts.set(key, count);
    }
}

keys.forEach((key) => {

    key.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;

        event.preventDefault();

        key.setPointerCapture(event.pointerId);
        pressKey(key, event.pointerId);
    });

    key.addEventListener("pointerup", (event) => {
        releaseKey(event.pointerId);
    });

    key.addEventListener("pointercancel", (event) => {
        releaseKey(event.pointerId);
    });

    key.addEventListener("lostpointercapture", (event) => {
        releaseKey(event.pointerId);
    });

});

// Prevent keys from remaining pressed if the browser loses focus.
window.addEventListener("blur", () => {
    [...activePointers.keys()].forEach(releaseKey);
});
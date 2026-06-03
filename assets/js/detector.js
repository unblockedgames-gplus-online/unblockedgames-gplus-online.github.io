const videoUrl = document.getElementById("videoUrl");
const platformStatus = document.getElementById("platformStatus");

/* PLATFORM DETECTION */

function detectPlatform(url) {

    const cleanUrl = url.toLowerCase();

    if (
        cleanUrl.includes("youtube.com") ||
        cleanUrl.includes("youtu.be")
    ) {
        return {
            name: "YouTube",
            icon: "▶️"
        };
    }

    if (
        cleanUrl.includes("instagram.com")
    ) {
        return {
            name: "Instagram",
            icon: "📸"
        };
    }

    if (
        cleanUrl.includes("tiktok.com")
    ) {
        return {
            name: "TikTok",
            icon: "🎵"
        };
    }

    if (
        cleanUrl.includes("facebook.com") ||
        cleanUrl.includes("fb.watch")
    ) {
        return {
            name: "Facebook",
            icon: "📘"
        };
    }

    return null;
}

/* LIVE DETECTION */

videoUrl.addEventListener("input", () => {

    const url = videoUrl.value.trim();

    if (!url) {
        platformStatus.innerHTML = "";
        return;
    }

    const platform = detectPlatform(url);

    if (platform) {

        platformStatus.innerHTML = `
            ${platform.icon} Detected:
            <strong>${platform.name}</strong>
        `;

    } else {

        platformStatus.innerHTML = `
            ❌ Unsupported URL
        `;

    }

});
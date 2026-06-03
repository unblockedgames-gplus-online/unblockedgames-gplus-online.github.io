const fetchBtn =
    document.getElementById(
        "fetchBtn"
    );

const videoUrl =
    document.getElementById(
        "videoUrl"
    );

const previewCard =
    document.getElementById(
        "previewCard"
    );

const thumbnail =
    document.getElementById(
        "thumbnail"
    );

const videoTitle =
    document.getElementById(
        "videoTitle"
    );

const platformName =
    document.getElementById(
        "platformName"
    );

const downloadBtn =
    document.querySelector(
        ".download-main-btn"
    );

const API_BASE_URL =
    "/api";

/* FETCH VIDEO */

async function
fetchVideoData() {

    const url =
        videoUrl.value.trim();

    if (!url) {

        alert(
            "Please paste a video URL."
        );

        return;
    }

    fetchBtn.innerText =
        "Fetching...";

    fetchBtn.disabled =
        true;

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/metadata`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            url
                        })
                }
            );

        const data =
            await response.json();

        if (
            !response.ok
        ) {

            throw new Error(
                data.message ||
                "Failed to fetch video."
            );

        }

        previewCard
            .classList
            .remove(
                "hidden"
            );

       thumbnail.src =
    data.thumbnail ||
    "https://placehold.co/600x400?text=No+Thumbnail";

thumbnail.onerror =
    () => {

        thumbnail.src =
            "https://placehold.co/600x400?text=No+Thumbnail";

    };

        videoTitle.innerText =
            data.title;

        platformName.innerText =
`${data.platform} • ${data.duration}`;

        renderQualities(
            data.formats
        );

    } catch (error) {

        alert(
            error.message
        );

    } finally {

        fetchBtn.innerText =
            "Download Now";

        fetchBtn.disabled =
            false;

    }

}

/* RENDER QUALITIES */

function
renderQualities(
    formats
) {

    const qualityContainer =
        document.querySelector(
            ".quality-options"
        );

    qualityContainer.innerHTML =
        "";

    formats.forEach(
        format => {

            const btn =
                document.createElement(
                    "button"
                );

            btn.type =
                "button";

            btn.classList.add(
                "quality-btn"
            );

            btn.innerText =
                format.label;

            btn.dataset
                .formatid =
                format.formatId;

            btn.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(
                            ".quality-btn"
                        )
                        .forEach(
                            b =>
                                b.classList
                                .remove(
                                    "active"
                                )
                        );

                    btn.classList
                        .add(
                            "active"
                        );

                }
            );

            qualityContainer
                .appendChild(
                    btn
                );

        }
    );

}

/* DOWNLOAD */

downloadBtn
.addEventListener(
"click",
(e) => {

e.preventDefault();

const activeBtn =
document.querySelector(
".quality-btn.active"
);

if (!activeBtn) {

alert(
"Please select a quality."
);

return;
}

const title =
videoTitle.innerText;

const downloadUrl =
`${API_BASE_URL}/download?url=${encodeURIComponent(
videoUrl.value.trim()
)}&formatId=${encodeURIComponent(
activeBtn.dataset.formatid
)}&title=${encodeURIComponent(
title
)}`;

const link =
document.createElement(
"a"
);

link.href =
downloadUrl;

link.setAttribute(
"download",
""
);

document.body
.appendChild(
link
);

link.click();

document.body
.removeChild(
link);

}
);

/* FETCH BTN */

fetchBtn
.addEventListener(
"click",
fetchVideoData
);
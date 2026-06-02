import express from "express";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";

const router = express.Router();

/* DOWNLOAD FOLDER */

const DOWNLOAD_FOLDER =
    path.join(
        process.cwd(),
        "downloads"
    );

if (!fs.existsSync(DOWNLOAD_FOLDER)) {

    fs.mkdirSync(
        DOWNLOAD_FOLDER,
        {
            recursive: true
        }
    );

}

router.get(
    "/download",
    async (req, res) => {

        try {

            let {
                url,
                formatId,
                title
            } = req.query;

            if (!url) {

                return res
                    .status(400)
                    .json({
                        message:
                            "URL required"
                    });

            }

            /* SAFE FILE NAME */

            const safeTitle =
                (
                    title ||
                    "video"
                )
                    .replace(
                        /[^a-z0-9]/gi,
                        "_"
                    )
                    .substring(
                        0,
                        80
                    );

            /* -------------------- */
            /* MP3 DOWNLOAD */
            /* -------------------- */

            if (formatId === "mp3") {

    const filePath =
        path.join(
            DOWNLOAD_FOLDER,
            `${safeTitle}.%(ext)s`
        );

    const ytDlp =
        spawn(
            "yt-dlp",
            [
                url,

                "--extract-audio",

                "--audio-format",
                "mp3",

                "--audio-quality",
                "0",

                "--ffmpeg-location",
                "ffmpeg",

                "-o",
                filePath
            ]
        );

    ytDlp.stderr.on(
        "data",
        data => {

            console.log(
                data.toString()
            );

        }
    );

    ytDlp.on(
        "close",
        code => {

            const finalPath =
                path.join(
                    DOWNLOAD_FOLDER,
                    `${safeTitle}.mp3`
                );

            if (
                code !== 0 ||
                !fs.existsSync(
                    finalPath
                )
            ) {

                return res
                    .status(500)
                    .json({
                        message:
                            "MP3 download failed"
                    });

            }

            return res.download(
                finalPath
            );

        }
    );

    return;
}
            /* -------------------- */
            /* VIDEO DOWNLOAD */
            /* -------------------- */

            const filePath =
                path.join(
                    DOWNLOAD_FOLDER,
                    `${safeTitle}.mp4`
                );

            let selectedFormat =
                formatId;

            /* YOUTUBE FIX */

            const isYoutube =
                url.includes(
                    "youtube"
                ) ||
                url.includes(
                    "youtu.be"
                );

            if (
                isYoutube &&
                selectedFormat !==
                "bestvideo+bestaudio" &&
                selectedFormat !==
                "mp3"
            ) {

                selectedFormat =
                    `${selectedFormat}+bestaudio`;

            }

            /* MAX QUALITY */

            if (
                selectedFormat ===
                "bestvideo+bestaudio"
            ) {

                selectedFormat =
                    "bestvideo+bestaudio";
            }

            const ytDlp =
                spawn(
                    "yt-dlp",
                    [
                        url,

                        "-f",
                        selectedFormat,

                        "--ffmpeg-location",
                        "ffmpeg",

                        "--recode-video",
                        "mp4",

                        "-o",
                        filePath
                    ]
                );

            ytDlp.stderr.on(
                "data",
                data => {

                    console.log(
                        data.toString()
                    );

                }
            );

            ytDlp.on(
                "close",
                code => {

                    if (
                        code !== 0
                    ) {

                        return res
                            .status(
                                500
                            )
                            .json({
                                message:
                                    "Video download failed"
                            });

                    }

                    return res.download(
                        filePath
                    );

                }
            );

        } catch (error) {

            console.log(
                error
            );

            return res
                .status(500)
                .json({
                    message:
                        "Download failed"
                });

        }

    }
);

export default router;
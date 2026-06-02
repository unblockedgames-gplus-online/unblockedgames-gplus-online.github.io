import express from "express";
import pkg from "yt-dlp-wrap";

const { default: YTDlpWrap } =
    pkg;

const router =
    express.Router();

/* YT-DLP */

const ytDlp =
   new YTDlpWrap();

router.post(
    "/metadata",
    async (req, res) => {

        try {

            const { url } =
                req.body;

            if (!url) {

                return res
                    .status(400)
                    .json({
                        success:
                            false,
                        message:
                            "Video URL required"
                    });

            }

            /* FETCH VIDEO INFO */

            const metadata =
                await ytDlp.getVideoInfo(
                    url
                );

            /* THUMBNAIL FIX */

            const thumbnail =

    metadata.thumbnail ||

    metadata.thumbnails?.find(
        t => t.url
    )?.url ||

    metadata.thumbnails?.[
        metadata.thumbnails?.length - 1
    ]?.url ||

    metadata.formats?.find(
        f => f.thumbnail
    )?.thumbnail ||

    "";

            /* VIDEO FORMATS */

            let formats =
                metadata.formats

                    .filter(
                        f =>
                            f.vcodec !==
                                "none" &&
                            f.height
                    )

                    .map(f => ({
                        label:
                            `${f.height}p`,
                        quality:
                            f.height,
                        formatId:
                            f.format_id
                    }))

                    /* REMOVE DUPLICATES */

                    .filter(
                        (
                            value,
                            index,
                            self
                        ) =>
                            index ===
                            self.findIndex(
                                t =>
                                    t.quality ===
                                    value.quality
                            )
                    )

                    .sort(
                        (a, b) =>
                            a.quality -
                            b.quality
                    );

            /* MAX QUALITY */

            formats.push({
                label:
                    "Max Quality",
                formatId:
                    "bestvideo+bestaudio"
            });

            /* MP3 */

            formats.push({
                label:
                    "MP3 Audio",
                formatId:
                    "mp3"
            });

            /* DURATION FIX */

            const duration =

                metadata.duration

                    ? new Date(
                          metadata.duration *
                              1000
                      )
                          .toISOString()
                          .substring(
                              14,
                              19
                          )

                    : "00:00";

            return res.json({

                success: true,

                title:
                    metadata.title ||
                    "Untitled Video",

                thumbnail,

                platform:
                    metadata.extractor ||
                    "Unknown",

                duration,

                formats
            });

        } catch (error) {

            console.log(
                error
            );

            return res
                .status(500)
                .json({
                    success:
                        false,
                    message:
                        "Failed to fetch video."
                });

        }

    }
);

export default router;
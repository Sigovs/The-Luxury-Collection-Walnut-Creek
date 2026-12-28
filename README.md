# The Luxury Collection Walnut Creek: home page hero update

Preview of the full home page: [desktop](https://sigovs.github.io/The-Luxury-Collection-Walnut-Creek/preview/) and [mobile](https://sigovs.github.io/The-Luxury-Collection-Walnut-Creek/preview/mobile.html).

Update the site from `videos/`, `slides-desktop/`, `slides-mobile/` and `code/`. The `preview/` folder is only for the preview: do not upload it.

## Videos (`videos/`)
| File | Where |
| --- | --- |
| `banner-lamborghini-urus-se-performante.mp4` | Desktop slider, slide 1. Replaces `banner-lamborghini-video.mp4` |
| `banner-lamborghini-urus-se-performante-mobile.mp4` | Mobile slider, new slide 1 |

## Desktop slides, 1920x1080 (`slides-desktop/`)
| File | Replaces |
| --- | --- |
| `Temerario_Spyder_slide_1920x1080.jpg` | `Temerario_Spyder_1670x942.jpg` |
| `Urus_SE_Performante_slide_1920x1080.jpg` | `Urus_SE_Performante_1670x942.jpg` |
| `Bentley_Torcal_slide_1920x1080.jpg` | `Imagery_Torcal_28MY_28MY-Torcal-in-Astral-front-3-4-dynamic-1.jpg` |

## Mobile slides (`slides-mobile/`)
| File | Replaces |
| --- | --- |
| `Bentley_Torcal_mobile_1290x2007.jpg` | `Imagery_Torcal_28MY_28MY-Torcal-in-Astral-front-3-4-dynamic-1.jpg` |

The other slides keep their current images.

## Code (`code/`)
| File | What to do |
| --- | --- |
| `hero.css` | Add to the home page styles, desktop and mobile |
| `hero-slider.js` | Replace the home slider script, desktop and mobile. The first lines say which part |
| `video-slide-desktop.html` | Replace the video slide. The heading and button are commented out |
| `video-slide-mobile.html` | Add as the first slide of the mobile slider |
| `mclaren-slide-desktop.html`, `mclaren-slide-mobile.html` | Replace the McLaren slide. It now links to McLaren inventory |

Upload the media to `/wp-content/uploads/` under the same file names. If WordPress puts it in another folder, update the paths in the HTML.

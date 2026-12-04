# Portfolio migration audit

Audit of the original single-page site before the Vite rebuild. The previous implementation is available in Git history.

## Existing site and content

- **Header:** “नमस्ते I'm”, Bablu Reddy, “BIM Engineer/Developer”, CV download, contact link, portrait (`me.png`) and social links.
- **About:** Experience 5+ years, clients 2+ worldwide, projects 2+; describes a BIM engineer, game/web developer, 3D visualizer and UI/UX designer who enjoys learning, teamwork, creation and visualization. Portrait: `cme.png`. These counts are historical, so avoid presenting them as current verified figures.
- **Experience:** Unity (C#, shaders, AR), Unreal (blueprints, shaders, VR), AutoCAD (Lisp), Revit (Dynamo), JavaScript/HTML/CSS, React, Maya (modelling, texturing, lighting, baking, rendering), 3ds Max (lighting, V-Ray), Illustrator and InDesign.
- **Services:** AR/VR applications, markerless AR/360° renders; logos, marketing flyers and UI layouts; low-poly 3D assets, texturing and baking.
- **Portfolio:** six work samples, each linked to a video:
  - Unreal Shooter — `unreal.png` — https://www.youtube.com/watch?v=8_7dC57lVCA
  - Level Design — `unrealld.png` — https://www.youtube.com/watch?v=gB7iR97bVvU
  - VR Archer Game — `unity.png` — https://www.youtube.com/shorts/CSMQM8ifIH4
  - Arch Viz — `max.png` — https://www.youtube.com/watch?v=_Vgf3ENRk7M
  - 3D Art — `maya.png` — https://www.youtube.com/watch?v=Oiac47i3J9o&t=4s
  - Augmented Reality — `ar.png` — https://www.youtube.com/shorts/aGxmbuZdpS8
- **Work history:** IBV, BIM Engineer, from June 2019, heating-load calculations for commercial and residential projects (https://www.ibv-hd.de/, `ibv.png`); Infinito VFX, game/AR/VR developer, June–December 2018 (https://www.infinitovfx.com/, `ivfx.jpg`); Digital Lync, 3D visualizer/developer, December 2015–June 2018, including training (https://www.digital-lync.com/, `dl1.jpg`). Employment dates are historical and should not be inferred to mean current employment.
- **Contact:** kanala.babureddy@gmail.com; displayed WhatsApp number +49 1512 944 9634. The old WhatsApp URL has a different number and malformed query; do not silently select one. The contact form is displayed but its submission handler is commented out and therefore does not work. The old code includes client-side EmailJS identifiers; no working form should be claimed without configuring and testing delivery.
- **Footer:** section links, social links and copyright.

## Links and assets

- GitHub: https://github.com/itsmeBablu
- LinkedIn: https://www.linkedin.com/in/babu-reddy-6294b4131/
- Instagram: https://www.instagram.com/itsme_bablu/
- Facebook: https://www.facebook.com/kanala.bablureddy
- Dribbble: https://dribbble.com/Bablu_202 (header added `?onboarding=true`)
- CV: `src/assets/BabuReddy.pdf` (retain as supplied; its currency has not been verified).
- Other existing asset files: `1.png`, `3dvis.png`, `Group 1 (10).png`, `Image.png`, `MjpFIVz3_male_10_cartoon6.png`, `bg-texture.png`, `bg-texture0.png`, `bg-texture12.png`, `bg-texture45.png`, `bg-texture_.png`, `bg-texture_5.png`, `dl.png`, `jpg2png (1).zip`, `max1.png`, `maya2.png`, `mayaart.png`, `profile1.jpg` through `profile6.jpg`, and `revit.png`. These were not referenced by the visible components at audit time. No local videos were found; the work videos are external YouTube links above.

## Stack and deployment

The old project uses React 18 and Create React App (`react-scripts` 5), CSS, React Icons, Swiper and EmailJS; Poppins is fetched from Google Fonts. npm lockfile is present. No Vercel config, custom domain, analytics configuration or environment variable usage was found in the repository. External deployment settings cannot be inferred from the checkout.

## Migration treatment

Preserve the name, real contact and social links, CV, original work links/assets and substantiated employment history. Rewrite introductory and service copy for the new BIM/software positioning, avoiding unsupported claims or invented project results. The brief supplies additional project details for SmartBau and dWalkScan; screenshots need to be supplied separately. Do not retain the nonfunctional contact form as if it sends mail. Confirm the conflicting phone numbers before restoring WhatsApp.

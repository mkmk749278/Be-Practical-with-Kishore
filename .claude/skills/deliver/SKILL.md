---
name: deliver
description: Hand a finished cut to the phone-only owner - Drive links, contact sheet, SRT, thumbnails, click-to-copy title and description with chapters, metadata.json, the release schedule and a plain-words report. Use when a review cut or the final master is ready.
---

# Deliver to the owner

Rules: `CLAUDE.md` and PLAYBOOK §14 (render and deliver), §15 (package and release).

1. **Video to Drive:** `scripts/upload_gdrive.sh --sub <folder> <file>…`, where `<folder>` is `English/<slug>` or
   `Playlists/Built-on-Bharat/<slug>` (both inside `Creator/`). The master and a 720p copy. Needs `GDRIVE_RCLONE_TOKEN`;
   if it is missing, say so plainly and stop.
2. **Files with `SendUserFile`:** contact sheet(s), `review.md` or `review_ack_rN.md`, the SRT.
3. **The YouTube package (final films):** in `projects/<slug>/youtube/`:
   - thumbnails: a main and two challengers, 1280×720 JPG (PLAYBOOK §15.2);
   - `metadata.json`: title + 2 alternatives, description, chapters, playlist, schedule slot, spelling tags, the pinned
     source comment;
   - the title (under 45 characters, no suffix) and the description (2–4 lines, chapters from `00:00`, no links) also
     pasted in the chat as click-to-copy code blocks. Chapter times come from the exact file uploaded.
4. **Release plan in the reply:** the slot of PLAYBOOK §15.4 (11:00 AM IST by default). Claude uploads it Private and scheduled,
   AI-use answer **No**, in the film's playlist. **First request to the owner, straight after the upload: Monetisation On**
   (Studio app → the video → Edit → Monetisation → On → Save; mid-rolls too from 8:00); get his "on" before the slot. Then
   Test & Compare, the end screen, the pinned comment within 60 s, no self-views, read Studio at 24 h.
5. **Report in plain words:** what changed since the last cut, what is illustrative, any rights or Content ID risk, and
   what you need from the owner.
6. **Close-out:** commit (no large media), push, PR to `main`, merge, name the branch to delete, archive the session.
   Once the owner approves a cut, stop editing it.

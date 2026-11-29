# cv/exports/ — manual-upload deliverables

Tracked on purpose, and outside `public/` on purpose: nothing here may be
web-served, resolvable as a "current CV" URL, or found by a crawler or
recruiter LLM as a second, competing resume. Never link to this directory from
`README.md`, `data/profile/90-meta.yaml`, `llms.txt` or a CV, and never copy
its files to the site.

All three files are the ATS resume, built by `pwsh cv/build.ps1` from
`cv/chan-meng-cv-ats.typ`. The `.docx` and `.txt` are generated: never
hand-edit them; fix the `.typ`, rebuild, commit all three together.

**Which file to send** is decided in [`../catalog.yaml`](../catalog.yaml) and
nowhere else: this directory holds its `ats` entry (the fallback upload and the
only CV with `.docx` and `.txt`). Why the `.docx` exists: Lever refused the PDF
on 2026-08-03 ("Couldn't auto-read resume") although it is single-column,
tagged and image-free; the container failed, not the layout.

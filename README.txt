LW12 - CV Website (Huseyn Nazar)

Open index.html and go to Skill Progress.
Change a skill status using its dropdown. The card moves automatically.
Only completed skills count toward XP. Initial state: 180 XP, Level 3, Specialist, 3/8 completed, 37.5%, level progress 20%.
All 8 skills total 380 XP. Level 4 displays 100% progress.
Local Storage saves the skill statuses and restores them after reload.
To restore defaults, remove the huseynSkillProgress key from browser Local Storage.

Files changed:
- index.html: empty board columns and dynamic display IDs.
- assets/css/custom.css: dropdown styling and initial progress width.
- assets/js/custom.js: skills array, renderSkills, changeStatus, getLevel, updateProgress, saveSkills, loadSkills.

Previous labs, including the LW11 contact form and LW10 animations, are preserved. Original MATLAB images in the supplied archive are recreations.
Upload the contents of this folder to your GitHub Pages repository manually.

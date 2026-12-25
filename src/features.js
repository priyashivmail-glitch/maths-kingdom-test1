/* ---------- one switch: tutor, teacher and safety-desk screens ---------- */
// false = self-paced app for children and parents. true = also show the staff screens. Then rebuild: python src/build.py
const STAFF_SCREENS=false;
const STAFF_VIEWS=['classes','tutors','tutor','book','sessions','call','tday','tbrief','tnotes','tavail','tprofile','tclass','thw','tgroups','tboard','treport','ops','opsai','opscontent','about'];
const hiddenView=v=>!STAFF_SCREENS&&STAFF_VIEWS.includes(v);
const hiddenRole=r=>!STAFF_SCREENS&&['tutor','teacher','ops'].includes(r);

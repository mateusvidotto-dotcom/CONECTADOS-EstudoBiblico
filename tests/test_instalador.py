from __future__ import annotations

import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import instalar_omega as installer  # noqa: E402


APP_FIXTURE = r'''const emptyState={notes:[],favorites:[],highlights:[],completedDays:[],completedLessons:[],readingHistory:[],searchHistory:[],selectedTranslation:'',compareTranslation:'',theme:'light',largeText:false};
const STORAGE_KEY='bsmo:v1';
let state={...emptyState};
let compareVersion='v2',bibleVersion='v1';
let compareTranslationSelect={value:'v2'};
let chapterCache=new Map();
let currentChapterData = null, currentChapterNumber = 1, readerRequest = 0, readerFont = 20;
const BIBLE_API='https://api.midvash.com/v1';
const window={setTimeout,clearTimeout};
function toast(){} function applyAppearance(){} function renderNotes(){} function renderSaved(){} function renderPlan(){} function renderHomeProgress(){} function updateGlobalCounters(){} function updateAccountUI(){}
const courses=[{color:'gold',level:'Nível 1',duration:'5 aulas',name:'Iniciante',desc:'Teste',lessons:['Tópico A','Tópico B']}];
function renderCourses() { document.getElementById('courseLevels').innerHTML=courses.map(c=>c.name).join(''); }
renderCourses();
async function apiJson(url){
 const response=await fetch(url,{headers:{Accept:'application/json'}});
 if(!response.ok)throw new Error('A fonte bíblica respondeu com status '+response.status);
 return response.json();
}
async function fetchChapter(version,book,chapter){
 const key=version+':'+book.slug+':'+chapter;
 if(chapterCache.has(key))return chapterCache.get(key);
 const payload=await apiJson(BIBLE_API+'/'+encodeURIComponent(version)+'/'+encodeURIComponent(book.slug)+'/'+chapter);
 chapterCache.set(key,payload);return payload;
}
function verseTextAndNumber(verse,index){
 return typeof verse==='string'?{number:index+1,text:verse}:{number:Number(verse.verse||verse.number||index+1),text:verse.text||''};
}
function esc(value=''){return String(value)}
function persist(){}
function renderComparison(primary,secondary,book,chapter){
 const panel=document.getElementById('translationComparison');
 if(!compareVersion||!secondary){panel.hidden=true;panel.innerHTML='';return;}
 const pVerses=primary.data?.verses||[],sVerses=secondary.data?.verses||[];
 const rows=Array.from({length:Math.max(pVerses.length,sVerses.length)},(_,i)=>{
  const a=verseTextAndNumber(pVerses[i]??'',i),b=verseTextAndNumber(sVerses[i]??'',i);
  return '<article class="compare-row">'+a.number+'</article>';
 }).join('');
 panel.hidden=false;panel.innerHTML=rows;
}
async function renderReader(){
 const request=++readerRequest,book=currentBook(),chapter=Number(chapterSelect.value||1);
 const [primary,secondary]=await Promise.all([fetchChapter(bibleVersion,book,chapter),compareVersion&&compareVersion!==bibleVersion?fetchChapter(compareVersion,book,chapter).catch(error=>({error})):Promise.resolve(null)]);
}
function currentBook(){return {slug:'psalms'}}
const chapterSelect={value:'23'};
async function pullCloudData(){
 if(!cloudClient||!cloudUser)return;
 const {data,error}=await cloudClient.from('user_study_data').select('data').eq('user_id',cloudUser.id).maybeSingle();
 if(error){toast('Não foi possível carregar seus dados na nuvem.','error');return;}
 if(data?.data&&typeof data.data==='object'){
  state={...emptyState,...data.data};try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}
  applyAppearance();renderNotes();renderSaved();renderPlan();renderHomeProgress();renderReader();updateGlobalCounters();
 }
 updateAccountUI();
}
async function pushCloudData(){}
let cloudClient=null,cloudUser=null;
'''


class InstallerTests(unittest.TestCase):
    def test_app_patch_is_idempotent_and_contains_safety_fixes(self):
        once = installer.patch_app(APP_FIXTURE)
        twice = installer.patch_app(once)
        self.assertEqual(once, twice)
        self.assertIn(installer.MARKER, once)
        self.assertIn("15 segundos", once)
        self.assertIn("chapterAbortController?.abort()", once)
        self.assertIn("primaryByNumber=new Map", once)
        self.assertIn("mergeStudyStates(state,data?.data||{})", once)
        self.assertIn("openOmegaSchoolFromCourses", once)
        self.assertIn("CATÁLOGO INTRODUTÓRIO", once)
        self.assertNotIn("pVerses[i]", once)

    def test_patched_javascript_has_valid_module_syntax(self):
        import subprocess
        patched = installer.patch_app(APP_FIXTURE)
        result = subprocess.run(
            ["node", "--input-type=module", "--check"],
            input=patched, text=True, capture_output=True, check=False
        )
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_index_patch_is_idempotent(self):
        html = '<link rel="stylesheet" href="styles.css" />\n<script type="module" src="app.js"></script>'
        once = installer.patch_index(html)
        self.assertEqual(once, installer.patch_index(once))
        self.assertIn('href="omega.css"', once)
        self.assertIn('src="omega.js"', once)

    def test_patch_fails_closed_when_original_anchor_is_missing(self):
        with self.assertRaises(RuntimeError):
            installer.patch_app("const x = 1;\n")

    def test_local_installer_creates_backup_and_installs_addons(self):
        import tempfile
        import subprocess
        with tempfile.TemporaryDirectory() as folder:
            target = Path(folder)
            (target / "app.js").write_text(APP_FIXTURE, encoding="utf-8")
            (target / "index.html").write_text('<link rel="stylesheet" href="styles.css" />\n<script type="module" src="app.js"></script>', encoding="utf-8")
            (target / "styles.css").write_text("/* existing */", encoding="utf-8")
            (target / "data.js").write_text("export const fixture = true;", encoding="utf-8")
            (target / "favicon.svg").write_text("<svg xmlns='http://www.w3.org/2000/svg'></svg>", encoding="utf-8")
            (target / "conectados-logo.webp").write_bytes(b"fixture-logo")
            result = subprocess.run([sys.executable, str(ROOT / "scripts" / "instalar_omega.py"), "--target", str(target)], text=True, capture_output=True)
            self.assertEqual(result.returncode, 0, result.stderr + result.stdout)
            self.assertTrue((target / "omega.js").is_file())
            self.assertTrue((target / "omega.css").is_file())
            self.assertTrue((target / "sw.js").is_file())
            self.assertIn(installer.MARKER, (target / "app.js").read_text(encoding="utf-8"))
            self.assertIn('src="omega.js"', (target / "index.html").read_text(encoding="utf-8"))
            backups = list((target / "backups").glob("CONECTADOS-pre-OMEGA-*"))
            self.assertEqual(len(backups), 1)
            self.assertTrue((backups[0] / "app.js").is_file())
            validated = subprocess.run([sys.executable, str(ROOT / "scripts" / "validar_omega.py"), "--target", str(target)], text=True, capture_output=True)
            self.assertEqual(validated.returncode, 0, validated.stderr + validated.stdout)
            # Second execution is idempotent and does not create a second backup.
            again = subprocess.run([sys.executable, str(ROOT / "scripts" / "instalar_omega.py"), "--target", str(target)], text=True, capture_output=True)
            self.assertEqual(again.returncode, 0, again.stderr + again.stdout)
            self.assertEqual(len(list((target / "backups").glob("CONECTADOS-pre-OMEGA-*"))), 1)

    def test_installer_refuses_unknown_existing_omega_file(self):
        import tempfile
        import subprocess
        with tempfile.TemporaryDirectory() as folder:
            target = Path(folder)
            (target / "app.js").write_text(APP_FIXTURE, encoding="utf-8")
            (target / "index.html").write_text('<link rel="stylesheet" href="styles.css" />\n<script type="module" src="app.js"></script>', encoding="utf-8")
            for name in ("styles.css", "data.js"):
                (target / name).write_text("/* fixture */", encoding="utf-8")
            (target / "omega.js").write_text("/* unrelated file */", encoding="utf-8")
            result = subprocess.run([sys.executable, str(ROOT / "scripts" / "instalar_omega.py"), "--target", str(target)], text=True, capture_output=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertEqual((target / "app.js").read_text(encoding="utf-8"), APP_FIXTURE)
            self.assertFalse((target / "backups").exists())

    def test_merge_function_preserves_local_and_remote_records(self):
        import json
        import subprocess
        patched = installer.patch_app(APP_FIXTURE)
        start = patched.index("function mergeByKey(")
        end = patched.index("async function pullCloudData(){", start)
        helpers = patched[start:end]
        payload = {
            "notes": [{"id":"n1","body":"local old","createdAt":"2026-12-01"},{"id":"n2","body":"local only"}],
            "favorites": [{"ref":"João 3:16"}],
            "highlights": [], "completedDays": [1,2], "completedLessons": ["0-1"],
            "readingHistory": [{"ref":"Salmo 23","openedAt":"2026-12-02"}], "searchHistory": ["local"]
        }
        remote = {
            "notes": [{"id":"n1","body":"remote newer","updatedAt":"2026-12-03"},{"id":"n3","body":"remote only"}],
            "favorites": [{"ref":"Romanos 8:1"}],
            "highlights": [{"ref":"Efésios 2:8"}], "completedDays": [2,3], "completedLessons": ["1-2"],
            "readingHistory": [{"ref":"Salmo 23","openedAt":"2026-12-01"}], "searchHistory": ["remote"]
        }
        harness = "const emptyState={notes:[],favorites:[],highlights:[],completedDays:[],completedLessons:[],readingHistory:[],searchHistory:[]};\n" + helpers + "\nconst result=mergeStudyStates(" + json.dumps(payload,ensure_ascii=False) + "," + json.dumps(remote,ensure_ascii=False) + ");\nconsole.log(JSON.stringify(result));"
        result = subprocess.run(["node", "--input-type=module", "-e", harness], text=True, capture_output=True, check=False)
        self.assertEqual(result.returncode, 0, result.stderr)
        merged = json.loads(result.stdout)
        self.assertEqual({item['id'] for item in merged['notes']}, {'n1','n2','n3'})
        self.assertEqual(next(item for item in merged['notes'] if item['id']=='n1')['body'], 'remote newer')
        self.assertEqual({item['ref'] for item in merged['favorites']}, {'João 3:16','Romanos 8:1'})
        self.assertEqual({item['ref'] for item in merged['highlights']}, {'Efésios 2:8'})
        self.assertEqual(merged['completedDays'], [1,2,3])
        self.assertEqual(set(merged['completedLessons']), {'0-1','1-2'})
        self.assertEqual(merged['readingHistory'][0]['openedAt'], '2026-12-02')
        self.assertEqual(set(merged['searchHistory']), {'local','remote'})

    def test_lessons_disclose_editorial_metadata(self):
        module = (ROOT / "omega.js").read_text(encoding="utf-8")
        self.assertIn("author: 'Material didático original elaborado com assistência de IA", module)
        self.assertIn("reviewStatus: 'Piloto — revisão bíblica", module)
        self.assertIn("lesson.editorial.version", module)

    def test_archive_files_exist(self):
        for name in ("omega.js", "omega.css", "sw.js"):
            self.assertTrue((ROOT / name).is_file(), name)


if __name__ == "__main__":
    unittest.main(verbosity=2)

#!/usr/bin/env python3
"""Instalador local e idempotente da camada CONECTADOS OMEGA.

Não acessa a rede e não altera o GitHub remoto. Gera backup antes de gravar.
"""
from __future__ import annotations

import argparse
import datetime as dt
import re
import shutil
import sys
from pathlib import Path

MARKER = "/* CONECTADOS OMEGA PATCH: v1 */"


def replace_once(source: str, old: str, new: str, label: str) -> str:
    count = source.count(old)
    if count != 1:
        raise RuntimeError(f"Não foi possível aplicar '{label}': esperado 1 ponto de alteração, encontrado {count}.")
    return source.replace(old, new, 1)


def patch_api_json(source: str) -> str:
    pattern = re.compile(r"async function apiJson\(url\)\s*\{.*?\n\}", re.S)
    replacement = '''async function apiJson(url, options = {}) {
 const controller = new AbortController();
 const timeoutId = window.setTimeout(() => controller.abort(), 15000);
 const relayAbort = () => controller.abort();
 if (options.signal?.aborted) relayAbort();
 else options.signal?.addEventListener('abort', relayAbort, {once:true});
 try {
  const response = await fetch(url, {headers:{Accept:'application/json'}, signal:controller.signal});
  if (!response.ok) throw new Error('A fonte bíblica respondeu com status '+response.status);
  return await response.json();
 } catch (error) {
  if (options.signal?.aborted) throw new DOMException('Requisição cancelada.','AbortError');
  if (controller.signal.aborted) throw new Error('A consulta à fonte bíblica excedeu 15 segundos. Verifique a conexão e tente novamente.');
  throw error;
 } finally {
  window.clearTimeout(timeoutId);
  options.signal?.removeEventListener('abort', relayAbort);
 }
}'''
    updated, count = pattern.subn(replacement, source, count=1)
    if count != 1:
        raise RuntimeError("Não foi possível localizar a função apiJson original.")
    return updated


def patch_fetch_chapter(source: str) -> str:
    old = """async function fetchChapter(version,book,chapter){
 const key=version+':'+book.slug+':'+chapter;
 if(chapterCache.has(key))return chapterCache.get(key);
 const payload=await apiJson(BIBLE_API+'/'+encodeURIComponent(version)+'/'+encodeURIComponent(book.slug)+'/'+chapter);
 chapterCache.set(key,payload);return payload;
}"""
    new = """async function fetchChapter(version,book,chapter,signal){
 const key=version+':'+book.slug+':'+chapter;
 if(chapterCache.has(key))return chapterCache.get(key);
 const payload=await apiJson(BIBLE_API+'/'+encodeURIComponent(version)+'/'+encodeURIComponent(book.slug)+'/'+chapter,{signal});
 chapterCache.set(key,payload);return payload;
}"""
    return replace_once(source, old, new, "cancelamento das consultas de capítulo")


def patch_comparison(source: str) -> str:
    start = source.find("function renderComparison(primary,secondary,book,chapter){")
    end = source.find("async function renderReader(){", start)
    if start < 0 or end < 0 or end <= start:
        raise RuntimeError("Não foi possível localizar o bloco original de comparação de traduções.")
    replacement = r'''function renderComparison(primary,secondary,book,chapter){
 const panel=document.getElementById('translationComparison');
 if(!compareVersion||!secondary){panel.hidden=true;panel.innerHTML='';return;}
 const pVerses=(primary.data?.verses||[]).map((verse,index)=>verseTextAndNumber(verse,index));
 const sVerses=(secondary.data?.verses||[]).map((verse,index)=>verseTextAndNumber(verse,index));
 const primaryByNumber=new Map(pVerses.map(item=>[Number(item.number),item]));
 const secondaryByNumber=new Map(sVerses.map(item=>[Number(item.number),item]));
 const numbers=[...new Set([...primaryByNumber.keys(),...secondaryByNumber.keys()])].filter(Number.isFinite).sort((a,b)=>a-b);
 if(!numbers.length){panel.hidden=false;panel.innerHTML='<p class="compare-unavailable">Não foi possível alinhar os versículos retornados pelas duas versões.</p>';return;}
 const rows=numbers.map(number=>{
  const a=primaryByNumber.get(number),b=secondaryByNumber.get(number);
  return '<article class="compare-row"><div class="compare-verse-number">'+number+'</div><div class="compare-text"><span>'+esc(primary.data?.version||bibleVersion)+'</span><p>'+esc(a?.text||'Este número de versículo não foi retornado nesta tradução.')+'</p></div><div class="compare-text"><span>'+esc(secondary.data?.version||compareVersion)+'</span><p>'+esc(b?.text||'Este número de versículo não foi retornado nesta tradução.')+'</p></div></article>';
 }).join('');
 panel.hidden=false;
 panel.innerHTML='<div class="compare-heading"><div><span class="eyebrow">COMPARAÇÃO DE TRADUÇÕES</span><h3>'+esc(book.name)+' '+chapter+'</h3></div><button class="text-button" id="closeComparison">Fechar comparação ×</button></div>'+rows+'<p class="compare-credit">'+esc(primary.meta?.copyright||'')+' '+esc(secondary.meta?.copyright||'')+'</p><p class="compare-credit">Alinhamento feito pelo número de versículo informado pela API. A ausência em uma versão não desloca os versículos seguintes.</p>';
 document.getElementById('closeComparison').addEventListener('click',()=>{compareTranslationSelect.value='';compareVersion='';state.compareTranslation='';persist();panel.hidden=true;});
}
'''
    return source[:start] + replacement + source[end:]


def patch_reader_controller(source: str) -> str:
    old_decl = "let currentChapterData = null, currentChapterNumber = 1, readerRequest = 0, readerFont = 20;"
    new_decl = old_decl + "\nlet chapterAbortController = null;"
    source = replace_once(source, old_decl, new_decl, "controlador de cancelamento do leitor")

    old_start = """async function renderReader(){
 const request=++readerRequest,book=currentBook(),chapter=Number(chapterSelect.value||1);"""
    new_start = """async function renderReader(){
 const request=++readerRequest;
 chapterAbortController?.abort();
 chapterAbortController = new AbortController();
 const requestSignal = chapterAbortController.signal;
 const book=currentBook(),chapter=Number(chapterSelect.value||1);"""
    source = replace_once(source, old_start, new_start, "cancelamento de consultas ultrapassadas")

    old_fetches = "const [primary,secondary]=await Promise.all([fetchChapter(bibleVersion,book,chapter),compareVersion&&compareVersion!==bibleVersion?fetchChapter(compareVersion,book,chapter).catch(error=>({error})):Promise.resolve(null)]);"
    new_fetches = "const [primary,secondary]=await Promise.all([fetchChapter(bibleVersion,book,chapter,requestSignal),compareVersion&&compareVersion!==bibleVersion?fetchChapter(compareVersion,book,chapter,requestSignal).catch(error=>({error})):Promise.resolve(null)]);"
    source = replace_once(source, old_fetches, new_fetches, "sinal de cancelamento no leitor e comparador")
    return source


def patch_legacy_courses(source: str) -> str:
    start = source.find("function renderCourses() {")
    end = source.find("\nrenderCourses();", start)
    if start < 0 or end < 0 or end <= start:
        raise RuntimeError("Não foi possível localizar a função original de cursos.")
    replacement = r'''function renderCourses() {
  const box = document.getElementById('courseLevels');
  box.innerHTML = `<section class="omega-course-legacy-banner"><div><span class="omega-kicker">CATÁLOGO INTRODUTÓRIO</span><h3>Trilhas de tópicos para consulta</h3><p>Esta área preserva a visão geral dos assuntos planejados. As marcações antigas continuam armazenadas, mas são identificadas como registros manuais, não como avaliação de aprendizagem. Para aulas desenvolvidas e progresso por avaliação, use a Escola CONECTADOS.</p></div><button type="button" class="button button-primary" id="openOmegaSchoolFromCourses">Abrir Escola CONECTADOS <span aria-hidden="true">→</span></button></section>` + courses.map((c,i) => {
    const archivedMarks = c.lessons.filter((_,j) => Array.isArray(state.completedLessons) && state.completedLessons.includes(`${i}-${j}`)).length;
    return `<article class="course-level panel"><div class="course-level-top"><span class="level-badge ${esc(c.color)}">${esc(c.level)}</span><span class="course-duration">${esc(c.duration)} · tópicos</span></div><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><p class="omega-course-archived-progress">${archivedMarks} marcação(ões) manual(is) antiga(s) preservada(s); não equivale(m) a avaliação.</p><div class="omega-course-topics"><ul>${c.lessons.map(lesson => `<li>${esc(lesson)}</li>`).join('')}</ul></div></article>`;
  }).join('');
  document.getElementById('openOmegaSchoolFromCourses')?.addEventListener('click', () => {
    const schoolNav = document.getElementById('omegaAcademyNav');
    if (schoolNav) schoolNav.click();
    else toast('A Escola CONECTADOS ainda está sendo carregada. Tente novamente.', 'info');
  });
}'''
    return source[:start] + replacement + source[end:]


def patch_cloud_merge(source: str) -> str:
    anchor = "async function pullCloudData(){"
    helper = r'''function mergeByKey(remoteItems,localItems,keyOf,timeOf=()=>0){
 const merged=new Map();
 for(const item of [...(Array.isArray(remoteItems)?remoteItems:[]),...(Array.isArray(localItems)?localItems:[])]){
  if(!item||typeof item!=='object')continue;
  const key=keyOf(item);if(!key)continue;
  const previous=merged.get(key);
  const nextTime=Date.parse(timeOf(item)||'')||0;
  const previousTime=previous?(Date.parse(timeOf(previous)||'')||0):-1;
  if(!previous||nextTime>=previousTime)merged.set(key,item);
 }
 return [...merged.values()].sort((a,b)=>(Date.parse(timeOf(b)||'')||0)-(Date.parse(timeOf(a)||'')||0));
}
function mergeStudyStates(localState,remoteState){
 const local=localState&&typeof localState==='object'?localState:{};
 const remote=remoteState&&typeof remoteState==='object'?remoteState:{};
 const merged={...emptyState,...remote,...local};
 merged.notes=mergeByKey(remote.notes,local.notes,item=>item.id||[item.title,item.reference,item.createdAt].join('|'),item=>item.updatedAt||item.createdAt);
 merged.favorites=mergeByKey(remote.favorites,local.favorites,item=>item.ref,item=>item.updatedAt||item.savedAt);
 merged.highlights=mergeByKey(remote.highlights,local.highlights,item=>item.ref,item=>item.updatedAt||item.savedAt);
 merged.completedDays=[...new Set([...(Array.isArray(remote.completedDays)?remote.completedDays:[]),...(Array.isArray(local.completedDays)?local.completedDays:[])].filter(Number.isInteger))].sort((a,b)=>a-b);
 merged.completedLessons=[...new Set([...(Array.isArray(remote.completedLessons)?remote.completedLessons:[]),...(Array.isArray(local.completedLessons)?local.completedLessons:[])].filter(item=>typeof item==='string'))];
 merged.readingHistory=mergeByKey(remote.readingHistory,local.readingHistory,item=>item.ref,item=>item.openedAt).slice(0,100);
 merged.searchHistory=[...new Set([...(Array.isArray(local.searchHistory)?local.searchHistory:[]),...(Array.isArray(remote.searchHistory)?remote.searchHistory:[])].filter(item=>typeof item==='string'&&item.trim()))].slice(0,20);
 return merged;
}
'''
    source = replace_once(source, anchor, helper + anchor, "mesclagem não destrutiva dos dados locais e em nuvem")

    old = r'''async function pullCloudData(){
 if(!cloudClient||!cloudUser)return;
 const {data,error}=await cloudClient.from('user_study_data').select('data').eq('user_id',cloudUser.id).maybeSingle();
 if(error){toast('Não foi possível carregar seus dados na nuvem.','error');return;}
 if(data?.data&&typeof data.data==='object'){
  state={...emptyState,...data.data};try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}
  applyAppearance();renderNotes();renderSaved();renderPlan();renderHomeProgress();renderReader();updateGlobalCounters();
 }
 updateAccountUI();
}'''
    new = r'''async function pullCloudData(){
 if(!cloudClient||!cloudUser)return;
 const {data,error}=await cloudClient.from('user_study_data').select('data').eq('user_id',cloudUser.id).maybeSingle();
 if(error){toast('Não foi possível carregar seus dados na nuvem. Os dados locais foram mantidos.','error');updateAccountUI();return;}
 state=mergeStudyStates(state,data?.data||{});
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
 catch{toast('A mesclagem foi feita em memória, mas o navegador não permitiu gravar uma cópia local.','error');}
 await pushCloudData();
 applyAppearance();renderNotes();renderSaved();renderPlan();renderHomeProgress();renderCourses();renderReader();updateGlobalCounters();
 updateAccountUI();
}'''
    source = replace_once(source, old, new, "migração e preservação de dados no primeiro login")
    return source


def patch_app(source: str) -> str:
    if MARKER in source:
        return source
    source = patch_api_json(source)
    source = patch_fetch_chapter(source)
    source = patch_reader_controller(source)
    source = patch_comparison(source)
    source = patch_legacy_courses(source)
    source = patch_cloud_merge(source)
    return source.rstrip() + "\n\n" + MARKER + "\n"


def patch_index(source: str) -> str:
    css_tag = '<link rel="stylesheet" href="styles.css" />'
    css_new = css_tag + '\n  <link rel="stylesheet" href="omega.css" />'
    js_tag = '<script type="module" src="app.js"></script>'
    js_new = js_tag + '\n  <script type="module" src="omega.js"></script>'
    if '<link rel="stylesheet" href="omega.css" />' not in source:
        source = replace_once(source, css_tag, css_new, "registro do CSS da Escola CONECTADOS")
    if '<script type="module" src="omega.js"></script>' not in source:
        source = replace_once(source, js_tag, js_new, "registro do módulo Escola CONECTADOS")
    return source


def main() -> int:
    parser = argparse.ArgumentParser(description="Instala localmente a camada educacional CONECTADOS OMEGA.")
    parser.add_argument("--target", type=Path, default=Path.cwd(), help="Pasta raiz da cópia local do repositório CONECTADOS.")
    args = parser.parse_args()
    root = args.target.resolve()
    app_path, index_path = root / "app.js", root / "index.html"
    for required in (app_path,index_path,root / "styles.css",root / "data.js"):
        if not required.is_file():
            print(f"ERRO: arquivo obrigatório não encontrado: {required}", file=sys.stderr)
            return 2
    app_before=app_path.read_text(encoding="utf-8")
    index_before=index_path.read_text(encoding="utf-8")
    app_after=patch_app(app_before)
    index_after=patch_index(index_before)
    # Valida pontos de referência e evita sobrescrever arquivos alheios ao pacote.
    package=Path(__file__).resolve().parents[1]
    ownership_markers={
        "omega.js":"CONECTADOS OMEGA",
        "omega.css":"CONECTADOS OMEGA",
        "sw.js":"conectados-shell-omega-",
    }
    existing_owned={}
    for rel,marker in ownership_markers.items():
        package_file=package / rel
        if not package_file.is_file():
            raise RuntimeError(f"Arquivo do pacote ausente: {rel}")
        target_file=root / rel
        if target_file.exists():
            if not target_file.is_file() or marker not in target_file.read_text(encoding="utf-8",errors="replace"):
                raise RuntimeError(f"Conflito: {rel} já existe e não parece pertencer ao pacote CONECTADOS OMEGA. Renomeie-o manualmente antes de instalar; nenhum arquivo foi alterado.")
            existing_owned[rel]=True
        else:
            existing_owned[rel]=False
    if app_after==app_before and index_after==index_before and all(existing_owned.values()):
        print("CONECTADOS OMEGA já está instalado. Nenhum arquivo foi alterado.")
        return 0
    stamp=dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    backup=root / "backups" / f"CONECTADOS-pre-OMEGA-{stamp}"
    backup.mkdir(parents=True,exist_ok=False)
    shutil.copy2(app_path,backup / "app.js")
    shutil.copy2(index_path,backup / "index.html")
    for rel,existed in existing_owned.items():
        if existed:
            shutil.copy2(root / rel,backup / rel)
    # Escreve primeiro em temporários e só então substitui os arquivos originais.
    temp_app=app_path.with_suffix(".js.omega-tmp")
    temp_index=index_path.with_suffix(".html.omega-tmp")
    try:
        temp_app.write_text(app_after,encoding="utf-8",newline="\n")
        temp_index.write_text(index_after,encoding="utf-8",newline="\n")
        temp_app.replace(app_path)
        temp_index.replace(index_path)
        for rel in ownership_markers:
            shutil.copy2(package / rel,root / rel)
    except Exception:
        if temp_app.exists(): temp_app.unlink()
        if temp_index.exists(): temp_index.unlink()
        shutil.copy2(backup / "app.js",app_path)
        shutil.copy2(backup / "index.html",index_path)
        for rel,existed in existing_owned.items():
            target_file=root / rel
            saved_file=backup / rel
            if existed and saved_file.is_file(): shutil.copy2(saved_file,target_file)
            elif not existed and target_file.exists(): target_file.unlink()
        raise
    print("CONECTADOS OMEGA instalado na cópia local.")
    print(f"Backup dos arquivos originais: {backup.relative_to(root)}")
    print("Arquivos criados/substituídos: app.js, index.html, omega.js, omega.css, sw.js")
    print("Nenhuma alteração foi enviada ao GitHub.")
    print("Próximo passo: execute python scripts/validar_omega.py --target .")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as exc:
        print(f"ERRO: {exc}", file=sys.stderr)
        raise SystemExit(1)

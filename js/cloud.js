/* Pocket Hero — © 2026 Noemi Marcolini. */
// ╔══════════════════════════════════════════════════════════════╗
// ║              SUPABASE — CONFIGURAZIONE                       ║
// ║  SOSTITUISCI I VALORI QUI SOTTO CON I TUOI!             ║
// ╚══════════════════════════════════════════════════════════════╝
const SUPABASE_URL = 'https://cxxxiobqgfjpiitqelzf.supabase.co';   // es: https://abc123xyz.supabase.co
const SUPABASE_KEY = 'sb_publishable_pTbauTK629bSw9FG2qZJuw_dD_OUxt-';      // la chiave lunga che inizia con eyJ...

// ── Controllo che la libreria Supabase sia caricata ──
if (typeof supabase === 'undefined') {
  document.getElementById('content').innerHTML = `
    <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:32px;text-align:center">
      <div style="color:var(--rl);font-family:var(--ft);font-size:16px">Libreria Cloud non caricata</div>
      <div style="color:var(--td);font-size:13px;max-width:300px;line-height:1.6">
        Il salvataggio cloud non è disponibile in questo momento (problema di rete o connessione bloccata).
        I tuoi dati sono comunque al sicuro in locale su questo dispositivo.
      </div>
      <button onclick="location.reload()" style="background:var(--card);border:1px solid var(--gold);border-radius:6px;color:var(--gold);font-size:13px;padding:8px 20px;cursor:pointer;font-family:var(--ft)">↻ Riprova</button>
    </div>`;
  document.getElementById('nav').style.display = '';
  throw new Error('Supabase library not loaded');
}

// ── Variabili di stato ──
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
let sbUser        = null;
let sbSchedaId    = null;
let sbSaveTimer   = null;
const SB_MAX_SCHEDE = 10;

// ── Timeout globale: se Supabase non risponde in 12s, mostra fallback ──
window._sbInitTimeout = setTimeout(() => {
  const ct = document.getElementById('content');
  if (ct && ct.innerHTML.includes('Caricamento') && !sbUser) {
    ct.innerHTML = `
      <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:32px;text-align:center">
        <div style="color:var(--rl);font-family:var(--ft);font-size:16px">Connessione al cloud non riuscita</div>
        <div style="color:var(--td);font-size:13px;max-width:300px;line-height:1.6">
          Non riesco a contattare il server dopo diversi secondi. Controlla la connessione internet.
        </div>
        <button onclick="location.reload()" style="background:var(--card);border:1px solid var(--gold);border-radius:6px;color:var(--gold);font-size:13px;padding:8px 20px;cursor:pointer;font-family:var(--ft)">↻ Ricarica pagina</button>
      </div>`;
  }
}, 12000);

// ╔══════════════════════════════════════════════════════════════╗
// ║              STATO SYNC NELL'HEADER                          ║
// ╚══════════════════════════════════════════════════════════════╝
function sbUpdateSync(status) {
  const el = document.getElementById('sync-status');
  if (!el) return;
  const map = {
    saving:  { text: '⟳ Salvataggio...', color: 'var(--td)'    },
    saved:   { text: '✓ Salvato',         color: 'var(--greenl)' },
    error:   { text: '✗ Errore sync',     color: 'var(--rl)'    },
    offline: { text: 'Offline',         color: 'var(--gold)'  },
  };
  const s = map[status];
  if (!s) { el.textContent = ''; return; }
  el.textContent   = s.text;
  el.style.color   = s.color;
  el.style.display = 'inline';
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              SALVATAGGIO CLOUD                               ║
// ╚══════════════════════════════════════════════════════════════╝
async function sbSaveToCloud() {
  if (!sbUser || !sbSchedaId) return;
  sbUpdateSync('saving');
  const { error } = await sb.from('schede')
    .update({
      data:        C,
      nome_scheda: C.name || 'Senza Nome',
      updated_at:  new Date().toISOString(),
    })
    .eq('id',      sbSchedaId)
    .eq('user_id', sbUser.id);
  if (error) {
    console.error('Errore salvataggio:', error);
    sbUpdateSync('error');
  } else {
    sbUpdateSync('saved');
    try {
      localStorage.setItem('dnd5_cloud_backup', JSON.stringify(C));
      localStorage.setItem('dnd5_last_cloud_save', String(Date.now()));
    } catch(e) {}
  }
}

async function sbForceSave() {
  if (!sbUser || !sbSchedaId) return;
  clearTimeout(sbSaveTimer);
  const btn = document.getElementById('save-btn');
  if(btn){btn.textContent='Salvo…';btn.disabled=true;}
  await sbSaveToCloud();
  if(btn){btn.textContent='Salva';btn.disabled=false;}
}

// Chiamata da render() ad ogni aggiornamento dati
function sbOnCharChange() {
  // localStorage già gestito da save() dell'app originale
  if (!sbUser || !sbSchedaId) return;
  // Non salvare se siamo in caricamento
  const ct=document.getElementById('content');
  if(ct&&ct.innerHTML.includes('Caricamento'))return;
  sbUpdateSync('saving');
  clearTimeout(sbSaveTimer);
  // Delay più lungo se l'utente sta scrivendo — evita di interrompere l'input
  const activeTag=document.activeElement?.tagName;
  const isTyping=activeTag==='INPUT'||activeTag==='TEXTAREA';
  sbSaveTimer = setTimeout(() => sbSaveToCloud(), isTyping?4000:1500);
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              SCHERMATA SELEZIONE PERSONAGGIO                 ║
// ╚══════════════════════════════════════════════════════════════╝
function sbShowCharSelect(schede) {
  document.getElementById('nav').style.display = 'none';
  const ct = document.getElementById('content');
  ct.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.style.cssText = 'min-height:100vh;background:var(--bg);display:flex;flex-direction:column;align-items:center;padding:32px 16px 100px;';

  wrap.innerHTML = `
    <div style="text-align:center;margin-bottom:28px">
      <div style="font-family:var(--ft);font-size:20px;color:var(--gl);letter-spacing:2px">I Tuoi Personaggi</div>
      <div style="color:var(--td);font-size:11px;margin-top:6px">${sbUser.email}</div>
    </div>

    <div id="sb-schede-list" style="width:100%;max-width:480px;display:flex;flex-direction:column;gap:10px">
      ${schede.length === 0 ? `
        <div style="text-align:center;color:var(--td);font-size:13px;padding:40px 0;line-height:1.8">
          Nessun personaggio ancora.<br>Creane uno nuovo!
        </div>
      ` : schede.map(s => `
        <div class="card" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;gap:12px;cursor:pointer;transition:border-color 0.2s"
          onclick="sbOpenScheda('${s.id}')"
          onmouseover="this.style.borderColor='var(--gl)'"
          onmouseout="this.style.borderColor='var(--border)'">
          <div style="flex:1;min-width:0">
            <div style="font-family:var(--ft);color:var(--gl);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
              ${sbEsc(s.data?.name) || '— Senza Nome —'}
            </div>
            <div style="color:var(--td);font-size:11px;margin-top:3px">
              ${sbEsc(s.data?.race)||''} ${sbEsc(s.data?.cls)||''}${s.data?.lv ? ' · Liv. '+s.data.lv : ''}
            </div>
            <div style="color:var(--tk);font-size:10px;margin-top:2px">
              Modificato: ${new Date(s.updated_at).toLocaleDateString('it-IT',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;flex-shrink:0">
            <button class="sm gold" onclick="event.stopPropagation();sbOpenScheda('${s.id}')">Apri</button>
            <button class="sm ghost" style="color:var(--bluel);border-color:var(--blue)"
              onclick="event.stopPropagation();sbDuplicaScheda('${s.id}',this)">Duplica</button>
            <button class="sm ghost" style="color:var(--rl);border-color:var(--red)"
              onclick="event.stopPropagation();sbDeleteScheda('${s.id}',this)">Elimina</button>
          </div>
        </div>
      `).join('')}
    </div>

    ${schede.length < SB_MAX_SCHEDE ? `
      <button class="gold" style="margin-top:24px;padding:11px 32px;font-family:var(--ft);font-size:13px;letter-spacing:1.5px"
        onclick="sbCreateScheda()">+ Nuovo Personaggio</button>
      <div style="color:var(--tk);font-size:10px;margin-top:8px">${schede.length} / ${SB_MAX_SCHEDE} personaggi</div>
    ` : `
      <div style="color:var(--td);font-size:12px;margin-top:24px;text-align:center;max-width:280px;line-height:1.6">
        Hai raggiunto il limite di <strong style="color:var(--gl)">${SB_MAX_SCHEDE}</strong> personaggi.<br>
        Elimina una scheda per crearne una nuova.
      </div>
    `}

    <button class="ghost" style="margin-top:20px;font-size:11px;color:var(--td)" onclick="sbSignOut()">
      Esci dall'account
    </button>
  `;

  ct.appendChild(wrap);
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              APRI UNA SCHEDA                                 ║
// ╚══════════════════════════════════════════════════════════════╝
async function sbOpenScheda(schedaId) {
  const ct = document.getElementById('content');
  ct.innerHTML = `<div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;color:var(--td);font-family:var(--ft);font-size:13px;letter-spacing:1px">
    <div>⟳ Caricamento...</div>
    <button onclick="window._emergencyExit()" style="background:var(--card);border:1px solid var(--border);border-radius:4px;color:var(--td);font-size:11px;padding:6px 14px;cursor:pointer;font-family:var(--fb);letter-spacing:0">Bloccato? Vai alla lista personaggi</button>
  </div>`;
  window._emergencyExit = ()=>{
    localStorage.removeItem('dnd5_last_scheda_' + (sbUser?.id||''));
    sbSchedaId=null;
    // Forza la visualizzazione della lista offline se possibile, altrimenti ricarica
    location.reload();
  };

  // AbortController: forza l'interruzione della richiesta fetch dopo 8 secondi
  const ac = new AbortController();
  const abortTimer = setTimeout(() => ac.abort(), 8000);

  let data, error;
  try {
    const res = await sb.from('schede').select('*').eq('id', schedaId).abortSignal(ac.signal).single();
    data = res.data; error = res.error;
  } catch(e) {
    error = e;
  }
  clearTimeout(abortTimer);

  if (error || !data) {
    localStorage.removeItem('dnd5_last_scheda_' + (sbUser?.id||''));
    sbLoadSchedeList();
    return;
  }

  sbSchedaId = schedaId;
  if (sbUser) localStorage.setItem('dnd5_last_scheda_' + sbUser.id, schedaId);

  // Deep merge — preserva arrays come classes, notes, ecc.
  const savedData = data.data || {};
  const base = JSON.parse(JSON.stringify(DEF));
  C = { ...base, ...savedData };
  // Garantisce che gli array critici esistano sempre
  if(!C.classes)C.classes=[];
  if(!C.notes)C.notes=[];
  if(!C.noteTags)C.noteTags=[];
  if(!C.selectedFeats)C.selectedFeats=[];
  if(!C.classFeatures)C.classFeatures=[];
  if(!C.raceFeatures)C.raceFeatures=[];
  if(!C.conditions)C.conditions=[];
  if(!C.sp)C.sp={str:false,dex:false,con:false,int:false,wis:false,cha:false};
  if(!C.spBonus)C.spBonus={str:0,dex:0,con:0,int:0,wis:0,cha:0};
  if(!C.skBonus)C.skBonus={};
  if(!C.ss)C.ss={1:{m:0,u:0},2:{m:0,u:0},3:{m:0,u:0},4:{m:0,u:0},5:{m:0,u:0},6:{m:0,u:0},7:{m:0,u:0},8:{m:0,u:0},9:{m:0,u:0}};
  if(!C.sk||!C.sk.acrobazia)C.sk=JSON.parse(JSON.stringify(DEF.sk));

  // Registra i timestamp di backup basati sui dati appena caricati dal cloud
  try{
    localStorage.setItem('dnd5', JSON.stringify(C));
    localStorage.setItem('dnd5_last_local_save', String(Date.now()));
    if(data.updated_at){
      localStorage.setItem('dnd5_last_cloud_save', String(new Date(data.updated_at).getTime()));
    }
  }catch(e){}

  document.getElementById('nav').style.display = '';
  ct.innerHTML = '';

  try {
    render();
  } catch(e) {
    console.error('Render error after load:', e);
    PG = 'main';
    try { render(); } catch(e2) { console.error('Render main failed too:', e2); }
  }
  sbUpdateSync('saved');
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              CREA NUOVA SCHEDA                               ║
// ╚══════════════════════════════════════════════════════════════╝
async function sbCreateScheda() {
  reset(); // funzione originale dell'app

  const { data, error } = await sb.from('schede')
    .insert({ user_id: sbUser.id, nome_scheda: 'Nuovo Personaggio', data: C })
    .select()
    .single();

  if (error) {
    alert('Errore nella creazione: ' + error.message);
    return;
  }

  sbSchedaId = data.id;
  document.getElementById('nav').style.display = '';
  document.getElementById('content').innerHTML = '';
  render();
  sbUpdateSync('saved');
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              ELIMINA SCHEDA                                  ║
// ╚══════════════════════════════════════════════════════════════╝
async function sbDuplicaScheda(schedaId, btn) {
  if((await sb.from('schede').select('id',{count:'exact'}).eq('user_id',sbUser.id)).count>=SB_MAX_SCHEDE){
    alert('Hai raggiunto il limite di '+SB_MAX_SCHEDE+' personaggi. Elimina una scheda per duplicare.');
    return;
  }
  const orig=btn.textContent;
  btn.textContent='...';btn.disabled=true;
  const {data,error}=await sb.from('schede').select('*').eq('id',schedaId).single();
  if(error||!data){alert('Errore nel leggere la scheda.');btn.textContent=orig;btn.disabled=false;return;}
  const newData={...data.data,name:(data.data?.name||'Personaggio')+' (copia)'};
  const {error:e2}=await sb.from('schede').insert({user_id:sbUser.id,nome_scheda:newData.name,data:newData});
  if(e2){alert('Errore nella duplicazione: '+e2.message);btn.textContent=orig;btn.disabled=false;return;}
  sbLoadSchedeList();
}

async function sbDeleteScheda(schedaId, btn) {
  if (!confirm('Eliminare questo personaggio?\nQuesta azione è irreversibile.')) return;
  const orig = btn.textContent;
  btn.textContent = '...';
  btn.disabled = true;

  const { error } = await sb.from('schede').delete().eq('id', schedaId);

  if (error) {
    alert('Errore nell\'eliminazione: ' + error.message);
    btn.textContent = orig;
    btn.disabled = false;
    return;
  }
  sbLoadSchedeList();
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              CARICA LISTA SCHEDE                             ║
// ╚══════════════════════════════════════════════════════════════╝
async function sbLoadSchedeList() {
  sbSchedaId = null;
  document.getElementById('nav').style.display = 'none';
  document.getElementById('content').innerHTML = `
    <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;color:var(--td);font-family:var(--ft);font-size:13px;letter-spacing:1px">
      <div>⟳ Caricamento schede...</div>
      <button onclick="window._emergencySignOut()" style="background:var(--card);border:1px solid var(--border);border-radius:4px;color:var(--td);font-size:11px;padding:6px 14px;cursor:pointer;font-family:var(--fb);letter-spacing:0">Bloccato? Esci e riprova</button>
    </div>`;
  window._emergencySignOut = async ()=>{
    try{await sb.auth.signOut();}catch(e){}
    location.reload();
  };

  let data, error;
  const ac2 = new AbortController();
  const abortTimer2 = setTimeout(() => ac2.abort(), 8000);
  try {
    const res = await sb.from('schede')
      .select('*')
      .eq('user_id', sbUser.id)
      .order('updated_at', { ascending: false })
      .abortSignal(ac2.signal);
    data = res.data; error = res.error;
  } catch(e) {
    error = e;
  }
  clearTimeout(abortTimer2);

  if (error) {
    document.getElementById('content').innerHTML = '';
    const isTimeout = error.name==='AbortError'||/abort/i.test(error.message||'');
    const errDiv=mk('div',{style:{minHeight:'80vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'16px',padding:'24px',textAlign:'center'}});
    errDiv.appendChild(mk('div',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'13px'}},[isTimeout?'Connessione lenta o assente':'Errore nel caricare le schede']));
    errDiv.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'12px',maxWidth:'260px'}},[isTimeout?'Il server non ha risposto in tempo. Controlla la tua connessione internet e riprova.':(error.message||'Errore sconosciuto')]));
    const retryBtn=BTN('↻ Riprova',()=>sbLoadSchedeList(),'gold');
    errDiv.appendChild(retryBtn);
    document.getElementById('content').appendChild(errDiv);
    return;
  }
  sbShowCharSelect(data || []);
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              CAMBIO SCHEDA DALL'HEADER                       ║
// ╚══════════════════════════════════════════════════════════════╝
async function sbSwitchScheda() {
  if (sbSchedaId) await sbSaveToCloud();
  if (sbUser) localStorage.removeItem('dnd5_last_scheda_' + sbUser.id);
  sbLoadSchedeList();
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              SCHERMATA LOGIN                                 ║
// ╚══════════════════════════════════════════════════════════════╝
function sbShowLogin() {
  document.getElementById('nav').style.display = 'none';
  document.getElementById('content').innerHTML = `
    <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:32px 24px;text-align:center">
      <div style="font-family:var(--ft);font-size:26px;color:var(--gl);letter-spacing:3px;line-height:1.4">Pocket Hero</div>
      <div style="color:var(--td);font-size:13px;max-width:280px;line-height:1.7">
        Accedi per salvare i tuoi personaggi nel cloud e accedervi da qualsiasi dispositivo.
      </div>
      <button class="gold" style="padding:13px 36px;font-family:var(--ft);font-size:13px;letter-spacing:1.5px;margin-top:8px"
        onclick="sbSignIn()">Accedi con Google</button>
      <a class="fam-privacy" href="privacy" target="_blank" rel="noopener">Privacy e cookie</a>
    </div>`;
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              AUTH                                            ║
// ╚══════════════════════════════════════════════════════════════╝
async function sbSignIn() {
  const { error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.href }
  });
  if (error) alert('Errore nel login: ' + error.message);
}

// Elimina account: i dati mandati al master, poi personaggi, armature e account con la funzione
// elimina_account() del database (scripts/elimina-account.sql), che vale solo per chi la chiama.
function sbChiediElimina() {
  if (!sbUser) return;
  EliminaAccount.chiedi({
    cancella: ['L’account, che è lo stesso della vecchia Scheda personaggio D&D interattiva.', 'Tutti i personaggi e le armature che hai salvato online.', 'Quello che i tuoi personaggi hanno mandato al master, e il collegamento con la sua campagna.'],
    resta: ['Solo la scheda aperta adesso, su questo dispositivo. Le altre si perdono: se ti servono, salvale prima in un file.'],
    messaggio: () => 'Non sono riuscita a eliminare l’account: controlla la connessione e riprova. Se succede ancora, trovi il mio indirizzo in «Privacy e cookie».',
    esegui: async () => {
      clearTimeout(sbSaveTimer);
      const { data, error } = await sb.from('schede').select('data').eq('user_id', sbUser.id);
      if (error) throw error;
      await DmToolkitSync.togliDalMaster([C, ...(data || []).map(r => r.data)]);
      const { error: e2 } = await sb.rpc('elimina_account');
      if (e2) throw e2;
    },
    fatto: async () => {
      const id = sbUser.id;
      sbUser = null; sbSchedaId = null; clearTimeout(sbSaveTimer);
      C.dmCampaignCode = '';
      try { localStorage.removeItem('dnd5_last_scheda_' + id); localStorage.removeItem('dnd5_cloud_backup'); localStorage.setItem('dnd5', JSON.stringify(C)); } catch (e) {}
      try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
      location.reload();
    },
  });
}

async function sbSignOut() {
  if (sbSchedaId) await sbSaveToCloud();
  if (sbUser) localStorage.removeItem('dnd5_last_scheda_' + sbUser.id);
  await sb.auth.signOut();
  sbUser     = null;
  sbSchedaId = null;
  location.reload();
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              UTILITY                                         ║
// ╚══════════════════════════════════════════════════════════════╝
function sbEsc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ╔══════════════════════════════════════════════════════════════╗
// ║              AVVIO — GESTISCE LA SESSIONE                    ║
// ╚══════════════════════════════════════════════════════════════╝
sb.auth.onAuthStateChange(async (event, session) => {
  const loginBtn = document.getElementById('login-btn');
  const userInfo = document.getElementById('user-info');
  const userName = document.getElementById('user-name');
  const syncEl   = document.getElementById('sync-status');

  if (session?.user) {
    // ── LOGGATO ──
    sbUser = session.user;
    loadArmoryDB(); // Carica database armature account
    if (loginBtn) loginBtn.style.display  = 'none';
    if (userInfo) userInfo.style.display  = 'flex';
    if (userName) userName.textContent    = sbUser.email.split('@')[0];
    if (syncEl)   syncEl.style.display    = 'inline';
    const saveBtn = document.getElementById('save-btn');
    if (saveBtn) saveBtn.style.display = 'inline-block';

    // Se la scheda è già aperta (es. TOKEN_REFRESHED), non fare nulla
    if (sbSchedaId) return;

    // Prova a riaprire l'ultima scheda usata
    const lastId = localStorage.getItem('dnd5_last_scheda_' + sbUser.id);
    if (lastId) {
      // Piccolo delay per assicurarsi che il DOM sia pronto
      setTimeout(() => sbOpenScheda(lastId), 100);
    } else {
      sbLoadSchedeList();
    }
  } else {
    // ── NON LOGGATO ──
    sbUser     = null;
    sbSchedaId = null;
    if (loginBtn) loginBtn.style.display  = 'inline-block';
    if (userInfo) userInfo.style.display  = 'none';
    if (syncEl)   syncEl.style.display    = 'none';
    // La scheda funziona interamente in locale (localStorage) senza bisogno di un
    // account — l'accesso Google è solo per chi vuole il sync multi-dispositivo,
    // raggiungibile in qualsiasi momento da Impostazioni. In precedenza qui si
    // mostrava sempre la schermata di login, bloccando l'uso locale della scheda:
    // ora si procede con la nav visibile e i dati gia' salvati in locale (o una
    // scheda vuota al primissimo avvio), esattamente come l'avvio senza Supabase
    // configurato (vedi commento "INIT" piu' sotto).
    document.getElementById('nav').style.display = '';
    load();
    render();
  }
});

// Salvataggio prima di chiudere la pagina
window.addEventListener('beforeunload', () => {
  if (sbUser && sbSchedaId) sbSaveToCloud();
});

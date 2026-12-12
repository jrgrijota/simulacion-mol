// Degradados y filtros comunes del banco de laboratorio (los mismos del boceto aprobado).
window.DEFS_BASE = `
<linearGradient id="gPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f5f7"/><stop offset=".7" stop-color="#e6ecf0"/><stop offset="1" stop-color="#d9e0e6"/></linearGradient>
<radialGradient id="gLuz" cx=".25" cy="-.25" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="gEnc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset="1" stop-color="#cfd6dc"/></linearGradient>
<linearGradient id="gCanto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7783"/><stop offset=".2" stop-color="#56636e"/><stop offset="1" stop-color="#434f59"/></linearGradient>
<linearGradient id="gMueble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6dde2"/><stop offset="1" stop-color="#c6ced5"/></linearGradient>
<linearGradient id="gCarc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".12" stop-color="#f1f4f6"/><stop offset=".7" stop-color="#e2e7eb"/><stop offset="1" stop-color="#c2cbd2"/></linearGradient>
<linearGradient id="gCarcLat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e9aa4" stop-opacity=".4"/><stop offset=".07" stop-color="#8e9aa4" stop-opacity="0"/><stop offset=".93" stop-color="#6f7c87" stop-opacity="0"/><stop offset="1" stop-color="#6f7c87" stop-opacity=".45"/></linearGradient>
<linearGradient id="gPanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4651"/><stop offset="1" stop-color="#252d35"/></linearGradient>
<linearGradient id="gLCD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6dfd1"/><stop offset="1" stop-color="#bcc8b7"/></linearGradient>
<linearGradient id="gAcero" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9eaab4"/><stop offset=".18" stop-color="#e9eef1"/><stop offset=".34" stop-color="#fbfcfd"/><stop offset=".6" stop-color="#cfd7dd"/><stop offset=".85" stop-color="#e3e8ec"/><stop offset="1" stop-color="#96a2ad"/></linearGradient>
<linearGradient id="gAceroV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#4b5964" stop-opacity=".35"/></linearGradient>
<linearGradient id="gTecla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset="1" stop-color="#d5dce2"/></linearGradient>
<linearGradient id="gVidrio" x1="0" y1="0" x2="1" y2="0">
 <stop offset="0" stop-color="#48657a" stop-opacity=".70"/><stop offset=".05" stop-color="#8fa9ba" stop-opacity=".40"/>
 <stop offset=".11" stop-color="#ffffff" stop-opacity=".10"/><stop offset=".17" stop-color="#ffffff" stop-opacity=".70"/>
 <stop offset=".23" stop-color="#ffffff" stop-opacity=".08"/><stop offset=".78" stop-color="#eaf2f7" stop-opacity=".05"/>
 <stop offset=".88" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".93" stop-color="#93abbb" stop-opacity=".35"/>
 <stop offset="1" stop-color="#405d72" stop-opacity=".75"/></linearGradient>
<linearGradient id="gAgua" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f9fbf" stop-opacity=".55"/><stop offset=".15" stop-color="#bcdcef" stop-opacity=".35"/><stop offset=".5" stop-color="#e3f1f9" stop-opacity=".28"/><stop offset=".85" stop-color="#b3d4ea" stop-opacity=".35"/><stop offset="1" stop-color="#6893b3" stop-opacity=".6"/></linearGradient>
<linearGradient id="gPE" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c5ce"/><stop offset=".12" stop-color="#eef2f5"/><stop offset=".26" stop-color="#ffffff"/><stop offset=".62" stop-color="#eaeff3"/><stop offset=".88" stop-color="#d3dbe2"/><stop offset="1" stop-color="#a9b6c0"/></linearGradient>
<linearGradient id="gTapon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c5a94"/><stop offset=".3" stop-color="#3f8fd0"/><stop offset=".6" stop-color="#2a74b5"/><stop offset="1" stop-color="#174d80"/></linearGradient>
<linearGradient id="gPorc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8c0c6"/><stop offset=".2" stop-color="#f4f5f2"/><stop offset=".4" stop-color="#ffffff"/><stop offset=".75" stop-color="#e6e8e4"/><stop offset="1" stop-color="#a7b0b7"/></linearGradient>
<linearGradient id="gAlu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f3"/><stop offset=".5" stop-color="#b9c2c9"/><stop offset="1" stop-color="#8d98a1"/></linearGradient>
<linearGradient id="gPapelF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9ece8"/><stop offset=".5" stop-color="#fbfcf9"/><stop offset="1" stop-color="#dde1dc"/></linearGradient>
<linearGradient id="gRojo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2574c"/><stop offset=".35" stop-color="#c0352b"/><stop offset="1" stop-color="#7d1d17"/></linearGradient>
<linearGradient id="gAzulI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f86c9"/><stop offset=".35" stop-color="#2c5f9f"/><stop offset="1" stop-color="#173a66"/></linearGradient>
<linearGradient id="gNegro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a646d"/><stop offset=".3" stop-color="#2a3138"/><stop offset="1" stop-color="#11161a"/></linearGradient>
<filter id="fS" x="-50%" y="-400%" width="200%" height="900%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="fS2" x="-50%" y="-400%" width="200%" height="900%"><feGaussianBlur stdDeviation="1.6"/></filter>
<filter id="fMuro" x="-20%" y="-20%" width="150%" height="150%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="fHoja" x="-10%" y="-10%" width="125%" height="125%"><feDropShadow dx="2" dy="3" stdDeviation="3" flood-color="#1b2f40" flood-opacity=".2"/></filter>
<filter id="fLupa" x="-20%" y="-20%" width="140%" height="145%"><feDropShadow dx="0" dy="4" stdDeviation="7" flood-color="#1b2f40" flood-opacity=".25"/></filter>
<filter id="fBrillo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.4"/></filter>
<filter id="fVapor" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>`;

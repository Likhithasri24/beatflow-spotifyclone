(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();class ${constructor(e){this.routes=e,this.currentRoute=null,this.currentId=null,window.addEventListener("hashchange",()=>this.handleHashChange()),window.addEventListener("load",()=>this.handleHashChange()),this.handleHashChange()}handleHashChange(){const e=window.location.hash||"#home",a=this.parseHash(e);this.currentRoute=a.route,this.currentId=a.id,this.navigate(this.currentRoute,this.currentId)}parseHash(e){const a=e.replace(/^#/,"");return a.startsWith("playlist-")?{route:"playlist",id:a.replace(/^playlist-/,"")}:a.startsWith("artist-")?{route:"artist",id:a.replace(/^artist-/,"")}:{route:a,id:null}}navigate(e,a){console.log(`Routing to: #${e}${a?`-${a}`:""}`),document.querySelectorAll(".app-page").forEach(d=>d.classList.add("hidden"));const n=`view-${e}`,i=document.getElementById(n);if(i)i.classList.remove("hidden");else{console.warn(`Router warning: Target page container '${n}' not found.`);const d=document.getElementById("view-home");d&&d.classList.remove("hidden"),e="home"}if(document.querySelectorAll(".nav-link").forEach(d=>d.classList.remove("active")),["home","search","library","favorites"].includes(e)){const d=document.getElementById(`nav-${e}`);d&&d.classList.add("active")}document.querySelectorAll(".mobile-nav-link").forEach(d=>{d.classList.remove("active"),d.getAttribute("href")===`#${e}`&&d.classList.add("active")}),document.querySelectorAll(".playlist-link").forEach(d=>{d.classList.remove("active"),e==="playlist"&&d.dataset.id===a&&d.classList.add("active")}),document.dispatchEvent(new CustomEvent("router:changed",{detail:{route:e,id:a}}))}static goTo(e){window.location.hash=e}}const w={FAVORITES:"beatflow_favorites",PLAYLISTS:"beatflow_playlists",VOLUME:"beatflow_player_volume",MOOD:"beatflow_active_mood",MUTED:"beatflow_player_muted"},p={getFavorites(){try{const t=localStorage.getItem(w.FAVORITES);return t?JSON.parse(t):[]}catch(t){return console.error("Error reading favorites from localStorage",t),[]}},saveFavorites(t){try{localStorage.setItem(w.FAVORITES,JSON.stringify(t))}catch(e){console.error("Error saving favorites to localStorage",e)}},getPlaylists(){try{const t=localStorage.getItem(w.PLAYLISTS);return t?JSON.parse(t):[]}catch(t){return console.error("Error reading playlists from localStorage",t),[]}},savePlaylists(t){try{localStorage.setItem(w.PLAYLISTS,JSON.stringify(t))}catch(e){console.error("Error saving playlists to localStorage",e)}},getVolume(){const t=localStorage.getItem(w.VOLUME);return t!==null?parseFloat(t):.7},saveVolume(t){localStorage.setItem(w.VOLUME,t.toString())},getMuted(){return localStorage.getItem(w.MUTED)==="true"},saveMuted(t){localStorage.setItem(w.MUTED,t.toString())},getMood(){return localStorage.getItem(w.MOOD)||"night"},saveMood(t){localStorage.setItem(w.MOOD,t)}};function M(t){if(isNaN(t)||t===null)return"0:00";const e=Math.floor(t/3600),a=Math.floor(t%3600/60),s=Math.floor(t%60),n=s<10?`0${s}`:s;if(e>0){const i=a<10?`0${a}`:a;return`${e}:${i}:${n}`}return`${a}:${n}`}function zt(t,e=250){let a;return function(...s){clearTimeout(a),a=setTimeout(()=>{t.apply(this,s)},e)}}function f(t,e="success"){const a=document.getElementById("toast-container");if(!a)return;const s=document.createElement("div");s.className="toast";const n=e==="success"?'<svg class="toast-success-icon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>';s.innerHTML=`
    ${n}
    <span>${t}</span>
  `,a.appendChild(s),s.offsetWidth,s.classList.add("show"),setTimeout(()=>{s.classList.remove("show"),s.addEventListener("transitionend",()=>{s.remove()})},3e3)}const u=new Audio;u.crossOrigin="anonymous";let E=null,A=null,ct=null,h=[],b=-1,k="all",L=!1,kt,G,W,Lt,$t,it,I,_,Y,Q,P,X,V,j,H,O,nt,D,F,U,J,K,Z,tt,et;document.addEventListener("app:ready",()=>{Rt();const t=p.getVolume(),e=p.getMuted();u.volume=e?0:t,R(t,e),Ft(),Ut(),Gt(),document.addEventListener("player:play-track",a=>{const s=r.songs.find(n=>n.id===a.detail.songId);s&&St(s)}),document.addEventListener("player:play-playlist",a=>{const s=r.userPlaylists.find(n=>n.id===a.detail.playlistId);if(s&&s.songIds.length>0){const n=s.songIds.map(i=>r.songs.find(l=>l.id===i)).filter(Boolean);dt(n,s.title)}else f("This playlist is empty.","error")}),document.addEventListener("player:play-songs-list",a=>{const{songs:s,title:n}=a.detail;s&&s.length>0&&dt(s,n)})});function Rt(){kt=document.getElementById("player-btn-play"),G=document.getElementById("play-icon"),W=document.getElementById("pause-icon"),Lt=document.getElementById("player-btn-prev"),$t=document.getElementById("player-btn-next"),it=document.getElementById("player-btn-shuffle"),I=document.getElementById("player-btn-repeat"),_=document.getElementById("player-cover"),Y=document.getElementById("player-title"),Q=document.getElementById("player-artist"),P=document.getElementById("player-btn-like"),X=document.getElementById("player-time-current"),V=document.getElementById("player-time-total"),j=document.getElementById("player-progress-bar"),H=document.getElementById("player-progress-fill"),O=document.getElementById("player-progress-handle"),nt=document.getElementById("player-btn-mute"),D=document.getElementById("volume-icon-on"),F=document.getElementById("volume-icon-off"),U=document.getElementById("player-volume-bar"),J=document.getElementById("player-volume-fill"),K=document.getElementById("player-volume-handle"),Z=document.getElementById("detail-cover"),tt=document.getElementById("detail-title"),et=document.getElementById("detail-artist")}function It(){return E||(E=new(window.AudioContext||window.webkitAudioContext),A=E.createAnalyser(),A.fftSize=256,ct=E.createMediaElementSource(u),ct.connect(A),A.connect(E.destination)),E.state==="suspended"&&E.resume(),A}function St(t){r.queue=[t],r.currentTrackIndex=0,S(t)}function dt(t,e="Queue"){if(r.queue=[...t],r.currentTrackIndex=0,L){Mt();const a=h[0];S(a)}else S(r.queue[0]);f(`Playing ${e}`)}function S(t){if(!t)return;u.src=t.src,u.load();try{It()}catch{console.warn("Context visualizer lazy initialization blocked until user interaction.")}const e=u.play();e!==void 0&&e.then(()=>{r.isPlaying=!0,B(!0)}).catch(s=>{console.warn("Audio play interrupted by browser interaction policies.",s),r.isPlaying=!1,B(!1)}),_&&(_.src=t.cover),Y&&(Y.textContent=t.title),Q&&(Q.textContent=t.artist),Z&&(Z.src=t.cover),tt&&(tt.textContent=t.title),et&&(et.textContent=t.artist);const a=r.favorites.includes(t.id);Bt(a),document.dispatchEvent(new CustomEvent("queue:changed")),Vt(t.id)}function Vt(t){document.querySelectorAll(".track-row, .quick-row-item").forEach(e=>{e.classList.toggle("active",e.dataset.songId===t)})}function Pt(){if(r.queue.length===0){r.songs.length>0&&St(r.songs[0]);return}r.isPlaying?(u.pause(),r.isPlaying=!1,B(!1)):(E&&E.state==="suspended"&&E.resume(),u.play(),r.isPlaying=!0,B(!0))}function Ct(){if(r.queue.length!==0){if(k==="one"){u.currentTime=0,u.play();return}if(L){if(b++,b>=h.length)if(k==="all")b=0;else{b=h.length-1,u.pause(),r.isPlaying=!1,B(!1);return}const t=h[b];r.currentTrackIndex=r.queue.findIndex(e=>e.id===t.id),S(t)}else{if(r.currentTrackIndex++,r.currentTrackIndex>=r.queue.length)if(k==="all")r.currentTrackIndex=0;else{r.currentTrackIndex=r.queue.length-1,u.pause(),r.isPlaying=!1,B(!1);return}S(r.queue[r.currentTrackIndex])}}}function Ht(){if(r.queue.length!==0){if(u.currentTime>3){u.currentTime=0;return}if(L){b--,b<0&&(b=k==="all"?h.length-1:0);const t=h[b];r.currentTrackIndex=r.queue.findIndex(e=>e.id===t.id),S(t)}else r.currentTrackIndex--,r.currentTrackIndex<0&&(r.currentTrackIndex=k==="all"?r.queue.length-1:0),S(r.queue[r.currentTrackIndex])}}function Mt(){h=[...r.queue];for(let e=h.length-1;e>0;e--){const a=Math.floor(Math.random()*(e+1));[h[e],h[a]]=[h[a],h[e]]}const t=r.queue[r.currentTrackIndex];t&&(h=h.filter(e=>e.id!==t.id),h.unshift(t)),b=0}function Ot(){L=!L,it.classList.toggle("active",L),L&&r.queue.length>0&&Mt(),f(L?"Shuffle On":"Shuffle Off")}function Dt(){k==="all"?(k="one",I.classList.add("active"),I.querySelector("svg").style.transform="scale(1.1)",f("Repeat One Track")):k==="one"?(k="none",I.classList.remove("active"),I.querySelector("svg").style.transform="scale(1)",f("Repeat Off")):(k="all",I.classList.add("active"),I.querySelector("svg").style.transform="scale(1)",f("Repeat All Queue"))}function Ft(){kt.addEventListener("click",Pt),$t.addEventListener("click",Ct),Lt.addEventListener("click",Ht),it.addEventListener("click",Ot),I.addEventListener("click",Dt),P.addEventListener("click",()=>{if(r.queue.length===0||r.currentTrackIndex===-1)return;const t=r.queue[L?h.findIndex(e=>e.id===h[b].id):r.currentTrackIndex];t&&document.dispatchEvent(new CustomEvent("favorites:toggle",{detail:{songId:t.id}}))}),j.addEventListener("mousedown",t=>ut(t,j,Nt)),U.addEventListener("mousedown",t=>ut(t,U,jt)),nt.addEventListener("click",()=>{const e=!p.getMuted();p.saveMuted(e);const a=p.getVolume();u.volume=e?0:a,R(a,e)})}function ut(t,e,a){const s=l=>{const c=e.getBoundingClientRect();let d=(l.clientX-c.left)/c.width;return d<0&&(d=0),d>1&&(d=1),d};a(s(t));const n=l=>{a(s(l))},i=()=>{document.removeEventListener("mousemove",n),document.removeEventListener("mouseup",i)};document.addEventListener("mousemove",n),document.addEventListener("mouseup",i)}function Nt(t){isNaN(u.duration)||(u.currentTime=t*u.duration,at(u.currentTime,u.duration))}function jt(t){u.volume=t,p.saveVolume(t),p.saveMuted(!1),R(t,!1)}function B(t){t?(G.classList.add("hidden"),W.classList.remove("hidden")):(G.classList.remove("hidden"),W.classList.add("hidden"))}function Bt(t){if(!P)return;const e=P.querySelector("path");t?(P.classList.add("active"),e.setAttribute("fill","var(--color-accent)"),e.setAttribute("stroke","var(--color-accent)")):(P.classList.remove("active"),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"))}function at(t,e){if(!(!X||!V||!H||!O))if(X.textContent=M(t),isNaN(e))V.textContent="0:00",H.style.width="0%",O.style.left="0%";else{V.textContent=M(e);const a=t/e*100;H.style.width=`${a}%`,O.style.left=`${a}%`,j.setAttribute("aria-valuenow",Math.floor(a))}}function R(t,e){if(!J||!K||!D||!F)return;const a=e?0:t*100;J.style.width=`${a}%`,K.style.left=`${a}%`,U.setAttribute("aria-valuenow",Math.floor(a)),e||t===0?(D.classList.add("hidden"),F.classList.remove("hidden")):(D.classList.remove("hidden"),F.classList.add("hidden"))}function Ut(){u.addEventListener("timeupdate",()=>{at(u.currentTime,u.duration)}),u.addEventListener("loadedmetadata",()=>{at(u.currentTime,u.duration)}),u.addEventListener("ended",()=>{Ct()})}function Gt(){window.addEventListener("keydown",t=>{if(!(document.activeElement.tagName==="INPUT"||document.activeElement.tagName==="TEXTAREA"))switch(t.code){case"Space":t.preventDefault(),Pt();break;case"ArrowLeft":t.preventDefault(),u.currentTime=Math.max(0,u.currentTime-10);break;case"ArrowRight":t.preventDefault(),u.currentTime=Math.min(u.duration||0,u.currentTime+10);break;case"ArrowUp":t.preventDefault();const e=Math.min(1,u.volume+.05);u.volume=e,p.saveVolume(e),R(e,!1);break;case"ArrowDown":t.preventDefault();const a=Math.max(0,u.volume-.05);u.volume=a,p.saveVolume(a),R(a,!1);break;case"KeyM":t.preventDefault(),nt.click();break}})}const vt=["https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=400&auto=format&fit=crop","https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400&auto=format&fit=crop","https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=400&auto=format&fit=crop","https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=400&auto=format&fit=crop"];document.addEventListener("app:ready",()=>{const t=document.getElementById("btn-create-playlist");t&&t.addEventListener("click",()=>Wt()),document.addEventListener("router:changed",e=>{e.detail.route==="playlist"&&C(e.detail.id)})});function Wt(){const t=r.userPlaylists.length+1,e=`user-playlist-${Date.now()}`,a=vt[Math.floor(Math.random()*vt.length)],s={id:e,title:`My Playlist #${t}`,description:"A customized playlist of high-fidelity tracks.",cover:a,songIds:[]};r.userPlaylists.push(s),p.savePlaylists(r.userPlaylists),document.dispatchEvent(new CustomEvent("state:playlists-updated")),f("Playlist created"),$.goTo(`#playlist-${e}`)}function C(t){const e=document.getElementById("view-playlist");if(!e)return;const a=r.userPlaylists.find(i=>i.id===t);if(!a){e.innerHTML='<h2 class="section-title">Playlist not found.</h2>';return}const s=a.songIds.map(i=>r.songs.find(l=>l.id===i)).filter(Boolean),n=r.songs.filter(i=>!a.songIds.includes(i.id)).slice(0,4);e.innerHTML=`
    <div class="playlist-container">
      
      <!-- Playlist Header Banner -->
      <div class="playlist-header-banner">
        <div class="playlist-banner-artwork">
          <img src="${a.cover}" alt="${a.title}" loading="lazy">
        </div>
        <div class="playlist-banner-text">
          <span class="banner-tag">Playlist</span>
          <h1 class="banner-title" id="pl-title-display">${a.title}</h1>
          <p class="banner-meta truncate" id="pl-desc-display">${a.description}</p>
          <div class="banner-meta">
            <span class="meta-username">User</span>
            <span class="meta-dot">•</span>
            <span class="meta-count" id="pl-song-count">${s.length} songs</span>
          </div>
        </div>
      </div>

      <!-- Playlist Action Controls -->
      <div class="artist-actions-row">
        <button id="pl-btn-play" class="btn-play-pause" ${s.length===0?'disabled style="opacity: 0.5; cursor: not-allowed;"':""} aria-label="Play Playlist">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <button id="pl-btn-rename" class="btn-icon" aria-label="Rename Playlist">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
        </button>
        <button id="pl-btn-delete" class="btn-icon" aria-label="Delete Playlist">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
        </button>
      </div>

      <!-- Playlist Tracks Table -->
      <div class="songs-table-list" id="pl-songs-list">
        ${s.length===0?`
          <div class="search-empty-state">
            <p>This playlist is empty. Add songs from the recommendations section below.</p>
          </div>
        `:s.map((i,l)=>`
          <div class="track-row" data-song-id="${i.id}" draggable="true">
            <span class="track-index">${l+1}</span>
            <img src="${i.cover}" alt="${i.title}" class="track-cover" loading="lazy">
            <div class="track-info">
              <div class="track-title truncate">${i.title}</div>
              <div class="track-artist truncate">${i.artist} • ${i.album}</div>
            </div>
            
            <!-- Remove track button -->
            <button class="btn-icon btn-remove-track" data-song-id="${i.id}" aria-label="Remove track from playlist">
              <svg viewBox="0 0 24 24" width="16" height="16"><path d="M19 13H5v-2h14v2z"/></svg>
            </button>

            <span class="track-duration">${M(i.duration)}</span>
            <button class="track-row-play btn-icon" aria-label="Play track">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        `).join("")}
      </div>

      <!-- Recommendations: Add Songs block -->
      ${n.length>0?`
        <section class="home-section" style="margin-top: var(--space-xl)">
          <h2 class="section-title">Recommended Tracks</h2>
          <div class="quick-picks-list">
            ${n.map(i=>`
              <div class="track-row" data-song-id="${i.id}">
                <img src="${i.cover}" alt="${i.title}" class="track-cover" loading="lazy">
                <div class="track-info">
                  <div class="track-title truncate">${i.title}</div>
                  <div class="track-artist truncate">${i.artist} • ${i.album}</div>
                </div>
                <button class="btn-primary btn-add-recommended" data-song-id="${i.id}" style="padding: 6px 14px; font-size: 0.8rem;">
                  Add
                </button>
              </div>
            `).join("")}
          </div>
        </section>
      `:""}

    </div>
  `,_t(e,a,s)}function _t(t,e,a){t.querySelectorAll(".track-row, .track-row-play").forEach(l=>{l.addEventListener("click",c=>{if(c.target.closest(".btn-remove-track")||c.target.closest(".btn-add-recommended")||c.target.closest("button")&&!c.target.closest(".track-row-play"))return;const m=l.closest("[data-song-id]").dataset.songId;document.dispatchEvent(new CustomEvent("player:play-track",{detail:{songId:m}}))})});const s=t.querySelector("#pl-btn-play");s&&a.length>0&&s.addEventListener("click",()=>{document.dispatchEvent(new CustomEvent("player:play-songs-list",{detail:{songs:a,title:e.title}}))});const n=t.querySelector("#pl-btn-rename");n&&n.addEventListener("click",()=>{const l=prompt("Enter a new playlist name:",e.title);if(l&&l.trim().length>0){e.title=l.trim();const c=prompt("Enter a description:",e.description);c!==null&&(e.description=c.trim()),p.savePlaylists(r.userPlaylists),document.dispatchEvent(new CustomEvent("state:playlists-updated")),C(e.id),f("Playlist updated")}});const i=t.querySelector("#pl-btn-delete");i&&i.addEventListener("click",()=>{confirm(`Are you sure you want to delete "${e.title}"?`)&&(r.userPlaylists=r.userPlaylists.filter(l=>l.id!==e.id),p.savePlaylists(r.userPlaylists),document.dispatchEvent(new CustomEvent("state:playlists-updated")),f("Playlist deleted"),$.goTo("#home"))}),t.querySelectorAll(".btn-remove-track").forEach(l=>{l.addEventListener("click",c=>{c.stopPropagation();const m=l.dataset.songId;e.songIds=e.songIds.filter(d=>d!==m),p.savePlaylists(r.userPlaylists),C(e.id),f("Removed song from playlist")})}),t.querySelectorAll(".btn-add-recommended").forEach(l=>{l.addEventListener("click",c=>{c.stopPropagation();const m=l.dataset.songId;e.songIds.push(m),p.savePlaylists(r.userPlaylists),C(e.id),f("Added song to playlist")})}),Yt(t,e)}function Yt(t,e){const a=t.querySelector("#pl-songs-list");if(!a)return;const s=a.querySelectorAll('.track-row[draggable="true"]');let n=null;s.forEach(i=>{i.addEventListener("dragstart",l=>{n=i,l.dataTransfer.effectAllowed="move",l.dataTransfer.setData("text/html",i.outerHTML),i.style.opacity="0.4",i.classList.add("drag-active")}),i.addEventListener("dragover",l=>(l.preventDefault(),l.dataTransfer.dropEffect="move",!1)),i.addEventListener("dragenter",()=>{i.classList.add("over")}),i.addEventListener("dragleave",()=>{i.classList.remove("over")}),i.addEventListener("drop",l=>{if(l.stopPropagation(),l.preventDefault(),n!==i){const c=n.dataset.songId,m=i.dataset.songId,d=e.songIds.indexOf(c),g=e.songIds.indexOf(m);d>-1&&g>-1&&(e.songIds.splice(d,1),e.songIds.splice(g,0,c),p.savePlaylists(r.userPlaylists),C(e.id),f("Reordered playlist"))}return!1}),i.addEventListener("dragend",()=>{i.style.opacity="1",i.classList.remove("drag-active"),s.forEach(l=>l.classList.remove("over"))})})}document.addEventListener("app:ready",()=>{document.addEventListener("favorites:toggle",t=>{Tt(t.detail.songId)}),document.addEventListener("router:changed",t=>{t.detail.route==="favorites"&&rt()})});function Tt(t){const e=r.favorites.indexOf(t);let a=!1;e>-1?(r.favorites.splice(e,1),f("Removed from Liked Songs")):(r.favorites.push(t),a=!0,f("Added to Liked Songs")),p.saveFavorites(r.favorites),Bt(a),Qt(t,a),r.currentView==="favorites"&&rt(),r.currentView==="library"&&document.dispatchEvent(new CustomEvent("state:playlists-updated"))}function Qt(t,e){document.querySelectorAll(`.track-row[data-song-id="${t}"] .btn-heart`).forEach(a=>{a.classList.toggle("active",e)})}function rt(){const t=document.getElementById("view-favorites");if(!t)return;const e=r.favorites.map(a=>r.songs.find(s=>s.id===a)).filter(Boolean);if(e.length===0){Jt(t);return}t.innerHTML=`
    <div class="favorites-container">
      
      <!-- Gradient Header Banner -->
      <div class="favorites-header-banner">
        <div class="favorites-banner-artwork">
          <svg viewBox="0 0 24 24" width="60" height="60" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </div>
        <div class="favorites-banner-text">
          <span class="banner-tag">Playlist</span>
          <h1 class="banner-title">Liked Songs</h1>
          <div class="banner-meta">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="Profile" class="meta-avatar">
            <span class="meta-username">User</span>
            <span class="meta-dot">•</span>
            <span class="meta-count">${e.length} songs</span>
          </div>
        </div>
      </div>

      <!-- Play Action Controls -->
      <div class="artist-actions-row">
        <button id="favorites-btn-play" class="btn-play-pause" aria-label="Play Liked Songs">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>

      <!-- Songs Table View -->
      <div class="songs-table-list">
        ${e.map((a,s)=>`
          <div class="track-row" data-song-id="${a.id}">
            <span class="track-index">${s+1}</span>
            <img src="${a.cover}" alt="${a.title}" class="track-cover" loading="lazy">
            <div class="track-info">
              <div class="track-title truncate">${a.title}</div>
              <div class="track-artist truncate">${a.artist} • ${a.album}</div>
            </div>
            
            <button class="btn-icon btn-heart active" data-song-id="${a.id}" aria-label="Unlike track">
              <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="var(--color-accent)" stroke="var(--color-accent)" stroke-width="2"/></svg>
            </button>

            <span class="track-duration">${M(a.duration)}</span>
            <button class="track-row-play btn-icon" aria-label="Play track">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        `).join("")}
      </div>

    </div>
  `,Xt(t,e)}function Xt(t,e){t.querySelectorAll(".track-row, .track-row-play").forEach(s=>{s.addEventListener("click",n=>{if(n.target.closest(".btn-heart")||n.target.closest("button")&&!n.target.closest(".track-row-play"))return;const i=s.closest("[data-song-id]").dataset.songId;document.dispatchEvent(new CustomEvent("player:play-track",{detail:{songId:i}}))})});const a=t.querySelector("#favorites-btn-play");a&&a.addEventListener("click",()=>{document.dispatchEvent(new CustomEvent("player:play-songs-list",{detail:{songs:e,title:"Liked Songs"}}))}),t.querySelectorAll(".btn-heart").forEach(s=>{s.addEventListener("click",n=>{n.stopPropagation();const i=s.dataset.songId;Tt(i)})})}function Jt(t){t.innerHTML=`
    <div class="search-empty-state">
      <div class="empty-state-graphic">
        <svg viewBox="0 0 24 24" width="72" height="72" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" opacity="0.1"/>
        </svg>
      </div>
      <h2>Songs you like will appear here</h2>
      <p>Save tracks to your favorites by tapping the heart icon on any album cover or row item.</p>
      <button id="favorites-btn-find" class="btn-primary">Find Music</button>
    </div>
  `,t.querySelector("#favorites-btn-find").addEventListener("click",()=>{$.goTo("#search")})}let N=null;document.addEventListener("app:ready",()=>{N=document.getElementById("sidebar-playlists-list"),mt(),document.addEventListener("router:changed",t=>{const{route:e,id:a}=t.detail;switch(r.currentView=e,r.currentViewId=a,e){case"home":pt();break;case"library":gt();break;case"artist":te(a);break;case"playlist":C(a);break;case"favorites":rt();break}}),document.addEventListener("state:playlists-updated",()=>{mt(),r.currentView==="library"&&gt()}),document.addEventListener("mood:changed",()=>{r.currentView==="home"&&pt()})});function mt(){N&&(N.innerHTML="",r.userPlaylists.forEach(t=>{const e=document.createElement("li");e.innerHTML=`
      <a href="#playlist-${t.id}" class="playlist-link ${r.currentView==="playlist"&&r.currentViewId===t.id?"active":""}" data-id="${t.id}">
        ${t.title}
      </a>
    `,N.appendChild(e)}))}function Kt(){const t=new Date().getHours();return t<12?"Good Morning":t<18?"Good Afternoon":"Good Evening"}function pt(){const t=document.getElementById("view-home");if(!t)return;const e=Kt(),s=(o=>o.charAt(0).toUpperCase()+o.slice(1))(r.activeMood),n=[...r.songs].sort((o,qt)=>{const lt=o.moods.includes(s),ot=qt.moods.includes(s);return lt&&!ot?-1:!lt&&ot?1:0}),i=n.slice(0,6),l=n.filter(o=>o.language==="Telugu").slice(0,6),c=n.filter(o=>o.language==="Hindi").slice(0,6),m=n.filter(o=>o.language==="English").slice(0,6),d=[],g=new Set;for(const o of n)g.has(o.album)||(g.add(o.album),d.push(o));const T=d.slice(0,6),x=r.artists.slice(0,6);t.innerHTML=`
    <div class="home-container">
      <h1 class="page-title">${e}</h1>
      
      <!-- Recently Played Row Grid (Spotify Style) -->
      <section class="home-section">
        <h2 class="section-title">Recently Played</h2>
        <div class="card-grid cols-6">
          ${i.map(o=>`
            <div class="card-item" data-type="album" data-song-id="${o.id}">
              <div class="card-artwork-wrapper">
                <img src="${o.cover}" alt="${o.album}" loading="lazy">
                <button class="card-play-btn" data-song-id="${o.id}" data-type="track" aria-label="Play track">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
              <div class="card-title truncate">${o.title}</div>
              <div class="card-subtitle truncate">${o.artist}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Made For You Row -->
      <section class="home-section">
        <h2 class="section-title">Made For You</h2>
        <div class="card-grid cols-6">
          ${r.userPlaylists.map(o=>`
            <div class="card-item" data-type="playlist" data-id="${o.id}">
              <div class="card-artwork-wrapper">
                <img src="${o.cover}" alt="${o.title}" loading="lazy">
                <button class="card-play-btn" data-id="${o.id}" data-type="playlist" aria-label="Play playlist">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
              <div class="card-title truncate">${o.title}</div>
              <div class="card-subtitle truncate">${o.description}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Trending Telugu Section -->
      <section class="home-section">
        <h2 class="section-title">Trending Telugu</h2>
        <div class="card-grid cols-6">
          ${l.map(o=>`
            <div class="card-item" data-type="album" data-song-id="${o.id}">
              <div class="card-artwork-wrapper">
                <img src="${o.cover}" alt="${o.title}" loading="lazy">
                <button class="card-play-btn" data-song-id="${o.id}" data-type="track" aria-label="Play track">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
              <div class="card-title truncate">${o.title}</div>
              <div class="card-subtitle truncate">${o.artist}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Trending Hindi Section -->
      <section class="home-section">
        <h2 class="section-title">Trending Hindi</h2>
        <div class="card-grid cols-6">
          ${c.map(o=>`
            <div class="card-item" data-type="album" data-song-id="${o.id}">
              <div class="card-artwork-wrapper">
                <img src="${o.cover}" alt="${o.title}" loading="lazy">
                <button class="card-play-btn" data-song-id="${o.id}" data-type="track" aria-label="Play track">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
              <div class="card-title truncate">${o.title}</div>
              <div class="card-subtitle truncate">${o.artist}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Trending English Section -->
      <section class="home-section">
        <h2 class="section-title">Trending English</h2>
        <div class="card-grid cols-6">
          ${m.map(o=>`
            <div class="card-item" data-type="album" data-song-id="${o.id}">
              <div class="card-artwork-wrapper">
                <img src="${o.cover}" alt="${o.title}" loading="lazy">
                <button class="card-play-btn" data-song-id="${o.id}" data-type="track" aria-label="Play track">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
              <div class="card-title truncate">${o.title}</div>
              <div class="card-subtitle truncate">${o.artist}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Popular Albums Section -->
      <section class="home-section">
        <h2 class="section-title">Popular Albums</h2>
        <div class="card-grid cols-6">
          ${T.map(o=>`
            <div class="card-item" data-type="album" data-song-id="${o.id}">
              <div class="card-artwork-wrapper">
                <img src="${o.cover}" alt="${o.album}" loading="lazy">
                <button class="card-play-btn" data-song-id="${o.id}" data-type="track" aria-label="Play track">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
              <div class="card-title truncate">${o.album}</div>
              <div class="card-subtitle truncate">${o.artist}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Popular Artists Circular Grid -->
      <section class="home-section">
        <h2 class="section-title">Popular Artists</h2>
        <div class="card-grid cols-6">
          ${x.map(o=>`
            <div class="card-item artist-card" data-type="artist" data-id="${o.id}">
              <div class="card-artwork-wrapper artist-avatar">
                <img src="${o.avatar}" alt="${o.name}" loading="lazy">
              </div>
              <div class="card-title truncate text-center">${o.name}</div>
              <div class="card-subtitle truncate text-center">Artist</div>
            </div>
          `).join("")}
        </div>
      </section>

    </div>
  `,Zt(t)}function Zt(t){t.querySelectorAll(".card-item").forEach(e=>{e.addEventListener("click",a=>{if(a.target.closest(".card-play-btn"))return;const s=e.dataset.type,n=e.dataset.id,i=e.dataset.songId;s==="playlist"?$.goTo(`#playlist-${n}`):s==="artist"?$.goTo(`#artist-${n}`):s==="album"&&i&&document.dispatchEvent(new CustomEvent("player:play-track",{detail:{songId:i}}))})}),t.querySelectorAll(".card-play-btn, .quick-row-play, .track-row-play").forEach(e=>{e.addEventListener("click",a=>{var c;a.stopPropagation();const s=a.currentTarget,n=(c=s.closest("[data-song-id]"))==null?void 0:c.dataset.songId,i=s.dataset.id,l=s.dataset.type;n?document.dispatchEvent(new CustomEvent("player:play-track",{detail:{songId:n}})):i&&l==="playlist"&&document.dispatchEvent(new CustomEvent("player:play-playlist",{detail:{playlistId:i}}))})}),t.querySelectorAll(".quick-row-item, .track-row").forEach(e=>{e.addEventListener("click",a=>{if(a.target.closest("button"))return;const s=e.dataset.songId;s&&document.dispatchEvent(new CustomEvent("player:play-track",{detail:{songId:s}}))})})}function gt(){const t=document.getElementById("view-library");t&&(t.innerHTML=`
    <div class="library-container">
      <div class="library-header">
        <h1 class="page-title">Your Library</h1>
        <button id="lib-btn-create-playlist" class="btn-primary">+ Create Playlist</button>
      </div>

      <div class="card-grid">
        <!-- Liked Songs Playlist shortcut card -->
        <div class="card-item liked-songs-card" id="lib-liked-songs-shortcut">
          <div class="card-artwork-wrapper liked-bg">
            <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </div>
          <div class="card-title">Liked Songs</div>
          <div class="card-subtitle">${r.favorites.length} songs</div>
        </div>

        <!-- Render all playlists -->
        ${r.userPlaylists.map(e=>`
          <div class="card-item" data-type="playlist" data-id="${e.id}">
            <div class="card-artwork-wrapper">
              <img src="${e.cover}" alt="${e.title}" loading="lazy">
              <button class="card-play-btn" data-id="${e.id}" data-type="playlist" aria-label="Play playlist">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </button>
            </div>
            <div class="card-title truncate">${e.title}</div>
            <div class="card-subtitle truncate">${e.description}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `,t.querySelector("#lib-liked-songs-shortcut").addEventListener("click",()=>{$.goTo("#favorites")}),t.querySelector("#lib-btn-create-playlist").addEventListener("click",()=>{document.getElementById("btn-create-playlist").click()}),t.querySelectorAll('.card-item[data-type="playlist"]').forEach(e=>{e.addEventListener("click",s=>{if(s.target.closest(".card-play-btn"))return;const n=e.dataset.id;$.goTo(`#playlist-${n}`)});const a=e.querySelector(".card-play-btn");a&&a.addEventListener("click",s=>{s.stopPropagation();const n=a.dataset.id;document.dispatchEvent(new CustomEvent("player:play-playlist",{detail:{playlistId:n}}))})}))}function te(t){const e=document.getElementById("view-artist");if(!e)return;const a=r.artists.find(i=>i.id===t);if(!a){e.innerHTML='<h2 class="section-title">Artist not found.</h2>';return}const s=r.songs.filter(i=>i.artistId===a.id);e.innerHTML=`
    <div class="artist-header-banner" style="background-image: linear-gradient(rgba(0,0,0,0.1), #08080a), url('${a.avatar}')">
      <div class="artist-banner-text">
        <span class="verified-badge">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="var(--color-accent)"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          Verified Artist
        </span>
        <h1 class="artist-banner-name">${a.name}</h1>
        <p class="artist-banner-bio">${a.bio}</p>
      </div>
    </div>

    <div class="artist-content-body">
      <div class="artist-actions-row">
        <button id="artist-btn-play-all" class="btn-play-pause" aria-label="Play all songs">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <span class="artist-metadata-count">${s.length} tracks available</span>
      </div>

      <section class="artist-songs-section">
        <h2 class="section-title">Popular Tracks</h2>
        <div class="songs-table-list">
          ${s.map((i,l)=>`
            <div class="track-row" data-song-id="${i.id}">
              <span class="track-index">${l+1}</span>
              <img src="${i.cover}" alt="${i.title}" class="track-cover" loading="lazy">
              <div class="track-info">
                <div class="track-title truncate">${i.title}</div>
                <div class="track-album truncate">${i.album}</div>
              </div>
              <span class="track-duration">${M(i.duration)}</span>
              <button class="track-row-play btn-icon" aria-label="Play track">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </button>
            </div>
          `).join("")}
        </div>
      </section>
    </div>
  `,e.querySelectorAll(".track-row, .track-row-play").forEach(i=>{i.addEventListener("click",l=>{if(l.target.closest("button")&&!l.target.closest(".track-row-play"))return;const c=i.closest("[data-song-id]").dataset.songId;document.dispatchEvent(new CustomEvent("player:play-track",{detail:{songId:c}}))})});const n=e.querySelector("#artist-btn-play-all");n&&s.length>0&&n.addEventListener("click",()=>{document.dispatchEvent(new CustomEvent("player:play-songs-list",{detail:{songs:s,title:`${a.name} Radio`}}))})}const ee=[{name:"Lo-Fi Chill",color:"linear-gradient(135deg, #e65c00, #f9d423)"},{name:"Synthwave Neon",color:"linear-gradient(135deg, #8a2be2, #00ffd1)"},{name:"Deep Focus",color:"linear-gradient(135deg, #134e5e, #71b280)"},{name:"Workout Power",color:"linear-gradient(135deg, #f857a6, #ff5858)"},{name:"Soothing Rain",color:"linear-gradient(135deg, #4b6cb7, #182848)"},{name:"Sunrise Beats",color:"linear-gradient(135deg, #f12711, #f5af19)"}];document.addEventListener("app:ready",()=>{document.addEventListener("router:changed",t=>{t.detail.route==="search"&&ae()})});function ae(){const t=document.getElementById("view-search");if(!t)return;t.innerHTML=`
    <div class="search-container">
      <h1 class="page-title">Search</h1>
      
      <!-- Interactive debounced lookup search bar -->
      <div class="search-input-section">
        <div class="input-search-wrapper">
          <svg class="input-search-icon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input type="text" id="search-input" class="input-search" placeholder="What do you want to listen to?" autocomplete="off">
        </div>
      </div>

      <!-- Result list placeholder -->
      <div id="search-results-viewport" class="search-results-wrapper">
        <!-- Renders genres by default, query results otherwise -->
      </div>
    </div>
  `,st();const e=t.querySelector("#search-input");e&&e.addEventListener("input",zt(a=>{const s=a.target.value.trim().toLowerCase();s.length>0?xt(s):st()},250))}function st(){const t=document.getElementById("search-results-viewport");t&&(t.innerHTML=`
    <section class="search-section">
      <h2 class="section-title">Browse All Categories</h2>
      <div class="search-category-grid">
        ${ee.map(e=>`
          <div class="category-card" style="background: ${e.color}">
            <h3>${e.name}</h3>
          </div>
        `).join("")}
      </div>
    </section>
  `,t.querySelectorAll(".category-card").forEach(e=>{e.addEventListener("click",()=>{const a=e.querySelector("h3").textContent,s=a.split(" ")[0].toLowerCase(),n=document.getElementById("search-input");n&&(n.value=a,xt(s))})}))}function xt(t){const e=document.getElementById("search-results-viewport");if(!e)return;const a=r.songs.filter(n=>n.title.toLowerCase().includes(t)||n.artist.toLowerCase().includes(t)||n.album.toLowerCase().includes(t)||n.genre.toLowerCase().includes(t)),s=r.artists.filter(n=>n.name.toLowerCase().includes(t)||n.genres.some(i=>i.toLowerCase().includes(t)));if(a.length===0&&s.length===0){ie(t);return}e.innerHTML=`
    <div class="results-container">
      
      <!-- Songs matches -->
      ${a.length>0?`
        <section class="results-section">
          <h2 class="section-title">Tracks</h2>
          <div class="songs-table-list">
            ${a.map((n,i)=>`
              <div class="track-row" data-song-id="${n.id}">
                <span class="track-index">${i+1}</span>
                <img src="${n.cover}" alt="${n.title}" class="track-cover" loading="lazy">
                <div class="track-info">
                  <div class="track-title truncate">${n.title}</div>
                  <div class="track-artist truncate">${n.artist} • ${n.album}</div>
                </div>
                <span class="track-duration">${M(n.duration)}</span>
                <button class="track-row-play btn-icon" aria-label="Play track">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
            `).join("")}
          </div>
        </section>
      `:""}

      <!-- Artists matches -->
      ${s.length>0?`
        <section class="results-section">
          <h2 class="section-title">Artists</h2>
          <div class="card-grid cols-6">
            ${s.map(n=>`
              <div class="card-item artist-card" data-type="artist" data-id="${n.id}">
                <div class="card-artwork-wrapper artist-avatar">
                  <img src="${n.avatar}" alt="${n.name}" loading="lazy">
                </div>
                <div class="card-title truncate text-center">${n.name}</div>
                <div class="card-subtitle truncate text-center">Artist</div>
              </div>
            `).join("")}
          </div>
        </section>
      `:""}

    </div>
  `,se(e)}function se(t){t.querySelectorAll(".track-row, .track-row-play").forEach(e=>{e.addEventListener("click",a=>{if(a.target.closest("button")&&!a.target.closest(".track-row-play"))return;const s=e.closest("[data-song-id]").dataset.songId;document.dispatchEvent(new CustomEvent("player:play-track",{detail:{songId:s}}))})}),t.querySelectorAll('.card-item[data-type="artist"]').forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.id;$.goTo(`#artist-${a}`)})})}function ie(t){const e=document.getElementById("search-results-viewport");e&&(e.innerHTML=`
    <div class="search-empty-state">
      <div class="empty-state-graphic">
        <svg viewBox="0 0 24 24" width="72" height="72" fill="currentColor">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" opacity="0.3"/>
          <path d="M12 9c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="var(--color-accent)"/>
        </svg>
      </div>
      <h2>No results found for "${t}"</h2>
      <p>Please double-check your spelling, search for another track, album, artist, or try a category below.</p>
      <button id="search-btn-clear" class="btn-primary">Browse Categories</button>
    </div>
  `,e.querySelector("#search-btn-clear").addEventListener("click",()=>{const a=document.getElementById("search-input");a&&(a.value=""),st()}))}document.addEventListener("app:ready",()=>{const t=document.getElementById("right-queue-list"),e=document.getElementById("detail-description");ht(t,e),document.addEventListener("queue:changed",()=>{ht(t,e)})});function ht(t,e){if(!t)return;t.innerHTML="";const a=r.queue[r.currentTrackIndex];if(a&&e){const n=r.artists.find(i=>i.id===a.artistId);e.textContent=n?n.bio:`Album: ${a.album} | Genre: ${a.genre}`}const s=r.queue.slice(r.currentTrackIndex+1);if(s.length===0){t.innerHTML=`
      <div class="queue-empty-state">
        <span>No upcoming songs in queue.</span>
      </div>
    `;return}s.forEach((n,i)=>{const l=r.currentTrackIndex+1+i,c=document.createElement("li");c.className="queue-item",c.dataset.index=l,c.innerHTML=`
      <img src="${n.cover}" alt="${n.title}" class="queue-cover" loading="lazy">
      <div class="queue-item-details">
        <div class="queue-item-title truncate">${n.title}</div>
        <div class="queue-item-artist truncate">${n.artist}</div>
      </div>
      <button class="queue-item-remove btn-icon" data-index="${l}" aria-label="Remove from queue">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
        </svg>
      </button>
    `,c.addEventListener("click",d=>{if(d.target.closest(".queue-item-remove"))return;r.currentTrackIndex=l;const g=r.queue[l];document.dispatchEvent(new CustomEvent("player:play-track",{detail:{songId:g.id}}))});const m=c.querySelector(".queue-item-remove");m.addEventListener("click",d=>{d.stopPropagation();const g=parseInt(m.dataset.index);r.queue.splice(g,1),document.dispatchEvent(new CustomEvent("queue:changed"))}),t.appendChild(c)})}let y=null,v=null,z=null,q=!1;const ft={night:{start:"#8a2be2",end:"#00ffd1",shadow:"rgba(0, 255, 209, 0.5)"},rain:{start:"#00838f",end:"#64b5f6",shadow:"rgba(100, 181, 246, 0.4)"},focus:{start:"#2e7d32",end:"#a5d6a7",shadow:"rgba(165, 214, 167, 0.3)"},sunrise:{start:"#b71c1c",end:"#ffb74d",shadow:"rgba(255, 183, 77, 0.4)"},workout:{start:"#d500f9",end:"#f50057",shadow:"rgba(245, 0, 87, 0.5)"}};document.addEventListener("app:ready",()=>{if(y=document.getElementById("ambient-canvas"),!y)return;v=y.getContext("2d"),yt(),window.addEventListener("resize",yt);const t=document.getElementById("player-btn-visualizer");t&&(q=!0,t.classList.add("active"),bt(),t.addEventListener("click",()=>{q=!q,t.classList.toggle("active",q),q?bt():ne()}))});function yt(){y&&(y.width=window.innerWidth,y.height=window.innerHeight)}function bt(){z||At()}function ne(){z&&(cancelAnimationFrame(z),z=null),v&&y&&v.clearRect(0,0,y.width,y.height)}function At(){if(z=requestAnimationFrame(At),!v||!y)return;const t=y.width,e=y.height;v.fillStyle="rgba(8, 8, 10, 0.2)",v.fillRect(0,0,t,e);let a=128,s=new Uint8Array(a),n=!1;try{const i=It();i&&(i.getByteFrequencyData(s),n=r.isPlaying)}catch{}if(!n)for(let i=0;i<a;i++)s[i]=0;re(s,a,t,e)}function re(t,e,a,s){const n=r.activeMood||"night",i=ft[n]||ft.night;n==="workout"?wt(t,e,a,s,i):n==="rain"?oe(t,e,a,s,i):n==="focus"?Et(t,e,a,s,i,.4):n==="sunrise"?le(t,e,a,s,i):(wt(t,e,a,s,i),Et(t,e,a,s,i,1))}function wt(t,e,a,s,n){const i=a/e*2.5;let l,c=0;for(let m=0;m<e;m++){const d=t[m];l=d/255*(s*.45);const g=v.createLinearGradient(c,s,c,s-l);g.addColorStop(0,n.start),g.addColorStop(1,n.end),v.fillStyle=g,v.shadowBlur=d>100?15:0,v.shadowColor=n.shadow,v.fillRect(c,s-l,i-4,l),c+=i}v.shadowBlur=0}function Et(t,e,a,s,n,i){const l=a/2,c=s/2;let m=0;for(let o=0;o<10;o++)m+=t[o];const d=m/10,T=Math.min(a,s)*.15+d/255*80*i,x=v.createRadialGradient(l,c,T*.5,l,c,T*1.5);x.addColorStop(0,n.start),x.addColorStop(1,"transparent"),v.fillStyle=x,v.beginPath(),v.arc(l,c,T*1.5,0,Math.PI*2),v.fill()}function le(t,e,a,s,n){v.beginPath(),v.lineWidth=4;const i=v.createLinearGradient(0,0,a,0);i.addColorStop(0,n.start),i.addColorStop(1,n.end),v.strokeStyle=i,v.shadowBlur=20,v.shadowColor=n.shadow;const l=a/e;let c=0;for(let m=0;m<e;m++){const d=t[m],g=s/2+Math.sin(m*.1+Date.now()*.002)*(d/255)*150;m===0?v.moveTo(c,g):v.lineTo(c,g),c+=l}v.lineTo(a,s/2),v.stroke(),v.shadowBlur=0}function oe(t,e,a,s,n){let i=0;for(let c=30;c<50;c++)i+=t[c];const l=i/20;if(l>60){v.strokeStyle=n.end,v.lineWidth=1,v.shadowBlur=8,v.shadowColor=n.shadow;const c=Math.min(5,Math.floor(l/30));for(let m=0;m<c;m++){const d=l/255*(a*.3)*(m+1)*.5;v.beginPath(),v.arc(a/2,s/2,d,0,Math.PI*2),v.stroke()}v.shadowBlur=0}}document.addEventListener("app:ready",()=>{const t=document.querySelectorAll(".mood-btn");t.forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.mood;a&&a!==r.activeMood&&ce(a,t)})})});function ce(t,e){console.log(`MoodSpace switching theme to: ${t}`),r.activeMood=t,p.saveMood(t),document.body.className="",document.body.classList.add(`theme-${t}`),e.forEach(s=>{s.classList.toggle("active",s.dataset.mood===t)}),f(`MoodSpace: ${(s=>s.charAt(0).toUpperCase()+s.slice(1))(t)} theme activated`),document.dispatchEvent(new CustomEvent("mood:changed",{detail:{mood:t}}))}const r={songs:[],artists:[],playlists:[],userPlaylists:[],favorites:[],queue:[],currentTrackIndex:-1,isPlaying:!1,activeMood:"night",currentView:"home",currentViewId:null};async function de(){console.log("BeatFlow Orchestrator bootstrapping...");try{const[t,e,a]=await Promise.all([fetch("/data/songs.json"),fetch("/data/artists.json"),fetch("/data/playlists.json")]);r.songs=await t.json(),r.artists=await e.json(),r.playlists=await a.json(),r.favorites=p.getFavorites(),r.activeMood=p.getMood(),document.body.className=`theme-${r.activeMood}`;const s=document.querySelector(`.mood-btn[data-mood="${r.activeMood}"]`);s&&s.classList.add("active");const n=p.getPlaylists();n.length>0?r.userPlaylists=n:(r.userPlaylists=r.playlists.map(l=>({...l,id:`user-${l.id}`})),p.savePlaylists(r.userPlaylists)),ue(),ve(),document.dispatchEvent(new CustomEvent("app:ready"));const i=new $;window.appRouter=i,console.log("BeatFlow system is ready. State initialized.")}catch(t){console.error("Critical error starting BeatFlow: ",t),f("Failed to initialize system metadata.","error")}}function ue(){const t=document.getElementById("app-shell"),e=document.getElementById("btn-close-right"),a=document.getElementById("player-btn-queue-toggle");if(t&&e&&a){const s=()=>{t.classList.toggle("right-collapsed"),a.classList.toggle("active",!t.classList.contains("right-collapsed"))};e.addEventListener("click",s),a.addEventListener("click",s)}}function ve(){const t=document.getElementById("btn-history-back"),e=document.getElementById("btn-history-forward");t&&t.addEventListener("click",()=>window.history.back()),e&&e.addEventListener("click",()=>window.history.forward())}document.addEventListener("DOMContentLoaded",de);window.addEventListener("error",t=>{if(t.target&&t.target.tagName==="IMG"){const e=t.target.src;e&&!e.includes("/images/fallback.png")&&!t.target.dataset.fallbackTried&&(t.target.dataset.fallbackTried="true",t.target.src="/images/fallback.png")}},!0);

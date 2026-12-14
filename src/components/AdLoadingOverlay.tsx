import React from 'react';
import {StyleSheet, View, useWindowDimensions} from 'react-native';
import WebView from 'react-native-webview';

const LOADING_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>
<meta name="color-scheme" content="dark"/>
<title>Xcloud Loading</title>
<script src="https://cdn.tailwindcss.com"></script>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>
<style>
:root{--bg-dark:#0e1412;--neon-green:#72ef1a;--neon-bright:#98ff38}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden;background:var(--bg-dark);font-family:'Segoe UI','Inter',sans-serif;color:#fff;user-select:none}
.xcloud-bg{background:radial-gradient(circle at 46% 45%,#192b24 0%,#111916 44%,#0b100e 100%);position:relative;width:100vw;height:100vh;overflow:hidden}
.noise-overlay{position:absolute;inset:0;opacity:.035;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.thruster-ambient-halo{position:absolute;width:44vw;max-width:560px;aspect-ratio:1;left:34%;top:43%;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(114,239,26,.24),rgba(74,180,20,.08) 42%,transparent 70%);border-radius:50%;animation:haloPulse 2.8s ease-in-out infinite}
@keyframes haloPulse{0%,100%{transform:translate(-50%,-50%) scale(.96);opacity:.85}50%{transform:translate(-50%,-50%) scale(1.06);opacity:1}}
.ship-flight-wrapper{animation:shipHover 3.4s ease-in-out infinite;transform-origin:center;will-change:transform}
@keyframes shipHover{0%,100%{transform:translate(0,0) rotate(0)}25%{transform:translate(5px,-6px) rotate(-.5deg)}50%{transform:translate(-3px,-1px) rotate(.3deg)}75%{transform:translate(4px,5px) rotate(.45deg)}}
.ship-micro-vibe{animation:microVibe .14s linear infinite}
@keyframes microVibe{0%,100%{transform:translate(0,0)}25%{transform:translate(.4px,-.35px)}50%{transform:translate(-.3px,.4px)}75%{transform:translate(.35px,.25px)}}
.exhaust-core{animation:exhaustFlicker .18s ease-in-out infinite alternate;transform-origin:right center}
.exhaust-beam{animation:beamPulse 1.6s ease-in-out infinite alternate;transform-origin:right center}
.wing-trail{animation:wingTrailFlow 2.1s ease-in-out infinite alternate;transform-origin:right center}
.wing-trail-delayed{animation:wingTrailFlow 2.5s ease-in-out .6s infinite alternate;transform-origin:right center}
@keyframes exhaustFlicker{from{opacity:.88;transform:scale(.985,.96)}to{opacity:1;transform:scale(1.02,1.05)}}
@keyframes beamPulse{from{opacity:.72;transform:scaleX(.96)}to{opacity:.96;transform:scaleX(1.03)}}
@keyframes wingTrailFlow{from{opacity:.35;transform:scaleX(.92)}to{opacity:.68;transform:scaleX(1.04)}}
.speed-streak{position:absolute;height:1.5px;border-radius:999px;background:linear-gradient(90deg,transparent,rgba(114,239,26,.32) 50%,rgba(180,255,120,.55));pointer-events:none;animation:streakPass linear infinite}
@keyframes streakPass{0%{transform:translateX(115vw);opacity:0}15%,85%{opacity:1}100%{transform:translateX(-35vw);opacity:0}}
.dot-1{animation:dotFade 1.5s infinite 0s}.dot-2{animation:dotFade 1.5s infinite .25s}.dot-3{animation:dotFade 1.5s infinite .5s}
@keyframes dotFade{0%,20%,80%,100%{opacity:.2}50%{opacity:1}}
.fade-in-ui{animation:uiAppear .9s cubic-bezier(.16,1,.3,1) forwards}
@keyframes uiAppear{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
</style>
</head>
<body>
<main class="xcloud-bg flex flex-col items-center justify-center px-6">
<div class="noise-overlay"></div>
<div id="speed-streaks-layer" class="absolute inset-0 overflow-hidden pointer-events-none"></div>
<div class="thruster-ambient-halo"></div>
<div class="relative w-full max-w-5xl flex items-center justify-center">
<div class="ship-flight-wrapper w-full flex justify-center">
<svg viewBox="0 0 1100 460" class="w-[88%] sm:w-[82%] max-w-[860px] max-h-[58vh] h-auto overflow-visible drop-shadow-[0_0_24px_rgba(114,239,26,0.16)]" role="img" aria-label="Nave espacial do Xbox Cloud Gaming">
<defs>
<linearGradient id="mainThrusterGrad" x1="100%" y1="50%" x2="0%" y2="50%"><stop offset="0%" stop-color="#b4ff66" stop-opacity=".98"/><stop offset="14%" stop-color="#72ef1a" stop-opacity=".82"/><stop offset="48%" stop-color="#48b824" stop-opacity=".34"/><stop offset="100%" stop-color="#193824" stop-opacity="0"/></linearGradient>
<linearGradient id="wideThrusterGrad" x1="100%" y1="50%" x2="0%" y2="50%"><stop offset="0%" stop-color="#72ef1a" stop-opacity=".45"/><stop offset="35%" stop-color="#3fa328" stop-opacity=".16"/><stop offset="100%" stop-color="#14291f" stop-opacity="0"/></linearGradient>
<linearGradient id="wingTrailGrad" x1="100%" y1="50%" x2="0%" y2="50%"><stop offset="0%" stop-color="#72ef1a" stop-opacity=".52"/><stop offset="35%" stop-color="#4ab52a" stop-opacity=".22"/><stop offset="100%" stop-color="#152b21" stop-opacity="0"/></linearGradient>
<linearGradient id="neonTopGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#84f728"/><stop offset="60%" stop-color="#6ce217"/><stop offset="100%" stop-color="#58c710"/></linearGradient>
<linearGradient id="darkHullGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#1c382e"/><stop offset="55%" stop-color="#13251f"/><stop offset="100%" stop-color="#0e1c17"/></linearGradient>
<linearGradient id="bottomWingGrad" x1="20%" y1="0%" x2="80%" y2="100%"><stop offset="0%" stop-color="#224538"/><stop offset="55%" stop-color="#142821"/><stop offset="100%" stop-color="#0f1e19"/></linearGradient>
<filter id="engineGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="trailBlur" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs>
<g class="trails-group">
<rect x="-240" y="72" width="665" height="6" rx="3" fill="url(#wingTrailGrad)" filter="url(#trailBlur)" class="wing-trail"/>
<rect x="-180" y="112" width="680" height="4.5" rx="2.25" fill="url(#wingTrailGrad)" filter="url(#trailBlur)" class="wing-trail-delayed"/>
<polygon points="415,192 415,268 -280,282 -280,178" fill="url(#wideThrusterGrad)" filter="url(#trailBlur)" class="exhaust-beam"/>
<polygon points="415,212 415,248 -280,256 -280,204" fill="url(#mainThrusterGrad)" class="exhaust-beam"/>
<ellipse cx="392" cy="230" rx="48" ry="15" fill="url(#mainThrusterGrad)" filter="url(#engineGlow)" class="exhaust-core"/>
<rect x="-160" y="343" width="660" height="4.5" rx="2.25" fill="url(#wingTrailGrad)" filter="url(#trailBlur)" class="wing-trail-delayed"/>
<rect x="-240" y="381" width="665" height="6" rx="3" fill="url(#wingTrailGrad)" filter="url(#trailBlur)" class="wing-trail"/>
</g>
<g class="ship-micro-vibe" stroke="#78f51e" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
<g><polygon points="488,162 522,115 544,115 516,174" fill="#224a38"/><path d="M492,111 L546,109 C551,109 553,113 550,117 L544,121 L493,121 C489,121 488,113 492,111 Z" fill="url(#neonTopGrad)"/><ellipse cx="547" cy="115" rx="3.2" ry="5.5" fill="#13251f"/></g>
<g><polygon points="488,298 522,345 544,345 516,286" fill="#13261f"/><path d="M492,349 L546,351 C551,351 553,347 550,343 L544,339 L493,339 C489,339 488,347 492,349 Z" fill="url(#neonTopGrad)"/><ellipse cx="547" cy="345" rx="3.2" ry="5.5" fill="#13251f"/></g>
<g><ellipse cx="416" cy="230" rx="13" ry="32" fill="#78f51e" filter="url(#engineGlow)"/><ellipse cx="415" cy="230" rx="8.5" ry="23" fill="#b8ff6b" stroke="none"/><path d="M416,198 L445,193 L445,267 L416,262 C423,245 423,215 416,198 Z" fill="#29593e"/><path d="M416,198 L445,193 L445,214 L420,217 C419,210 418,203 416,198 Z" fill="#5fd117" stroke="none"/><path d="M416,198 L445,193 L445,267 L416,262 C423,245 423,215 416,198 Z" fill="none"/><rect x="445" y="206" width="14" height="48" rx="2" fill="#234737"/></g>
<g><polygon points="443,196 416,80 464,80 536,184" fill="url(#neonTopGrad)"/><path d="M402,74 C402,69 415,65 442,65 L474,65 C479,65 481,71 478,78 L474,84 L405,84 C401,84 400,78 402,74 Z" fill="url(#neonTopGrad)"/><ellipse cx="475" cy="74.5" rx="4.2" ry="8.5" transform="rotate(-12 475 74.5)" fill="#142921"/><path d="M443,182 L566,182 C574,182 580,188 584,196 L586,204 L445,204 Z" fill="url(#neonTopGrad)"/><polygon points="566,182 584,196 575,204 558,192" fill="#4db812"/></g>
<g><polygon points="443,264 416,380 464,380 536,276" fill="url(#bottomWingGrad)"/><path d="M402,386 C402,391 415,395 442,395 L474,395 C479,395 481,389 478,382 L474,376 L405,376 C401,376 400,382 402,386 Z" fill="#162b23"/><path d="M405,376 L474,376 L477,381 L403,381 Z" fill="#6ce217" stroke="none"/><path d="M402,386 C402,391 415,395 442,395 L474,395 C479,395 481,389 478,382 L474,376 L405,376 C401,376 400,382 402,386 Z" fill="none"/><ellipse cx="475" cy="385.5" rx="4.2" ry="8.5" transform="rotate(12 475 385.5)" fill="#0e1a16"/><path d="M443,278 L566,278 C574,278 580,272 584,264 L586,256 L445,256 Z" fill="url(#darkHullGrad)"/><ellipse cx="580" cy="267" rx="5" ry="9" transform="rotate(22 580 267)" fill="#10201a"/></g>
<polygon points="748,203 736,182 758,186 774,207" fill="url(#neonTopGrad)"/><polygon points="748,257 736,278 758,274 774,253" fill="#152922"/>
<g><path d="M459,204 L744,204 C775,204 812,212 848,225 L848,228 L459,228 Z" fill="url(#neonTopGrad)"/><path d="M459,232 L848,232 L848,235 C812,248 775,256 744,256 L459,256 Z" fill="url(#darkHullGrad)"/><rect x="459" y="228" width="389" height="4.2" fill="#12221c"/><rect x="622" y="218" width="134" height="24" rx="6" fill="#13241e"/><path d="M760,213 L786,225 L786,235 L760,247 L769,230 Z" fill="#162b23"/><polygon points="795,213 848,225 848,228 790,228" fill="url(#neonTopGrad)"/><polygon points="795,247 848,235 848,232 790,232" fill="#152922"/></g>
</g>
</svg>
</div></div>
<div class="fade-in-ui flex flex-col items-center text-center mt-1 sm:mt-2 z-10">
<h1 class="text-white text-xl sm:text-[26px] font-semibold tracking-tight leading-snug">Aguarde</h1>
<p class="text-[#a8b8b2] text-sm sm:text-[17px] font-normal mt-1 tracking-wide">Conectando<span class="dot-1">.</span><span class="dot-2">.</span><span class="dot-3">.</span></p>
</div>
</main>
<script>
(function(){
const container=document.getElementById('speed-streaks-layer');if(!container)return;
for(let i=0;i<14;i++){
const streak=document.createElement('div');streak.className='speed-streak';
const top=Math.random()*94+3,width=Math.floor(Math.random()*180)+60,duration=(Math.random()*1.3+.9).toFixed(2),delay=-(Math.random()*2.5).toFixed(2),opacity=(Math.random()*.35+.12).toFixed(2);
streak.style.top=top+'%';streak.style.width=width+'px';streak.style.animationDuration=duration+'s';streak.style.animationDelay=delay+'s';streak.style.opacity=opacity;container.appendChild(streak);
}
})();
</script>
</body></html>`;

export default function AdLoadingOverlay() {
  const {width,height}=useWindowDimensions();
  return (
    <View style={styles.overlay} pointerEvents="none">
      <WebView
        originWhitelist={['*']}
        source={{html:LOADING_HTML}}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        allowsInlineMediaPlayback
        setSupportMultipleWindows={false}
        style={styles.webview}
        containerStyle={styles.webviewContainer}
        scalesPageToFit={false}
      />
    </View>
  );
}

const styles=StyleSheet.create({
  overlay:{...StyleSheet.absoluteFillObject,zIndex:999,elevation:999,backgroundColor:'#0e1412'},
  webview:{flex:1,backgroundColor:'transparent'},
  webviewContainer:{flex:1,backgroundColor:'transparent'},
});

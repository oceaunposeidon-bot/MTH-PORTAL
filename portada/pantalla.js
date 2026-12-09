'use strict';
const tg=window.Telegram?.WebApp;
if(tg?.initData){
 const inset=()=>{for(const [src,key] of [['safeAreaInset','safe-area'],['contentSafeAreaInset','content-safe-area']])for(const side of ['top','bottom'])document.documentElement.style.setProperty('--tg-'+key+'-inset-'+side,(tg[src]?.[side]||0)+'px')};
 try{tg.ready();tg.expand();inset();tg.onEvent?.('safeAreaChanged',inset);tg.onEvent?.('contentSafeAreaChanged',inset)}catch(_){}
 document.querySelectorAll('[data-telegram]').forEach(link=>link.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey)return;try{if(typeof tg.openTelegramLink==='function'){tg.openTelegramLink(link.href);e.preventDefault()}}catch(_){}}));
}

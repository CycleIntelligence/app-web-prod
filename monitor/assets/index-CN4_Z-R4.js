import{a as e,t}from"./rolldown-runtime-COnpUsM8.js";import{a as n,c as r,i,l as a,n as o,o as s,r as c,s as l,t as u,u as d}from"./react-BtWBWcG2.js";import{a as f,c as p,i as m,n as h,o as g,r as _,s as v,t as y}from"./hds-lib-DTirGPhw.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var b=e(d(),1),x=a();function S(e,t){if(!t?.includes(`{username}`))return!1;let n;try{n=new URL(e)}catch{return!1}let[r,i]=t.split(`{username}`),a=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),o=RegExp(`^${a(r.toLowerCase())}[^/.@?#]+${a(i.toLowerCase())}`),s=`${n.protocol}//${n.host}${n.pathname.endsWith(`/`)?n.pathname:n.pathname+`/`}`.toLowerCase();return o.test(s)}function C(e,t){return t?.includes(`{username}`)?!S(e,t):!1}function w(e){return`${e.origin}${e.pathname}?`}var ee=[`pryvKey`,`prYvkey`,`pryvPoll`,`prYvpoll`];function te(e){let t;try{t=new URL(e)}catch{return!1}return ee.some(e=>t.searchParams.has(e))}function ne(e,t,n){try{e.setItem(t,n)}catch{}}function T(e,t){try{let n=e.getItem(t);return e.removeItem(t),n||null}catch{return null}}function re(e,t){let n=0;for(let r of e)!r.mine&&r.time>t&&n++;return n}function E(e,t){let n=0;for(let t of e)t.time>n&&(n=t.time);return n>0?n:t}var ie=`https://reg.api.datasafe.dev/service/info`,ae=`ci-monitor:serviceInfoUrl`,D=`https://account.hds.ngo`,oe=`ci-monitor:accountAppUrl`,se=e=>e.replace(/\/cmc-accept\/?$/,``).replace(/\/$/,``);async function O(){let e,t;try{let n=localStorage.getItem(ae);n&&(e=n);let r=localStorage.getItem(oe);r&&(t=se(r))}catch{}if(!e||!t)try{let n=await fetch(`settings.json`,{cache:`no-store`});if(n.ok){let r=await n.json();if(!e&&typeof r.serviceInfoUrl==`string`&&(e=r.serviceInfoUrl),typeof r.patientAppUrl==`string`&&(window.__CI_PATIENT_APP_URL__=r.patientAppUrl),!t){let e=r.accountAppUrl??r.cmcAuthUrl;typeof e==`string`&&(t=se(e))}}}catch{}return e||=ie,t||=await ue(e),t||=D,window.__HDS_SERVICE_INFO_URL__=e,window.__HDS_ACCOUNT_APP_URL__=t,y.settings.setServiceInfoURL(e),e}var ce=new Map;function le(e){let t=ce.get(e);t||(t=fetch(e).then(e=>e.ok?e.json():null).catch(()=>null),ce.set(e,t));let n=new Promise(e=>setTimeout(()=>e(null),3e3));return Promise.race([t,n])}async function ue(e){let t=await le(e);return typeof t?.account==`string`&&t.account?se(t.account):void 0}async function de(){let e=window.__HDS_SERVICE_INFO_URL__,t=e?await le(e):null;return typeof t?.api==`string`&&t.api?t.api:void 0}function fe(){return(window.__HDS_ACCOUNT_APP_URL__??D).replace(/\/$/,``)}function pe(e=`apps`,t={}){let n=new URLSearchParams({backUrl:window.location.href,backLabel:t.backLabel??`Cycle Intelligence — Monitor`});return`${fe()}/account/${e}?${n.toString()}`}function me(e){return`${fe()}/account/memberships?${new URLSearchParams({capabilityUrl:e}).toString()}`}function he(){let e=window.__CI_PATIENT_APP_URL__;if(e)return String(e).replace(/\/+$/,``);let{origin:t,pathname:n}=window.location;return n.includes(`/monitor`)?t+n.slice(0,n.indexOf(`/monitor`))+`/app`:t.replace(`-monitor.backloop.dev:3727`,`.backloop.dev:3726`)}function ge(e){return`${he()}/#/invite?capabilityUrl=${encodeURIComponent(e)}`}var _e=`ci-monitor`,ve=[{streamId:`body`,level:`read`},{streamId:`fertility`,level:`read`},{streamId:`symptom`,level:`read`},{streamId:`wellbeing`,level:`read`}],k=`cycle-intelligence-monitor`,ye=[k,m.COLLECTOR].map(e=>`${v.appScope(e)}:${_e}`),be=`https://healthdatasafe.github.io/tbouchard-cycle-intelligence/hds-app-manifest-monitor.json`,xe={en:`Cycle Intelligence — practitioner monitoring`},Se={en:`Let your practitioner view your cycle chart. Read-only — they can never change your data, and you can revoke access at any time.`},Ce={en:`I agree to share my Cycle Intelligence data (cycle, body, symptoms and wellbeing) with this practitioner, read-only. I can revoke this at any time from my account.`},we={version:1,title:xe,description:Se,consent:Ce,permissions:ve,sections:[],features:{chat:!0}};async function Te(e){return h(e,k,_e)}async function Ee(e,t){let n=await _(e,{appCode:k,scopeStreamId:await Te(e),displayName:t.displayName,requestedPermissions:ve,formSpec:we,mode:`single-use`,title:xe,description:Se,consent:Ce,features:{chat:!0},requesterMeta:{hdsApp:{manifest:be},...t.patientLabel?{extra:{patientLabel:t.patientLabel}}:{}}});return{inviteEventId:n.inviteEventId,capabilityUrl:n.capabilityUrl,patientUrl:ge(n.capabilityUrl),patientLabel:t.patientLabel,createdAt:Math.floor(Date.now()/1e3),expiresAt:n.expiresAt??void 0}}async function De(e){let[t,...n]=await Promise.all([e.apiOne(`events.get`,{streams:[`:_cmc:inbox`],types:[`consent/accept-cmc`],limit:1e3},`events`).catch(()=>[]),...ye.map(t=>e.apiOne(`events.get`,{streams:[t],types:[`consent/request-cmc`],limit:500},`events`).catch(()=>[]))]),r=n.flatMap(e=>e??[]),i=new Map;for(let e of t??[]){let t=e?.content?.inviteEventId;t&&i.set(t,e)}return r.map(e=>{let t=i.get(e.id),n=t?.content;return{inviteEventId:e.id,capabilityUrl:e.content?.capabilityUrl,patientUrl:e.content?.capabilityUrl?ge(e.content.capabilityUrl):``,patientLabel:e.content?.requesterMeta?.extra?.patientLabel,createdAt:e.created??e.time,expiresAt:e.content?.request?.expiresAt,acceptedAt:t?.time,counterparty:n?.from??n?.acceptedBy,grantApiEndpoint:n?.grantedAccess?.apiEndpoint??n?.dataGrantApiEndpoint}}).sort((e,t)=>(t.createdAt??0)-(e.createdAt??0))}function A(e){return e.acceptedAt!=null&&!!e.counterparty?.username}function Oe(e){return e.grantApiEndpoint?new p.Connection(e.grantApiEndpoint):null}function ke(e,t,n){let r=e.apiEndpoint.replace(/\/$/,``).replace(/\/\/[^@/]*@/,`//`),i=n.readToken?`?readToken=${encodeURIComponent(n.readToken)}`:``;return`${r}/events/${t}/${n.id}${i}`}function Ae(e,t,n){if(!(!n||n.length===0))return n.map(n=>({id:n.id,fileName:n.fileName??`file`,type:n.type??`application/octet-stream`,size:n.size??0,url:ke(e,t,n)}))}async function je(e){return((await e.accessInfo()).permissions??[]).find(e=>String(e.streamId).includes(`:chats:`))?.streamId??null}async function Me(e,t,n=e=>!!e){return(await e.apiOne(`events.get`,{streams:[t],types:[`message/chat-cmc`],limit:500},`events`)??[]).map(t=>({id:t.id,time:t.time,text:String(t.content?.content??``),mine:n(t.content?.from),attachments:Ae(e,t.id,t.attachments)})).sort((e,t)=>e.time-t.time)}async function Ne(e,t,n,r=``){let i={streamIds:[t],type:`message/chat-cmc`,content:{content:r.trim()||n.name}},a=new FormData;a.append(`file`,n,n.name),await e.createEventWithFormData(i,a)}async function Pe(e,t,n){let r=v.parseChatStreamId(t);if(!r)throw Error(`not a CMC chat stream: `+t);await v.sendChat(e,{scopeStreamId:r.scopeStreamId,peerSlug:r.counterpartySlug,content:n})}async function Fe(e,t){let n=Oe(e);if(!n)return 0;try{let e=await je(n);return e?re(await Me(n,e),t):0}catch{return 0}}var Ie=`app-ci-monitor`,Le=e=>`ci-notes-${e}`;async function Re(e,t){let n=Le(t);try{await e.api([{method:`streams.create`,params:{id:n,parentId:Ie,name:`Notes`}}])}catch{}return n}async function ze(e,t){try{return(await e.apiOne(`events.get`,{streams:[Le(t)],types:[`note/txt`],limit:500},`events`)??[]).map(e=>({id:e.id,time:e.time,text:String(e.content??``)})).sort((e,t)=>t.time-e.time)}catch{return[]}}async function Be(e,t,n){let r=await Re(e,t);await e.apiOne(`events.create`,{streamIds:[r],type:`note/txt`,content:n,time:Math.floor(Date.now()/1e3)},`event`)}var Ve=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),j=t(((e,t)=>{t.exports=Ve()}))(),He=`cycle-intelligence-monitor`,Ue=`app-ci-monitor`,We=`pryv-libjs-${He}`,Ge={hdsApp:{manifest:be}},Ke={name:`Cycle Intelligence Monitor`,purpose:{en:`See the cycle charts your patients share with you, read-only.`,fr:`Voir les graphiques de cycle que vos patientes partagent avec vous, en lecture seule.`,es:`Ver los gráficos de ciclo que sus pacientes comparten con usted, solo lectura.`,it:`Vedere i grafici del ciclo che le tue pazienti condividono con te, in sola lettura.`}},qe=[{streamId:Ue,defaultName:`Cycle Intelligence Monitor`,level:`manage`},{streamId:`profile`,defaultName:`Profile`,level:`manage`},{streamId:`:_cmc:apps:${k}`,defaultName:`Patient invitations`,level:`manage`},{streamId:`:_cmc:apps:hds-collector`,defaultName:`Patient invitations (before Nov 2026)`,level:`manage`},{streamId:`:_cmc:inbox`,defaultName:`Invitation responses`,level:`manage`}],Je=(0,b.createContext)(null);function Ye(){try{let e=y.pryv.Browser.CookieUtils.get(We);if(e&&e.apiEndpoint&&e.username)return e}catch{}return null}var Xe=`ci-monitor:sign-in-route`,Ze=typeof window<`u`&&te(window.location.href),Qe=null;function $e({children:e}){let[t,n]=(0,b.useState)(()=>Ye()&&!Ze?`connecting`:`idle`),[r,i]=(0,b.useState)(null),[a,o]=(0,b.useState)(``),[s,c]=(0,b.useState)(null),[l,u]=(0,b.useState)(null),d=(0,b.useRef)(null),p=(0,b.useRef)(!1),m=(0,b.useCallback)(async(e,t)=>{let r=(await f.newFromApiEndpoint(Ue,e,`Cycle Intelligence Monitor`)).connection,a=await r.accessInfo();if(a?.error)throw Error(`invalid-access-token: ${a.error.id??`revoked`}`);let s=t||a?.user?.username||``;try{await g.hookToConnection(r)}catch{}try{await Te(r)}catch(e){console.warn(`ensureCollectorScope failed:`,e)}let l=s;try{l=g.get(`displayName`)||g.get(`name`)||s}catch{}c(r),i(s),o(l),u(null),n(`connected`)},[]);(0,b.useEffect)(()=>{if(p.current)return;p.current=!0;let e=Ye();!e||Ze||(async()=>{if(C(e.apiEndpoint,await de())){console.info(`The saved session belongs to another Health Data Safe platform: signing out.`);try{y.pryv.Browser.CookieUtils.del(We)}catch{}n(`idle`);return}try{await m(e.apiEndpoint,e.username)}catch(e){console.warn(`Session restore failed:`,e);try{y.pryv.Browser.CookieUtils.del(We)}catch{}n(`idle`)}})()},[m]);let[h,_]=(0,b.useState)(!1),v=(0,b.useCallback)(async e=>{if(t===`connected`||t===`connecting`||d.current===e)return;d.current=e;let r=window.__HDS_SERVICE_INFO_URL__;if(!r){u(`Service info URL not configured`),n(`error`);return}try{let t=y.pryv.Browser.LoginButton;class i extends t{constructor(e,t){super(e,t),Qe=this}}if(await y.pryv.Browser.setupAuth({spanButtonID:e,onStateChange:async e=>{if(e.status===`ACCEPTED`){let t=e;try{n(`connecting`);let e=t.apiEndpoint;if(!e&&t.key&&(e=(await y.pryv.connectFromKey(t.key,r)).apiEndpoint),!e)throw Error(`Sign-in returned no API endpoint`);await m(e,t.username)}catch(e){u(e.message),n(`error`)}}else e.status===`ERROR`&&(u(e.message??`Authentication error`),n(`error`))},authRequest:{requestingAppId:He,requestedPermissions:qe,clientData:Ge,requesterDisplay:Ke,returnURL:w(window.location)}},r,void 0,i),Ze){let e=T(sessionStorage,Xe);e&&e!==window.location.hash&&(window.location.hash=e)}_(!0)}catch(e){u(e.message),n(`error`)}},[t,m]),x=(0,b.useCallback)(async()=>{let e=Qe;return e?.auth?(ne(sessionStorage,Xe,window.location.hash),e.onClick(),`redirected`):`not-ready`},[]),S=(0,b.useCallback)(async()=>{try{g.unhook()}catch{}try{y.pryv.Browser.CookieUtils.del(We)}catch{}d.current=null,c(null),i(null),o(``),u(null),n(`idle`),window.location.reload()},[]);return(0,j.jsx)(Je.Provider,{value:{status:t,username:r,displayName:a,connection:s,error:l,mountLoginButton:v,loginReady:h,signIn:x,logout:S},children:e})}function M(){let e=(0,b.useContext)(Je);if(!e)throw Error(`useHdsPractitioner must be used within HdsPractitionerProvider`);return e}var et=v.appScope(k),tt=`team`;function nt(e){let t=e;if(!t)return null;for(let e of[t.id,t.innerObject?.data?.id,t.innerObject?.error?.id,t.innerObject?.id,t.data?.id])if(typeof e==`string`&&e)return e;return null}function rt(e){return nt(e)===`invalid-access-token`?!0:/invalid-access-token/.test(String(e?.message??``))}function it(e,t,n=k){let r=new Set;for(let e of t)e.content?.inviteEventId&&r.add(e.content.inviteEventId);let i=[];for(let t of e){let e=t.content;if(e?.membership!==!0||e.requesterAppCode!==n)continue;let a=e.grantedAccess?.apiEndpoint,o=e.from?.username,s=e.from?.host;!a||!o||!s||!e.inviteEventId||r.has(e.inviteEventId)||i.push({inviteEventId:e.inviteEventId,acceptedAt:t.time,group:{username:o,host:s},apiEndpoint:a})}return i.sort((e,t)=>t.acceptedAt-e.acceptedAt)}function at(e,t=k){let n=v.appScope(t)+`:`;return e.filter(e=>e.streamId.startsWith(n)&&(e.level===`contribute`||e.level===`manage`)).map(e=>e.streamId).filter(e=>{let t=e.slice(n.length).split(`:`)[0];return t!==`collectors`&&t!==`chats`})}function ot(e,t=k){let n=v.appScope(t)+`:`;return e.startsWith(n)?e.slice(n.length):e}function st(e,t=k){let n=v.appScope(t),r=e.split(/[\s,]+/).map(e=>e.trim()).filter(Boolean),i=(r.length?r:[tt]).map(e=>e.startsWith(`:_cmc:apps:`)?e:`${n}:${e}`);for(let e of i){let r=ot(e,t);if(!e.startsWith(n+`:`)||r.split(`:`).some(e=>e===`chats`||e===`collectors`))throw Error(`"${r}" is not a team of Cycle Intelligence Monitor.`)}return[...new Set(i)]}function ct(e,t){let n=e.trim().toLowerCase(),r=n.indexOf(`@`),i=r>=0?n.slice(0,r):n,a=r>=0?n.slice(r+1):t;if(!/^[a-z0-9][a-z0-9-]{2,}$/.test(i))throw Error(`Enter the group's Health Data Safe username.`);if(!a)throw Error(`The group's platform is unknown.`);return{username:i,host:a}}function lt(e,t){let n=new Map(e.map(e=>[e.slug,e])),r=new Map,i=new Set;for(let e of t){if(e.membership||!e.counterparty?.username||!e.counterparty.host)continue;let t=e.peerSlug??v.counterpartySlug(e.counterparty);if(i.add(t),e.state!==`live`)continue;let a=r.get(t),o=Math.max(a?.acceptedAt??0,e.acceptedAt??0)||null;r.set(t,{username:e.counterparty.username,host:e.counterparty.host,slug:t,hasChat:!!a?.hasChat||!!e.features?.chat||!!n.get(t)?.hasChat,acceptedAt:o})}let a=[...r.values()];for(let t of e)i.has(t.slug)||a.push({...t,acceptedAt:null});return a.sort((e,t)=>e.username.localeCompare(t.username))}function ut(e,t,n){let r=e.content?.from?.username;if(r&&r===t)return{fromPatient:!0,mine:!1,author:null};let i=e.content?.sentBy;return i?.username?{fromPatient:!1,mine:!!n&&i.username===n,author:i.username}:i?.pseudonym?{fromPatient:!1,mine:!1,author:`a team member`}:{fromPatient:!1,mine:!1,author:r??null}}function dt(e,t,n){let r=[],i=e=>{for(let t of e??[])r.push(t.id),i(t.children)};i(e);let a=new Set(r),o=`${t}:collectors:`,s=v.slugifyHost(n),c=[];for(let e of r){if(!e.startsWith(o))continue;let r=v.parseCollectorStreamId(e);if(!r||r.scopeStreamId!==t)continue;let{username:i,hostSlug:l}=r.counterparty;c.push({username:i,host:l===s?n:null,slug:r.counterpartySlug,hasChat:a.has(`${t}:chats:${r.counterpartySlug}`)})}return c.sort((e,t)=>e.username.localeCompare(t.username))}function ft(e,t){return{counterparty:{username:e.username,host:e.host},scopeStreamId:t}}function pt(e,t,n=300){return!!e&&e.expires-n>t}function mt(e,t){return`${v.counterpartySlug(e)}~${ot(t)}`}async function ht(e){let[t,n]=await Promise.all([`consent/accept-cmc`,`consent/revoke-cmc`].map(t=>e.apiOne(`events.get`,{streams:[`:_cmc:inbox`],types:[t],limit:1e3},`events`).catch(()=>[]))),r=it(t??[],n??[]),i=[],a=[],o=new Set;for(let e of r){let t=v.counterpartySlug(e.group);if(o.has(t))continue;let n=new p.Connection(e.apiEndpoint);try{let r=await n.accessInfo();i.push({group:e.group,inviteEventId:e.inviteEventId,acceptedAt:e.acceptedAt,teams:at(r.permissions??[]),connection:n}),o.add(t)}catch(n){if(rt(n))continue;a.some(e=>v.counterpartySlug(e)===t)||a.push(e.group)}}return{memberships:i,unreachable:a.filter(e=>!o.has(v.counterpartySlug(e)))}}async function gt(e,t){let n=await v.requestMembership(e,{group:t.group,scopeStreamIds:t.teams,appCode:k,displayName:t.displayName});return{group:t.group,teams:t.teams,capabilityUrl:n.capabilityUrl,expiresAt:n.expiresAt,requestedAt:Math.floor(Date.now()/1e3)}}async function _t(e,t){let[n,r]=await Promise.all([e.connection.apiOne(`streams.get`,{parentId:t},`streams`),v.listRelationships(e.connection,{scopeStreamId:t,state:`all`}).then(e=>e.relationships).catch(()=>[])]);return lt(dt(n??[],t,e.group.host),r)}var vt=class extends Error{constructor(e,t){super(t),this.reason=e}},yt=e=>new Promise(t=>setTimeout(t,e));async function bt(e,t,n){if(!n.host)throw new vt(`other-platform`,`This patient is on another Health Data Safe platform: Monitor cannot open them yet.`);let r=ft({username:n.username,host:n.host},t);for(let t=0;;t++)try{let t=await v.requestMemberAccess(e.connection,r);return{apiEndpoint:t.apiEndpoint,expires:t.expires}}catch(e){if(v.isMemberAccessRetryable(e)&&t<4){await yt(2e3);continue}let n=nt(e);throw n===`cmc-member-access-relationship-not-found`?new vt(`relationship-not-found`,`This patient no longer shares their chart with the group. Invite them again.`):n===`cmc-member-access-not-member`||rt(e)?new vt(`not-member`,`You are no longer a member of this group.`):e}}async function xt(e,t){return(await e.connection.apiOne(`events.get`,{streams:[t],types:[`consent/request-cmc`],limit:200},`events`)??[]).filter(e=>e.streamIds.includes(t)&&e.content?.capabilityUrl).map(e=>({inviteEventId:e.id,capabilityUrl:e.content.capabilityUrl,patientUrl:ge(e.content.capabilityUrl),patientLabel:e.content?.requesterMeta?.displayName,createdAt:e.created??e.time,expiresAt:e.content?.capabilityExpiresAt??void 0,openLink:e.content?.capability?.mode===`open-link`,chat:e.content?.features?.chat??e.content?.request?.features?.chat})).sort((e,t)=>(t.createdAt??0)-(e.createdAt??0))}async function St(e,t,n){let r=await _(e.connection,{appCode:k,scopeStreamId:t,displayName:n.displayName,requestedPermissions:ve,formSpec:{...we,features:{chat:n.chat}},mode:`open-link`,expiresAt:null,accessType:`app`,title:xe,description:Se,consent:Ce,features:{chat:n.chat},requesterMeta:{hdsApp:{manifest:be}}});return{inviteEventId:r.inviteEventId,capabilityUrl:r.capabilityUrl,patientUrl:ge(r.capabilityUrl),patientLabel:n.displayName,createdAt:Math.floor(Date.now()/1e3),expiresAt:void 0,openLink:!0,chat:n.chat}}async function Ct(e,t,n,r){let i=`${t}:chats:${n.slug}`,[a,o]=await Promise.all([Me(e.connection,i),e.connection.apiOne(`events.get`,{streams:[i],types:[`message/chat-cmc`],limit:500},`events`)]),s=new Map((o??[]).map(e=>[e.id,e]));return a.map(e=>{let t=s.get(e.id),i=t?ut(t,n.username,r):{fromPatient:!0,mine:!1,author:null};return{...e,mine:i.mine,fromGroup:!i.fromPatient,author:i.author}})}function wt(e){let t=nt(e);return t===`cmc-member-chat-rate-limited`?`Too many messages in a short time: wait a minute, then send again.`:t===`cmc-member-channel-not-supported`?`This group's Health Data Safe platform does not take replies from members yet.`:t===`cmc-member-access-not-member`||rt(e)?`You are no longer a member of this group.`:`The message was not sent: ${e?.message??`unknown error`}`}async function Tt(e,t,n,r){await v.sendChat(e.connection,{scopeStreamId:t,peerSlug:n.slug,content:r})}var Et=class extends Error{};async function Dt(e,t){try{await v.leaveMembership(e,{inviteEventId:t.inviteEventId,scopeStreamId:et})}catch(e){throw nt(e)===`cmc-revoke-forbidden`?new Et(`The group's administrator has to end your membership.`):e}}var Ot=(0,b.createContext)(null);function kt(e,t){return t.filter(t=>t.membership===e.membership).length>1?`${e.membership.group.username} · ${ot(e.team)}`:e.membership.group.username}function At({children:e}){let{connection:t}=M(),[n,r]=(0,b.useState)(null),[i,a]=(0,b.useState)([]),[o,s]=(0,b.useState)(null),[c,l]=(0,b.useState)([]),u=(0,b.useRef)(new Map),d=(0,b.useCallback)(async()=>{if(!t){r([]);return}try{let e=await ht(t);r(e.memberships.flatMap(e=>e.teams.map(t=>({key:mt(e.group,t),membership:e,team:t})))),a(e.unreachable),s(null),l(t=>t.filter(t=>!e.memberships.some(e=>e.group.username===t.group.username&&e.group.host===t.group.host)))}catch(e){r(e=>e??[]),s(e.message)}},[t]);(0,b.useEffect)(()=>{u.current.clear(),d().catch(()=>{})},[d]),(0,b.useEffect)(()=>{if(c.length===0)return;let e=setInterval(()=>{d().catch(()=>{})},15e3);return()=>clearInterval(e)},[c.length,d]);let f=(0,b.useCallback)(e=>n?.find(t=>t.key===e)??null,[n]),m=(0,b.useCallback)(e=>l(t=>[...t,e]),[]),h=(0,b.useCallback)(async(e,t,n=!1)=>{let r=`${e.key}|${t.slug}`,i=u.current.get(r);if(!n&&pt(i,Date.now()/1e3))return new p.Connection(i.apiEndpoint);u.current.delete(r);let a=await bt(e.membership,e.team,t);return u.current.set(r,a),new p.Connection(a.apiEndpoint)},[]);return(0,j.jsx)(Ot.Provider,{value:{teams:n,unreachable:i,error:o,refresh:d,findTeam:f,pending:c,addPending:m,patientConnection:h},children:e})}function jt(){let e=(0,b.useContext)(Ot);if(!e)throw Error(`useGroups must be used within GroupsProvider`);return e}var Mt=`__own`,Nt=`__groups`;function Pt(){let{teams:e}=jt(),{pathname:t}=s(),n=l(),r=t.match(/^\/group\/([^/]+)/),i=r?decodeURIComponent(r[1]??``):t.startsWith(`/groups`)?Nt:Mt;function a(e){n(e===Mt?`/patients`:e===Nt?`/groups`:`/group/${encodeURIComponent(e)}`)}return(0,j.jsxs)(`select`,{"aria-label":`Whose patients`,value:i,onChange:e=>a(e.target.value),style:{padding:`6px 10px`,borderRadius:8,border:`1px solid var(--line-strong)`,background:`var(--surface)`,color:`var(--ink-1)`,fontSize:13},children:[(0,j.jsx)(`option`,{value:Mt,children:`My own patients`}),(e??[]).map(t=>(0,j.jsxs)(`option`,{value:t.key,children:[`Group: `,kt(t,e??[])]},t.key)),(0,j.jsx)(`option`,{value:Nt,children:e&&e.length>0?`Groups…`:`Join a group…`})]})}var Ft=`hds-login-button`;function It(){let{mountLoginButton:e,loginReady:t,signIn:n,status:r,error:i}=M();return(0,b.useEffect)(()=>{e(Ft).catch(e=>console.warn(`mountLoginButton failed:`,e))},[e]),(0,j.jsx)(`div`,{className:`mon-center`,children:(0,j.jsxs)(`div`,{className:`mon-connect`,children:[(0,j.jsx)(`h1`,{children:`Practitioner monitoring`}),(0,j.jsx)(`p`,{children:`Sign in with your Health Data Safe account to invite patients and view the cycle charts they choose to share with you. Access is read-only — you can never modify a patient's data, and they can revoke you at any time.`}),(0,j.jsxs)(`div`,{style:{display:`flex`,justifyContent:`center`,minHeight:44},children:[(0,j.jsx)(`span`,{id:Ft,hidden:!0}),(0,j.jsx)(`button`,{type:`button`,className:`mon-btn mon-btn-primary`,disabled:!t||r===`connecting`,onClick:()=>{n().catch(e=>console.warn(`signIn failed:`,e))},children:`Sign in with Health Data Safe`})]}),(0,j.jsx)(`p`,{className:`mon-connect-sample`,children:(0,j.jsx)(o,{to:`/sample`,className:`mon-back`,children:`See a sample patient`})}),r===`connecting`&&(0,j.jsxs)(`p`,{style:{marginTop:16},className:`mon-status`,children:[(0,j.jsx)(`span`,{className:`mon-status-dot warn`}),` Connecting…`]}),r===`error`&&i&&(0,j.jsx)(`p`,{style:{marginTop:16,color:`var(--danger)`},children:i})]})})}var Lt=`ci-monitor:chatSeen`;function Rt(){try{return JSON.parse(localStorage.getItem(Lt)||`{}`)}catch{return{}}}function zt(e){return Rt()[e]??0}function Bt(e,t){let n=Rt();if(!(t<=(n[e]??0))){n[e]=t;try{localStorage.setItem(Lt,JSON.stringify(n))}catch{}}}var Vt=t(((e,t)=>{t.exports=function(){return typeof Promise==`function`&&Promise.prototype&&Promise.prototype.then}})),N=t((e=>{var t,n=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];e.getSymbolSize=function(e){if(!e)throw Error(`"version" cannot be null or undefined`);if(e<1||e>40)throw Error(`"version" should be in range from 1 to 40`);return e*4+17},e.getSymbolTotalCodewords=function(e){return n[e]},e.getBCHDigit=function(e){let t=0;for(;e!==0;)t++,e>>>=1;return t},e.setToSJISFunction=function(e){if(typeof e!=`function`)throw Error(`"toSJISFunc" is not a valid function.`);t=e},e.isKanjiModeEnabled=function(){return t!==void 0},e.toSJIS=function(e){return t(e)}})),Ht=t((e=>{e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`l`:case`low`:return e.L;case`m`:case`medium`:return e.M;case`q`:case`quartile`:return e.Q;case`h`:case`high`:return e.H;default:throw Error(`Unknown EC Level: `+t)}}e.isValid=function(e){return e&&e.bit!==void 0&&e.bit>=0&&e.bit<4},e.from=function(n,r){if(e.isValid(n))return n;try{return t(n)}catch{return r}}})),Ut=t(((e,t)=>{function n(){this.buffer=[],this.length=0}n.prototype={get:function(e){let t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)==1},put:function(e,t){for(let n=0;n<t;n++)this.putBit((e>>>t-n-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(e){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},t.exports=n})),Wt=t(((e,t)=>{function n(e){if(!e||e<1)throw Error(`BitMatrix size must be defined and greater than 0`);this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}n.prototype.set=function(e,t,n,r){let i=e*this.size+t;this.data[i]=n,r&&(this.reservedBit[i]=!0)},n.prototype.get=function(e,t){return this.data[e*this.size+t]},n.prototype.xor=function(e,t,n){this.data[e*this.size+t]^=n},n.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},t.exports=n})),Gt=t((e=>{var t=N().getSymbolSize;e.getRowColCoords=function(e){if(e===1)return[];let n=Math.floor(e/7)+2,r=t(e),i=r===145?26:Math.ceil((r-13)/(2*n-2))*2,a=[r-7];for(let e=1;e<n-1;e++)a[e]=a[e-1]-i;return a.push(6),a.reverse()},e.getPositions=function(t){let n=[],r=e.getRowColCoords(t),i=r.length;for(let e=0;e<i;e++)for(let t=0;t<i;t++)e===0&&t===0||e===0&&t===i-1||e===i-1&&t===0||n.push([r[e],r[t]]);return n}})),Kt=t((e=>{var t=N().getSymbolSize,n=7;e.getPositions=function(e){let r=t(e);return[[0,0],[r-n,0],[0,r-n]]}})),qt=t((e=>{e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(e){return e!=null&&e!==``&&!isNaN(e)&&e>=0&&e<=7},e.from=function(t){return e.isValid(t)?parseInt(t,10):void 0},e.getPenaltyN1=function(e){let n=e.size,r=0,i=0,a=0,o=null,s=null;for(let c=0;c<n;c++){i=a=0,o=s=null;for(let l=0;l<n;l++){let n=e.get(c,l);n===o?i++:(i>=5&&(r+=t.N1+(i-5)),o=n,i=1),n=e.get(l,c),n===s?a++:(a>=5&&(r+=t.N1+(a-5)),s=n,a=1)}i>=5&&(r+=t.N1+(i-5)),a>=5&&(r+=t.N1+(a-5))}return r},e.getPenaltyN2=function(e){let n=e.size,r=0;for(let t=0;t<n-1;t++)for(let i=0;i<n-1;i++){let n=e.get(t,i)+e.get(t,i+1)+e.get(t+1,i)+e.get(t+1,i+1);(n===4||n===0)&&r++}return r*t.N2},e.getPenaltyN3=function(e){let n=e.size,r=0,i=0,a=0;for(let t=0;t<n;t++){i=a=0;for(let o=0;o<n;o++)i=i<<1&2047|e.get(t,o),o>=10&&(i===1488||i===93)&&r++,a=a<<1&2047|e.get(o,t),o>=10&&(a===1488||a===93)&&r++}return r*t.N3},e.getPenaltyN4=function(e){let n=0,r=e.data.length;for(let t=0;t<r;t++)n+=e.data[t];return Math.abs(Math.ceil(n*100/r/5)-10)*t.N4};function n(t,n,r){switch(t){case e.Patterns.PATTERN000:return(n+r)%2==0;case e.Patterns.PATTERN001:return n%2==0;case e.Patterns.PATTERN010:return r%3==0;case e.Patterns.PATTERN011:return(n+r)%3==0;case e.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(r/3))%2==0;case e.Patterns.PATTERN101:return n*r%2+n*r%3==0;case e.Patterns.PATTERN110:return(n*r%2+n*r%3)%2==0;case e.Patterns.PATTERN111:return(n*r%3+(n+r)%2)%2==0;default:throw Error(`bad maskPattern:`+t)}}e.applyMask=function(e,t){let r=t.size;for(let i=0;i<r;i++)for(let a=0;a<r;a++)t.isReserved(a,i)||t.xor(a,i,n(e,a,i))},e.getBestMask=function(t,n){let r=Object.keys(e.Patterns).length,i=0,a=1/0;for(let o=0;o<r;o++){n(o),e.applyMask(o,t);let r=e.getPenaltyN1(t)+e.getPenaltyN2(t)+e.getPenaltyN3(t)+e.getPenaltyN4(t);e.applyMask(o,t),r<a&&(a=r,i=o)}return i}})),Jt=t((e=>{var t=Ht(),n=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],r=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];e.getBlocksCount=function(e,r){switch(r){case t.L:return n[(e-1)*4+0];case t.M:return n[(e-1)*4+1];case t.Q:return n[(e-1)*4+2];case t.H:return n[(e-1)*4+3];default:return}},e.getTotalCodewordsCount=function(e,n){switch(n){case t.L:return r[(e-1)*4+0];case t.M:return r[(e-1)*4+1];case t.Q:return r[(e-1)*4+2];case t.H:return r[(e-1)*4+3];default:return}}})),Yt=t((e=>{var t=new Uint8Array(512),n=new Uint8Array(256);(function(){let e=1;for(let r=0;r<255;r++)t[r]=e,n[e]=r,e<<=1,e&256&&(e^=285);for(let e=255;e<512;e++)t[e]=t[e-255]})(),e.log=function(e){if(e<1)throw Error(`log(`+e+`)`);return n[e]},e.exp=function(e){return t[e]},e.mul=function(e,r){return e===0||r===0?0:t[n[e]+n[r]]}})),Xt=t((e=>{var t=Yt();e.mul=function(e,n){let r=new Uint8Array(e.length+n.length-1);for(let i=0;i<e.length;i++)for(let a=0;a<n.length;a++)r[i+a]^=t.mul(e[i],n[a]);return r},e.mod=function(e,n){let r=new Uint8Array(e);for(;r.length-n.length>=0;){let e=r[0];for(let i=0;i<n.length;i++)r[i]^=t.mul(n[i],e);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r},e.generateECPolynomial=function(n){let r=new Uint8Array([1]);for(let i=0;i<n;i++)r=e.mul(r,new Uint8Array([1,t.exp(i)]));return r}})),Zt=t(((e,t)=>{var n=Xt();function r(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}r.prototype.initialize=function(e){this.degree=e,this.genPoly=n.generateECPolynomial(this.degree)},r.prototype.encode=function(e){if(!this.genPoly)throw Error(`Encoder not initialized`);let t=new Uint8Array(e.length+this.degree);t.set(e);let r=n.mod(t,this.genPoly),i=this.degree-r.length;if(i>0){let e=new Uint8Array(this.degree);return e.set(r,i),e}return r},t.exports=r})),Qt=t((e=>{e.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}})),$t=t((e=>{var t=`[0-9]+`,n=`[A-Z $%*+\\-./:]+`,r=`(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+`;r=r.replace(/u/g,`\\u`);var i=`(?:(?![A-Z0-9 $%*+\\-./:]|`+r+`)(?:.|[\r
]))+`;e.KANJI=new RegExp(r,`g`),e.BYTE_KANJI=RegExp(`[^A-Z0-9 $%*+\\-./:]+`,`g`),e.BYTE=new RegExp(i,`g`),e.NUMERIC=new RegExp(t,`g`),e.ALPHANUMERIC=new RegExp(n,`g`);var a=RegExp(`^`+r+`$`),o=RegExp(`^`+t+`$`),s=RegExp(`^[A-Z0-9 $%*+\\-./:]+$`);e.testKanji=function(e){return a.test(e)},e.testNumeric=function(e){return o.test(e)},e.testAlphanumeric=function(e){return s.test(e)}})),P=t((e=>{var t=Qt(),n=$t();e.NUMERIC={id:`Numeric`,bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:`Alphanumeric`,bit:2,ccBits:[9,11,13]},e.BYTE={id:`Byte`,bit:4,ccBits:[8,16,16]},e.KANJI={id:`Kanji`,bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(e,n){if(!e.ccBits)throw Error(`Invalid mode: `+e);if(!t.isValid(n))throw Error(`Invalid version: `+n);return n>=1&&n<10?e.ccBits[0]:n<27?e.ccBits[1]:e.ccBits[2]},e.getBestModeForData=function(t){return n.testNumeric(t)?e.NUMERIC:n.testAlphanumeric(t)?e.ALPHANUMERIC:n.testKanji(t)?e.KANJI:e.BYTE},e.toString=function(e){if(e&&e.id)return e.id;throw Error(`Invalid mode`)},e.isValid=function(e){return e&&e.bit&&e.ccBits};function r(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`numeric`:return e.NUMERIC;case`alphanumeric`:return e.ALPHANUMERIC;case`kanji`:return e.KANJI;case`byte`:return e.BYTE;default:throw Error(`Unknown mode: `+t)}}e.from=function(t,n){if(e.isValid(t))return t;try{return r(t)}catch{return n}}})),en=t((e=>{var t=N(),n=Jt(),r=Ht(),i=P(),a=Qt(),o=7973,s=t.getBCHDigit(o);function c(t,n,r){for(let i=1;i<=40;i++)if(n<=e.getCapacity(i,r,t))return i}function l(e,t){return i.getCharCountIndicator(e,t)+4}function u(e,t){let n=0;return e.forEach(function(e){let r=l(e.mode,t);n+=r+e.getBitsLength()}),n}function d(t,n){for(let r=1;r<=40;r++)if(u(t,r)<=e.getCapacity(r,n,i.MIXED))return r}e.from=function(e,t){return a.isValid(e)?parseInt(e,10):t},e.getCapacity=function(e,r,o){if(!a.isValid(e))throw Error(`Invalid QR Code version`);o===void 0&&(o=i.BYTE);let s=(t.getSymbolTotalCodewords(e)-n.getTotalCodewordsCount(e,r))*8;if(o===i.MIXED)return s;let c=s-l(o,e);switch(o){case i.NUMERIC:return Math.floor(c/10*3);case i.ALPHANUMERIC:return Math.floor(c/11*2);case i.KANJI:return Math.floor(c/13);case i.BYTE:default:return Math.floor(c/8)}},e.getBestVersionForData=function(e,t){let n,i=r.from(t,r.M);if(Array.isArray(e)){if(e.length>1)return d(e,i);if(e.length===0)return 1;n=e[0]}else n=e;return c(n.mode,n.getLength(),i)},e.getEncodedBits=function(e){if(!a.isValid(e)||e<7)throw Error(`Invalid QR Code version`);let n=e<<12;for(;t.getBCHDigit(n)-s>=0;)n^=o<<t.getBCHDigit(n)-s;return e<<12|n}})),tn=t((e=>{var t=N(),n=1335,r=21522,i=t.getBCHDigit(n);e.getEncodedBits=function(e,a){let o=e.bit<<3|a,s=o<<10;for(;t.getBCHDigit(s)-i>=0;)s^=n<<t.getBCHDigit(s)-i;return(o<<10|s)^r}})),nn=t(((e,t)=>{var n=P();function r(e){this.mode=n.NUMERIC,this.data=e.toString()}r.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){let t,n,r;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),r=parseInt(n,10),e.put(r,10);let i=this.data.length-t;i>0&&(n=this.data.substr(t),r=parseInt(n,10),e.put(r,i*3+1))},t.exports=r})),rn=t(((e,t)=>{var n=P(),r=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`.split(``);function i(e){this.mode=n.ALPHANUMERIC,this.data=e}i.getBitsLength=function(e){return 11*Math.floor(e/2)+e%2*6},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t;for(t=0;t+2<=this.data.length;t+=2){let n=r.indexOf(this.data[t])*45;n+=r.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(r.indexOf(this.data[t]),6)},t.exports=i})),an=t(((e,t)=>{var n=P();function r(e){this.mode=n.BYTE,typeof e==`string`?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}r.getBitsLength=function(e){return e*8},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){for(let t=0,n=this.data.length;t<n;t++)e.put(this.data[t],8)},t.exports=r})),on=t(((e,t)=>{var n=P(),r=N();function i(e){this.mode=n.KANJI,this.data=e}i.getBitsLength=function(e){return e*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t;for(t=0;t<this.data.length;t++){let n=r.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw Error(`Invalid SJIS character: `+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}},t.exports=i})),sn=t(((e,t)=>{var n={single_source_shortest_paths:function(e,t,r){var i={},a={};a[t]=0;var o=n.PriorityQueue.make();o.push(t,0);for(var s,c,l,u,d,f,p,m,h;!o.empty();)for(l in s=o.pop(),c=s.value,u=s.cost,d=e[c]||{},d)d.hasOwnProperty(l)&&(f=d[l],p=u+f,m=a[l],h=a[l]===void 0,(h||m>p)&&(a[l]=p,o.push(l,p),i[l]=c));if(r!==void 0&&a[r]===void 0){var g=[`Could not find a path from `,t,` to `,r,`.`].join(``);throw Error(g)}return i},extract_shortest_path_from_predecessor_list:function(e,t){for(var n=[],r=t;r;)n.push(r),e[r],r=e[r];return n.reverse(),n},find_path:function(e,t,r){var i=n.single_source_shortest_paths(e,t,r);return n.extract_shortest_path_from_predecessor_list(i,r)},PriorityQueue:{make:function(e){var t=n.PriorityQueue,r={},i;for(i in e||={},t)t.hasOwnProperty(i)&&(r[i]=t[i]);return r.queue=[],r.sorter=e.sorter||t.default_sorter,r},default_sorter:function(e,t){return e.cost-t.cost},push:function(e,t){var n={value:e,cost:t};this.queue.push(n),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};t!==void 0&&(t.exports=n)})),cn=t((e=>{var t=P(),n=nn(),r=rn(),i=an(),a=on(),o=$t(),s=N(),c=sn();function l(e){return unescape(encodeURIComponent(e)).length}function u(e,t,n){let r=[],i;for(;(i=e.exec(n))!==null;)r.push({data:i[0],index:i.index,mode:t,length:i[0].length});return r}function d(e){let n=u(o.NUMERIC,t.NUMERIC,e),r=u(o.ALPHANUMERIC,t.ALPHANUMERIC,e),i,a;return s.isKanjiModeEnabled()?(i=u(o.BYTE,t.BYTE,e),a=u(o.KANJI,t.KANJI,e)):(i=u(o.BYTE_KANJI,t.BYTE,e),a=[]),n.concat(r,i,a).sort(function(e,t){return e.index-t.index}).map(function(e){return{data:e.data,mode:e.mode,length:e.length}})}function f(e,o){switch(o){case t.NUMERIC:return n.getBitsLength(e);case t.ALPHANUMERIC:return r.getBitsLength(e);case t.KANJI:return a.getBitsLength(e);case t.BYTE:return i.getBitsLength(e)}}function p(e){return e.reduce(function(e,t){let n=e.length-1>=0?e[e.length-1]:null;return n&&n.mode===t.mode?(e[e.length-1].data+=t.data,e):(e.push(t),e)},[])}function m(e){let n=[];for(let r=0;r<e.length;r++){let i=e[r];switch(i.mode){case t.NUMERIC:n.push([i,{data:i.data,mode:t.ALPHANUMERIC,length:i.length},{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.ALPHANUMERIC:n.push([i,{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.KANJI:n.push([i,{data:i.data,mode:t.BYTE,length:l(i.data)}]);break;case t.BYTE:n.push([{data:i.data,mode:t.BYTE,length:l(i.data)}])}}return n}function h(e,n){let r={},i={start:{}},a=[`start`];for(let o=0;o<e.length;o++){let s=e[o],c=[];for(let e=0;e<s.length;e++){let l=s[e],u=``+o+e;c.push(u),r[u]={node:l,lastCount:0},i[u]={};for(let e=0;e<a.length;e++){let o=a[e];r[o]&&r[o].node.mode===l.mode?(i[o][u]=f(r[o].lastCount+l.length,l.mode)-f(r[o].lastCount,l.mode),r[o].lastCount+=l.length):(r[o]&&(r[o].lastCount=l.length),i[o][u]=f(l.length,l.mode)+4+t.getCharCountIndicator(l.mode,n))}}a=c}for(let e=0;e<a.length;e++)i[a[e]].end=0;return{map:i,table:r}}function g(e,o){let c,l=t.getBestModeForData(e);if(c=t.from(o,l),c!==t.BYTE&&c.bit<l.bit)throw Error(`"`+e+`" cannot be encoded with mode `+t.toString(c)+`.
 Suggested mode is: `+t.toString(l));switch(c===t.KANJI&&!s.isKanjiModeEnabled()&&(c=t.BYTE),c){case t.NUMERIC:return new n(e);case t.ALPHANUMERIC:return new r(e);case t.KANJI:return new a(e);case t.BYTE:return new i(e)}}e.fromArray=function(e){return e.reduce(function(e,t){return typeof t==`string`?e.push(g(t,null)):t.data&&e.push(g(t.data,t.mode)),e},[])},e.fromString=function(t,n){let r=h(m(d(t,s.isKanjiModeEnabled())),n),i=c.find_path(r.map,`start`,`end`),a=[];for(let e=1;e<i.length-1;e++)a.push(r.table[i[e]].node);return e.fromArray(p(a))},e.rawSplit=function(t){return e.fromArray(d(t,s.isKanjiModeEnabled()))}})),ln=t((e=>{var t=N(),n=Ht(),r=Ut(),i=Wt(),a=Gt(),o=Kt(),s=qt(),c=Jt(),l=Zt(),u=en(),d=tn(),f=P(),p=cn();function m(e,t){let n=e.size,r=o.getPositions(t);for(let t=0;t<r.length;t++){let i=r[t][0],a=r[t][1];for(let t=-1;t<=7;t++)if(!(i+t<=-1||n<=i+t))for(let r=-1;r<=7;r++)a+r<=-1||n<=a+r||(t>=0&&t<=6&&(r===0||r===6)||r>=0&&r<=6&&(t===0||t===6)||t>=2&&t<=4&&r>=2&&r<=4?e.set(i+t,a+r,!0,!0):e.set(i+t,a+r,!1,!0))}}function h(e){let t=e.size;for(let n=8;n<t-8;n++){let t=n%2==0;e.set(n,6,t,!0),e.set(6,n,t,!0)}}function g(e,t){let n=a.getPositions(t);for(let t=0;t<n.length;t++){let r=n[t][0],i=n[t][1];for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)t===-2||t===2||n===-2||n===2||t===0&&n===0?e.set(r+t,i+n,!0,!0):e.set(r+t,i+n,!1,!0)}}function _(e,t){let n=e.size,r=u.getEncodedBits(t),i,a,o;for(let t=0;t<18;t++)i=Math.floor(t/3),a=t%3+n-8-3,o=(r>>t&1)==1,e.set(i,a,o,!0),e.set(a,i,o,!0)}function v(e,t,n){let r=e.size,i=d.getEncodedBits(t,n),a,o;for(a=0;a<15;a++)o=(i>>a&1)==1,a<6?e.set(a,8,o,!0):a<8?e.set(a+1,8,o,!0):e.set(r-15+a,8,o,!0),a<8?e.set(8,r-a-1,o,!0):a<9?e.set(8,15-a-1+1,o,!0):e.set(8,15-a-1,o,!0);e.set(r-8,8,1,!0)}function y(e,t){let n=e.size,r=-1,i=n-1,a=7,o=0;for(let s=n-1;s>0;s-=2)for(s===6&&s--;;){for(let n=0;n<2;n++)if(!e.isReserved(i,s-n)){let r=!1;o<t.length&&(r=(t[o]>>>a&1)==1),e.set(i,s-n,r),a--,a===-1&&(o++,a=7)}if(i+=r,i<0||n<=i){i-=r,r=-r;break}}}function b(e,n,i){let a=new r;i.forEach(function(t){a.put(t.mode.bit,4),a.put(t.getLength(),f.getCharCountIndicator(t.mode,e)),t.write(a)});let o=(t.getSymbolTotalCodewords(e)-c.getTotalCodewordsCount(e,n))*8;for(a.getLengthInBits()+4<=o&&a.put(0,4);a.getLengthInBits()%8!=0;)a.putBit(0);let s=(o-a.getLengthInBits())/8;for(let e=0;e<s;e++)a.put(e%2?17:236,8);return x(a,e,n)}function x(e,n,r){let i=t.getSymbolTotalCodewords(n),a=i-c.getTotalCodewordsCount(n,r),o=c.getBlocksCount(n,r),s=o-i%o,u=Math.floor(i/o),d=Math.floor(a/o),f=d+1,p=u-d,m=new l(p),h=0,g=Array(o),_=Array(o),v=0,y=new Uint8Array(e.buffer);for(let e=0;e<o;e++){let t=e<s?d:f;g[e]=y.slice(h,h+t),_[e]=m.encode(g[e]),h+=t,v=Math.max(v,t)}let b=new Uint8Array(i),x=0,S,C;for(S=0;S<v;S++)for(C=0;C<o;C++)S<g[C].length&&(b[x++]=g[C][S]);for(S=0;S<p;S++)for(C=0;C<o;C++)b[x++]=_[C][S];return b}function S(e,n,r,a){let o;if(Array.isArray(e))o=p.fromArray(e);else if(typeof e==`string`){let t=n;if(!t){let n=p.rawSplit(e);t=u.getBestVersionForData(n,r)}o=p.fromString(e,t||40)}else throw Error(`Invalid data`);let c=u.getBestVersionForData(o,r);if(!c)throw Error(`The amount of data is too big to be stored in a QR Code`);if(!n)n=c;else if(n<c)throw Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+c+`.
`);let l=b(n,r,o),d=new i(t.getSymbolSize(n));return m(d,n),h(d),g(d,n),v(d,r,0),n>=7&&_(d,n),y(d,l),isNaN(a)&&(a=s.getBestMask(d,v.bind(null,d,r))),s.applyMask(a,d),v(d,r,a),{modules:d,version:n,errorCorrectionLevel:r,maskPattern:a,segments:o}}e.create=function(e,r){if(e===void 0||e===``)throw Error(`No input text`);let i=n.M,a,o;return r!==void 0&&(i=n.from(r.errorCorrectionLevel,n.M),a=u.from(r.version),o=s.from(r.maskPattern),r.toSJISFunc&&t.setToSJISFunction(r.toSJISFunc)),S(e,a,i,o)}})),un=t((e=>{function t(e){if(typeof e==`number`&&(e=e.toString()),typeof e!=`string`)throw Error(`Color should be defined as hex string`);let t=e.slice().replace(`#`,``).split(``);if(t.length<3||t.length===5||t.length>8)throw Error(`Invalid hex color: `+e);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(e){return[e,e]}))),t.length===6&&t.push(`F`,`F`);let n=parseInt(t.join(``),16);return{r:n>>24&255,g:n>>16&255,b:n>>8&255,a:n&255,hex:`#`+t.slice(0,6).join(``)}}e.getOptions=function(e){e||={},e.color||={};let n=e.margin===void 0||e.margin===null||e.margin<0?4:e.margin,r=e.width&&e.width>=21?e.width:void 0,i=e.scale||4;return{width:r,scale:r?4:i,margin:n,color:{dark:t(e.color.dark||`#000000ff`),light:t(e.color.light||`#ffffffff`)},type:e.type,rendererOpts:e.rendererOpts||{}}},e.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale},e.getImageWidth=function(t,n){let r=e.getScale(t,n);return Math.floor((t+n.margin*2)*r)},e.qrToImageData=function(t,n,r){let i=n.modules.size,a=n.modules.data,o=e.getScale(i,r),s=Math.floor((i+r.margin*2)*o),c=r.margin*o,l=[r.color.light,r.color.dark];for(let e=0;e<s;e++)for(let n=0;n<s;n++){let u=(e*s+n)*4,d=r.color.light;if(e>=c&&n>=c&&e<s-c&&n<s-c){let t=Math.floor((e-c)/o),r=Math.floor((n-c)/o);d=l[a[t*i+r]?1:0]}t[u++]=d.r,t[u++]=d.g,t[u++]=d.b,t[u]=d.a}}})),dn=t((e=>{var t=un();function n(e,t,n){e.clearRect(0,0,t.width,t.height),t.style||={},t.height=n,t.width=n,t.style.height=n+`px`,t.style.width=n+`px`}function r(){try{return document.createElement(`canvas`)}catch{throw Error(`You need to specify a canvas element`)}}e.render=function(e,i,a){let o=a,s=i;o===void 0&&(!i||!i.getContext)&&(o=i,i=void 0),i||(s=r()),o=t.getOptions(o);let c=t.getImageWidth(e.modules.size,o),l=s.getContext(`2d`),u=l.createImageData(c,c);return t.qrToImageData(u.data,e,o),n(l,s,c),l.putImageData(u,0,0),s},e.renderToDataURL=function(t,n,r){let i=r;i===void 0&&(!n||!n.getContext)&&(i=n,n=void 0),i||={};let a=e.render(t,n,i),o=i.type||`image/png`,s=i.rendererOpts||{};return a.toDataURL(o,s.quality)}})),fn=t((e=>{var t=un();function n(e,t){let n=e.a/255,r=t+`="`+e.hex+`"`;return n<1?r+` `+t+`-opacity="`+n.toFixed(2).slice(1)+`"`:r}function r(e,t,n){let r=e+t;return n!==void 0&&(r+=` `+n),r}function i(e,t,n){let i=``,a=0,o=!1,s=0;for(let c=0;c<e.length;c++){let l=Math.floor(c%t),u=Math.floor(c/t);!l&&!o&&(o=!0),e[c]?(s++,c>0&&l>0&&e[c-1]||(i+=o?r(`M`,l+n,.5+u+n):r(`m`,a,0),a=0,o=!1),l+1<t&&e[c+1]||(i+=r(`h`,s),s=0)):a++}return i}e.render=function(e,r,a){let o=t.getOptions(r),s=e.modules.size,c=e.modules.data,l=s+o.margin*2,u=o.color.light.a?`<path `+n(o.color.light,`fill`)+` d="M0 0h`+l+`v`+l+`H0z"/>`:``,d=`<path `+n(o.color.dark,`stroke`)+` d="`+i(c,s,o.margin)+`"/>`,f=`viewBox="0 0 `+l+` `+l+`"`,p=`<svg xmlns="http://www.w3.org/2000/svg" `+(o.width?`width="`+o.width+`" height="`+o.width+`" `:``)+f+` shape-rendering="crispEdges">`+u+d+`</svg>
`;return typeof a==`function`&&a(null,p),p}})),pn=e(t((e=>{var t=Vt(),n=ln(),r=dn(),i=fn();function a(e,r,i,a,o){let s=[].slice.call(arguments,1),c=s.length,l=typeof s[c-1]==`function`;if(!l&&!t())throw Error(`Callback required as last argument`);if(l){if(c<2)throw Error(`Too few arguments provided`);c===2?(o=i,i=r,r=a=void 0):c===3&&(r.getContext&&o===void 0?(o=a,a=void 0):(o=a,a=i,i=r,r=void 0))}else{if(c<1)throw Error(`Too few arguments provided`);return c===1?(i=r,r=a=void 0):c===2&&!r.getContext&&(a=i,i=r,r=void 0),new Promise(function(t,o){try{t(e(n.create(i,a),r,a))}catch(e){o(e)}})}try{let t=n.create(i,a);o(null,e(t,r,a))}catch(e){o(e)}}e.create=n.create,e.toCanvas=a.bind(null,r.render),e.toDataURL=a.bind(null,r.renderToDataURL),e.toString=a.bind(null,function(e,t,n){return i.render(e,n)})}))(),1);function mn({invite:e,onClose:t}){let[n,r]=(0,b.useState)(!1),i=(0,b.useRef)(null),a=typeof navigator<`u`&&!!navigator.share;(0,b.useEffect)(()=>{i.current&&pn.toCanvas(i.current,e.patientUrl,{width:208,margin:1}).catch(e=>console.warn(`QR render failed`,e))},[e.patientUrl]);async function o(){try{await navigator.clipboard.writeText(e.patientUrl),r(!0),setTimeout(()=>r(!1),2e3)}catch{}}async function s(){try{await navigator.share({title:`Cycle Intelligence invitation`,text:`Share your cycle chart with me (read-only) via Cycle Intelligence:`,url:e.patientUrl})}catch{}}let c=e.expiresAt?new Date(e.expiresAt*1e3).toLocaleDateString():null;return(0,j.jsx)(`div`,{style:{position:`fixed`,inset:0,background:`var(--scrim)`,zIndex:100,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:24},onClick:t,children:(0,j.jsxs)(`div`,{className:`mon-card`,style:{maxWidth:460,width:`100%`},onClick:e=>e.stopPropagation(),children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-head)`,fontSize:18,fontWeight:700,marginBottom:6},children:`Invitation ready`}),e.openLink?(0,j.jsxs)(`p`,{style:{fontSize:13,fontWeight:300,color:`var(--text-2)`,lineHeight:1.55,marginBottom:18},children:[`The group's link`,e.patientLabel?(0,j.jsxs)(j.Fragment,{children:[` for `,(0,j.jsx)(`strong`,{children:e.patientLabel})]}):``,`: give it to any number of patients. Each patient who accepts shares their chart with the group, read-only, and the group's members can open it. The link does not expire.`]}):(0,j.jsxs)(`p`,{style:{fontSize:13,fontWeight:300,color:`var(--text-2)`,lineHeight:1.55,marginBottom:18},children:[`Send this to `,e.patientLabel?(0,j.jsx)(`strong`,{children:e.patientLabel}):`your patient`,` over a channel you trust — the link grants read-only access to their chart once they accept it. It is single-use`,c?` and expires on ${c}`:``,`.`]}),(0,j.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,marginBottom:18},children:(0,j.jsx)(`canvas`,{ref:i,style:{borderRadius:8}})}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,style:{flex:1},onClick:o,children:n?`Copied ✓`:`Copy link`}),a&&(0,j.jsx)(`button`,{className:`mon-btn mon-btn-ghost`,style:{flex:1},onClick:s,children:`Share…`}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-ghost`,onClick:t,children:`Done`})]})]})})}function hn(){let{connection:e,displayName:t}=M(),n=l(),[r,i]=(0,b.useState)(null),[a,o]=(0,b.useState)({}),[s,c]=(0,b.useState)(null),[u,d]=(0,b.useState)(!1),[f,p]=(0,b.useState)(null),m=(0,b.useCallback)(async()=>{if(e)try{let t=await De(e);i(t),c(null);let n=t.filter(A),r=await Promise.all(n.map(e=>Fe(e,zt(e.inviteEventId)).catch(()=>0))),a={};n.forEach((e,t)=>{a[e.inviteEventId]=r[t]??0}),o(a)}catch(e){c(e.message)}},[e]);(0,b.useEffect)(()=>{m().catch(()=>{})},[m]),(0,b.useEffect)(()=>{let e=setInterval(()=>{m().catch(()=>{})},2e4);return()=>clearInterval(e)},[m]);async function h(){if(!e)return;let n=window.prompt(`Your private label for this patient (only you see it):`);if(n!==null){d(!0);try{p(await Ee(e,{displayName:t||`Your practitioner`,patientLabel:n.trim()||void 0})),await m()}catch(e){c(e.message)}finally{d(!1)}}}return(0,j.jsxs)(`div`,{className:`mon-main`,children:[(0,j.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-start`,justifyContent:`space-between`},children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h1`,{className:`mon-page-title`,children:`Patients`}),(0,j.jsx)(`p`,{className:`mon-page-sub`,children:`Patients who accepted your invitation share their cycle chart with you, read-only.`})]}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,onClick:h,disabled:u||!e,children:u?`Creating…`:`Invite a patient`})]}),s&&(0,j.jsx)(`div`,{className:`mon-card`,style:{marginBottom:16,borderColor:`var(--danger)`},children:(0,j.jsxs)(`span`,{className:`mon-status`,children:[(0,j.jsx)(`span`,{className:`mon-status-dot err`}),` `,s]})}),r===null&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Loading…`}),r!==null&&r.length===0&&(0,j.jsx)(`div`,{className:`mon-card`,children:(0,j.jsxs)(`div`,{className:`mon-empty`,children:[`No invitations yet.`,(0,j.jsx)(`br`,{}),`Use `,(0,j.jsx)(`strong`,{children:`Invite a patient`}),` to create a single-use invitation link.`]})}),r!==null&&r.length>0&&(0,j.jsxs)(`table`,{className:`mon-table`,children:[(0,j.jsx)(`thead`,{children:(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`th`,{children:`Patient`}),(0,j.jsx)(`th`,{children:`Status`}),(0,j.jsx)(`th`,{children:`Account`}),(0,j.jsx)(`th`,{children:`Invited`})]})}),(0,j.jsx)(`tbody`,{children:r.map(e=>(0,j.jsxs)(`tr`,{onClick:()=>A(e)&&n(`/patients/${e.inviteEventId}`),style:{cursor:A(e)?`pointer`:`default`},title:A(e)?`View chart`:`Waiting for the patient to accept`,children:[(0,j.jsxs)(`td`,{children:[e.patientLabel||(0,j.jsx)(`span`,{style:{color:`var(--text-3)`},children:`—`}),(a[e.inviteEventId]??0)>0&&(0,j.jsx)(`span`,{className:`chat-unread`,title:`${a[e.inviteEventId]} unread message${a[e.inviteEventId]===1?``:`s`}`,children:a[e.inviteEventId]})]}),(0,j.jsx)(`td`,{children:A(e)?(0,j.jsxs)(`span`,{className:`mon-badge active`,children:[(0,j.jsx)(`span`,{className:`mon-badge-dot`}),`Active`]}):(0,j.jsxs)(`span`,{className:`mon-badge pending`,children:[(0,j.jsx)(`span`,{className:`mon-badge-dot`}),`Pending`]})}),(0,j.jsx)(`td`,{children:e.counterparty?.username??(0,j.jsx)(`span`,{style:{color:`var(--text-3)`},children:`—`})}),(0,j.jsx)(`td`,{children:e.createdAt?new Date(e.createdAt*1e3).toLocaleDateString():`—`})]},e.inviteEventId))})]}),f&&(0,j.jsx)(mn,{invite:f,onClose:()=>p(null)})]})}var gn=`bigelow`,_n={bleeding:`body-vulva-bleeding`,mucus:`body-vulva-mucus-inspect`,hormone_e3g:`body-urine-hormones-e3g`,hormone_lh:`body-urine-hormones-lh`,hormone_pdg:`body-urine-hormones-pdg`,hormone_fsh:`body-urine-hormones-fsh`,period_start:`fertility-cycles-start`,period_end:`fertility-cycles-period-end`,peak_day:`fertility-cycles-peak-day`,ovulation_day:`fertility-cycles-ovulation`,fertile_window:`fertility-cycles-fertile-window`,intercourse:`fertility-sexual-activity`,sym_insomnia:`symptom-sleep-insomnia`,sym_mood:`wellbeing-mood`,sym_high_libido:`wellbeing-sex-drive`,bbt:`body-temperature-basal`,lh_monitor:`fertility-monitor-lh-marquette`,ttc_tta:`fertility-ttc-tta`,opk_pn:`fertility-test-opk`,ci_peak_source:`fertility-ci-custom-peak-source`,ci_intercourse_no:`fertility-ci-custom-intercourse-no`,ci_not_cycle_start:`fertility-ci-custom-not-cycle-start`,ci_notes:`fertility-ci-custom-notes`,ci_card_values:`fertility-ci-custom-card-values`},F={kind:`severity`},vn=e=>{let t=e?.vectors?.valence;return typeof t==`number`?t:void 0},yn=[{key:`ovulation_pain`,icon:`🎯`,i18nKey:`sym_ovulation_pain`,hdsKey:`symptom-pain-ovulation`},{key:`cramps`,icon:`💫`,i18nKey:`sym_cramps`,hdsKey:`symptom-gastrointestinal-cramps-severity`,write:F},{key:`headache`,icon:`🤕`,i18nKey:`sym_headache`,hdsKey:`symptom-pain-headache-severity`,write:F},{key:`breast_tender`,icon:`🩺`,i18nKey:`sym_breast_tender`,hdsKey:`symptom-pain-sore-breasts-severity`,write:F},{key:`fatigue`,icon:`😴`,i18nKey:`sym_fatigue`,hdsKey:`symptom-general-fatigue-severity`,write:F},{key:`high_energy`,icon:`⚡`,i18nKey:`sym_high_energy`,hdsKey:`wellbeing-energy-high`},{key:`bloating`,icon:`🫧`,i18nKey:`sym_bloating`,hdsKey:`symptom-gastrointestinal-bloating-severity`,write:F},{key:`nausea`,icon:`🤢`,i18nKey:`sym_nausea`,hdsKey:`symptom-gastrointestinal-nausea-severity`,write:F},{key:`mood_happy`,icon:`😊`,i18nKey:`sym_mood_happy`,hdsKey:`wellbeing-mood`,write:{kind:`value`,content:{vectors:{valence:.75}},matches:e=>(vn(e)??0)>.5}},{key:`mood_low`,icon:`😔`,i18nKey:`sym_mood_low`,hdsKey:`wellbeing-mood`,write:{kind:`value`,content:{vectors:{valence:.25}},matches:e=>(vn(e)??1)<.5}},{key:`acne`,icon:`🔴`,i18nKey:`sym_acne`,hdsKey:`body-skin-acne`},{key:`backache`,icon:`🦴`,i18nKey:`sym_backache`,hdsKey:`symptom-pain-backache-severity`,write:F},{key:`insomnia`,icon:`🌙`,i18nKey:`sym_insomnia`,hdsKey:`symptom-sleep-insomnia-severity`,write:F},{key:`high_libido`,icon:`❤️‍🔥`,i18nKey:`sym_high_libido`,hdsKey:`wellbeing-sex-drive`,write:{kind:`value`,content:.75,matches:e=>typeof e==`number`&&e>=.75}}];function I(e){return e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`)}function bn(e){let[t,n,r]=e.split(`-`);return new Date(Number(t),Number(n)-1,Number(r),12,0,0)}function xn(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),n}function Sn(e,t){return Math.round((t.getTime()-e.getTime())/(1e3*60*60*24))}function Cn(e,t){return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()}function wn(e){let t=new Date(e*1e3);return t.getUTCFullYear()+`-`+String(t.getUTCMonth()+1).padStart(2,`0`)+`-`+String(t.getUTCDate()).padStart(2,`0`)}var Tn={getPreferredNfpMethod:()=>gn,getCervicalFluidEngine:()=>null};function En(e){Tn=e}var Dn=`cycle-intelligence`;function On(e){let t=e.clientData?.[Dn];return typeof t==`object`&&!!t}function kn(e){let t=e.clientData?.[Dn]?.day;return typeof t==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(t)?t:null}var An=`marquette-simplified`;function jn(e){if(e?.key!==`bigelow`)return null;let t=Number(e.sourceData);return t===1||t===2||t===3||t===4?t:null}var Mn=[0,.08,.2,.35,.55,.75,.95];function Nn(e){switch(e){case`bigelow`:return`bigelow`;case`marquette`:case`marquette-simplified`:return`marquette`;case`creighton`:return`creighton`;case`sympto-thermal`:return`sympto-thermal`;case`billings`:return`billings`;case`femm`:return`femm`;default:return null}}function Pn(e){if(!e)return!1;if(e.method===`bigelow`)return Number(e.observation)===4;let t=Nn(e.method);if(!t)return!1;let n=Tn.getCervicalFluidEngine();if(n?.toVector)try{let r=n.toVector(t,e.observation);return(r.lubricative??0)>=.8||(r.stretchability??0)>=.9}catch{}let r=String(e.observation);return r===`8`||r===`7`||r===`eggWhite`||r===`watery`||r===`peak`||r===`4`||r.startsWith(`10`)}function Fn(e){if(!e)return null;if(e.method===`bigelow`){let t=Number(e.observation);return t===1||t===2||t===3||t===4?t:null}if(Pn(e))return 4;let t=Nn(e.method),n=Tn.getCervicalFluidEngine();if(t&&n?.toVector)try{let r=n.toVector(t,e.observation),i=Math.max(r.lubricative??0,r.stretchability??0,r.wetness??0);return i>=.5?3:i>=.2?2:1}catch{}return 2}var In=null;function Ln(){let e=y.getHDSModel();if(In&&In.model===e)return In.map;let t={};for(let[n,r]of Object.entries(_n))try{let i=e.itemsDefs.forKey(r,!1)?.eventTemplate?.()?.streamIds;t[n]=Array.isArray(i)&&i[0]?i[0]:r}catch{t[n]=r}return e.isLoaded&&(In={model:e,map:t}),t}function Rn(e){return e.slice().sort((e,t)=>Number(On(e))-Number(On(t))||(e.time??0)-(t.time??0)||(e.modified??0)-(t.modified??0))}var zn=null;function Bn(){let e=y.getHDSModel();if(zn&&zn.model===e)return zn.map;let t=new Map;for(let n of yn){if(!n.hdsKey)continue;let r=n.hdsKey;try{let t=e.itemsDefs.forKey(n.hdsKey,!1)?.eventTemplate?.()?.streamIds?.[0];t&&(r=t)}catch{}t.set(r,[...t.get(r)??[],n])}return e.isLoaded&&(zn={model:e,map:t}),t}function Vn(e){let t=Ln(),n={bleeding:null,periodStart:!1,lh:null,lh_pn:null,lhPeakDay:!1,lhPeakHormone:!1,lhPeakMonitor:!1,hormones:{},mucus:null,bbt:``,symptoms:[],intercourse:null,intention:``,motivation:0,notes:``,customValues:void 0},r=Bn(),i=(e,n)=>Array.isArray(e.streamIds)&&e.streamIds.includes(t[n]);for(let t of Rn(e)){let e=t.streamIds?.[0];if(!e)continue;if(i(t,`bleeding`)&&typeof t.content==`number`){let e=0,r=1/0;for(let n=0;n<Mn.length;n++){let i=Math.abs(t.content-Mn[n]);i<r&&(r=i,e=n)}n.bleeding=e;continue}if(i(t,`period_start`)){n.periodStart=!0;continue}if(i(t,`peak_day`)){n.lhPeakDay=!0,n.lhPeakMonitor=!0;continue}if(i(t,`lh_monitor`)){let e=t.content?.value;e===0?n.lh=`low`:e===1?n.lh=`high`:e===2&&(n.lh=`peak`);continue}if(i(t,`mucus`)){let e=t.content,r=jn(e?.source);if(r!==null){n.mucus={method:`bigelow`,observation:r};continue}let i=e?.vectors,a=Tn.getPreferredNfpMethod(),o=a===`bigelow`?An:a,s=Nn(o),c=Tn.getCervicalFluidEngine();if(i&&s&&c)try{let{data:e}=c.fromVector(s,i);(typeof e==`number`||typeof e==`string`&&e.length>0)&&(n.mucus={method:o,observation:e})}catch{}else if(e?.source?.key&&(typeof e.source.sourceData==`string`||typeof e.source.sourceData==`number`)){let t=e.source.key,r=e.source.sourceData,i=null;t===`marquette`?i=r===`1`||r===`3`||r===`5`||r===`8`?`marquette-simplified`:`marquette`:t===`creighton`?i=`creighton`:t===`sympto-thermal`?i=`sympto-thermal`:t===`billings`?i=`billings`:t===`femm`&&(i=`femm`),i&&(n.mucus={method:i,observation:r})}continue}if(i(t,`bbt`)&&typeof t.content==`number`){n.bbt=String(t.content);continue}if(i(t,`hormone_e3g`)&&typeof t.content==`number`){n.hormones={...n.hormones||{},e3g:t.content/.446};continue}if(i(t,`hormone_lh`)&&typeof t.content==`number`){n.hormones={...n.hormones||{},lh:t.content};continue}if(i(t,`hormone_pdg`)&&typeof t.content==`number`){n.hormones={...n.hormones||{},pdg:t.content};continue}if(i(t,`hormone_fsh`)&&typeof t.content==`number`){n.hormones={...n.hormones||{},fsh:t.content};continue}if(i(t,`intercourse`)&&typeof t.content==`string`&&t.content.length>0){n.intercourse=`yes`,n.intercourseKind=t.content;continue}if(i(t,`ttc_tta`)){let e=t.content?.value;typeof e==`number`&&(e<=4?(n.intention=`avoid`,n.motivation=Math.round((4-e)*2.5)):e===5?(n.intention=`avoid`,n.motivation=0):e===6?(n.intention=`tracking`,n.motivation=0):(n.intention=`achieve`,n.motivation=0));continue}let a=r.get(e);if(a){for(let e of a){let r=e.write??{kind:`presence`};if(!(r.kind===`value`&&!r.matches(t.content))){if(r.kind===`severity`&&typeof t.content==`number`){if(t.content<=0)continue;n.symptomSeverity={...n.symptomSeverity||{},[e.key]:t.content}}n.symptoms?.includes(e.key)||(n.symptoms=[...n.symptoms||[],e.key])}}continue}if(i(t,`opk_pn`)&&typeof t.content==`number`){t.content>=.5?n.lh_pn=`pos`:t.content<=-.5&&(n.lh_pn=`neg`);continue}if(i(t,`ci_peak_source`)){let e=t.content;n.lhPeakHormone=e===`hormone`||e===`both`,n.lhPeakMonitor=e===`monitor`||e===`both`;continue}if(i(t,`ci_not_cycle_start`)){n.notCycleStart=!0;continue}if(i(t,`ci_intercourse_no`)){n.intercourse||=`no`;continue}if(i(t,`ci_notes`)&&typeof t.content==`string`){n.notes=t.content;continue}if(i(t,`ci_card_values`)&&t.content&&typeof t.content==`object`){n.customValues=t.content;continue}}return n}function Hn(e){return kn(e)??wn(e.time??0)}function Un(e){if(e.length===0)return null;let t=Vn(e);return{bleeding:t.bleeding??null,periodStart:t.periodStart??!1,notCycleStart:t.notCycleStart??!1,intercourseKind:t.intercourseKind,lh:t.lh??null,lh_pn:t.lh_pn??null,lhPeakDay:t.lhPeakDay??!1,lhPeakHormone:t.lhPeakHormone??!1,lhPeakMonitor:t.lhPeakMonitor??!1,hormones:t.hormones??{},mucus:t.mucus??null,bbt:t.bbt??``,symptoms:t.symptoms??[],symptomSeverity:t.symptomSeverity,intercourse:t.intercourse??null,intention:t.intention??``,motivation:t.motivation??0,notes:t.notes??``,customValues:t.customValues,storage:`local`,savedAt:``}}function Wn(e){let t=new Map;for(let n of e){let e=Hn(n),r=t.get(e);r?r.push(n):t.set(e,[n])}let n=new Map;for(let[e,r]of t){let t=Un(r);t&&n.set(e,t)}return n}function Gn(){let e=new Set(Object.values(_n));for(let t of yn)t.hdsKey&&e.add(t.hdsKey);return[...e]}function Kn(){return y.getHDSModel().streams.getNecessaryListForItems(Gn(),{knowExistingStreamsIds:[]})}function qn(){try{let e=Kn(),t=new Set(e.map(e=>e.id)),n=e.filter(e=>!e.parentId||!t.has(e.parentId)).map(e=>e.id);if(n.length>0)return n}catch{}return[`body`,`fertility`,`symptom`,`wellbeing`]}var Jn=1e3;async function Yn(e){let t=[];for(let n=0;;n+=Jn){let r=await e.apiOne(`events.get`,{streams:qn(),fromTime:0,sortAscending:!0,limit:Jn,skip:n},`events`);if(t.push(...r??[]),!r||r.length<Jn)break}return Wn(t)}function Xn({inviteEventId:e}){let{connection:t}=M(),[n,r]=(0,b.useState)(null),[i,a]=(0,b.useState)(``),[o,s]=(0,b.useState)(!1),[c,l]=(0,b.useState)(null),u=(0,b.useCallback)(async()=>{if(t)try{r(await ze(t,e))}catch(e){l(e.message)}},[t,e]);(0,b.useEffect)(()=>{u().catch(()=>{})},[u]);async function d(){let n=i.trim();if(!(!n||!t)){s(!0);try{await Be(t,e,n),a(``),await u(),l(null)}catch(e){l(e.message)}finally{s(!1)}}}return(0,j.jsxs)(`div`,{className:`mon-card`,children:[(0,j.jsx)(`div`,{className:`card-title`,children:`Private notes`}),(0,j.jsx)(`p`,{style:{fontFamily:`var(--font-body)`,fontSize:12,fontWeight:300,color:`var(--text-3)`,marginBottom:12},children:`Stored in your own Health Data Safe account. Your patient cannot see these.`}),(0,j.jsx)(`textarea`,{className:`ai-input`,style:{width:`100%`,minHeight:80,marginBottom:8},placeholder:`Add a note…`,value:i,onChange:e=>a(e.target.value)}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,onClick:d,disabled:o||!i.trim(),children:o?`Saving…`:`Add note`}),c&&(0,j.jsx)(`p`,{style:{color:`var(--danger)`,fontSize:12,marginTop:8},children:c}),(0,j.jsxs)(`div`,{style:{marginTop:18},children:[n===null&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Loading…`}),n?.length===0&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`No notes yet.`}),n?.map(e=>(0,j.jsxs)(`div`,{style:{padding:`12px 0`,borderBottom:`0.5px solid var(--border)`},children:[(0,j.jsx)(`div`,{style:{fontFamily:`var(--font-head)`,fontSize:10,fontWeight:600,letterSpacing:`0.05em`,color:`var(--text-3)`,textTransform:`uppercase`,marginBottom:4},children:new Date(e.time*1e3).toLocaleString()}),(0,j.jsx)(`div`,{style:{fontFamily:`var(--font-body)`,fontSize:13,fontWeight:300,lineHeight:1.55,whiteSpace:`pre-wrap`},children:e.text})]},e.id))]})]})}function Zn({attachment:e,onClose:t}){if((0,b.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),!e)return null;let n=e.type.startsWith(`image/`),r=e.type===`application/pdf`;return(0,j.jsx)(`div`,{className:`att-overlay`,onClick:t,role:`dialog`,"aria-modal":`true`,children:(0,j.jsxs)(`div`,{className:`att-frame`,onClick:e=>e.stopPropagation(),children:[(0,j.jsxs)(`div`,{className:`att-bar`,children:[(0,j.jsx)(`span`,{className:`att-name`,title:e.fileName,children:e.fileName}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,j.jsx)(`a`,{className:`att-action`,href:e.url,target:`_blank`,rel:`noreferrer`,download:e.fileName,children:`Download`}),(0,j.jsx)(`button`,{className:`att-action`,onClick:t,"aria-label":`Close`,children:`✕`})]})]}),(0,j.jsxs)(`div`,{className:`att-body`,children:[n&&(0,j.jsx)(`img`,{src:e.url,alt:e.fileName}),r&&(0,j.jsx)(`iframe`,{src:e.url,title:e.fileName}),!n&&!r&&(0,j.jsxs)(`div`,{className:`att-fallback`,children:[(0,j.jsx)(`p`,{children:`Can't preview this file type.`}),(0,j.jsxs)(`a`,{className:`mon-btn mon-btn-primary`,href:e.url,target:`_blank`,rel:`noreferrer`,download:e.fileName,children:[`Download `,e.fileName]})]})]})]})})}var Qn=(0,j.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,j.jsx)(`path`,{d:`M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z`}),(0,j.jsx)(`polyline`,{points:`14 2 14 8 20 8`})]});function $n({attachments:e,onView:t}){return(0,j.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6,marginTop:4},children:e.map(e=>e.type.startsWith(`image/`)?(0,j.jsx)(`img`,{className:`att-thumb`,src:e.url,alt:e.fileName,onClick:()=>t(e)},e.id):(0,j.jsxs)(`button`,{className:`att-chip`,onClick:()=>t(e),title:e.fileName,children:[Qn,(0,j.jsx)(`span`,{className:`att-chip-name`,children:e.fileName})]},e.id))})}function er({invite:e}){let[t,n]=(0,b.useState)(null),[r,i]=(0,b.useState)(null),[a,o]=(0,b.useState)(``),[s,c]=(0,b.useState)(!1),[l,u]=(0,b.useState)(null),[d,f]=(0,b.useState)(null),p=(0,b.useRef)(null),m=(0,b.useRef)(null),h=(0,b.useCallback)(async()=>{let t=Oe(e);if(!t){u(`No data grant on this invitation.`);return}try{let a=r??await je(t);if(!a){u(`Chat is not enabled on this relationship.`);return}r||i(a);let o=await Me(t,a);n(o),Bt(e.inviteEventId,E(o,Math.floor(Date.now()/1e3))),u(null)}catch(e){u(e.message)}},[e,r]);(0,b.useEffect)(()=>{h().catch(()=>{})},[h]),(0,b.useEffect)(()=>{let e=setInterval(()=>{h().catch(()=>{})},15e3);return()=>clearInterval(e)},[h]),(0,b.useEffect)(()=>{p.current?.scrollIntoView({behavior:`smooth`})},[t?.length]);async function g(){let t=a.trim(),n=Oe(e);if(!(!t||!n||!r)){c(!0);try{await Pe(n,r,t),o(``),await h()}catch(e){u(e.message)}finally{c(!1)}}}async function _(t){let n=t.target.files?.[0];t.target.value=``;let i=Oe(e);if(!(!n||!i||!r)){c(!0);try{await Ne(i,r,n,a.trim()),o(``),await h()}catch(e){u(e.message)}finally{c(!1)}}}return(0,j.jsxs)(`div`,{className:`mon-card`,children:[(0,j.jsx)(`div`,{className:`card-title`,children:`Chat`}),(0,j.jsx)(`p`,{style:{fontFamily:`var(--font-body)`,fontSize:12,fontWeight:300,color:`var(--text-3)`,marginBottom:12},children:`Messages are stored in your patient's account — they can read and revoke them.`}),(0,j.jsxs)(`div`,{style:{maxHeight:380,overflowY:`auto`,display:`flex`,flexDirection:`column`,gap:10,padding:`4px 0 12px`},children:[t===null&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Loading…`}),t?.length===0&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`No messages yet — say hello.`}),t?.map(e=>(0,j.jsxs)(`div`,{className:`msg ${e.mine?`user`:`ai`}`,style:{alignSelf:e.mine?`flex-end`:`flex-start`},children:[e.text&&(0,j.jsx)(`div`,{className:`msg-bubble`,title:new Date(e.time*1e3).toLocaleString(),children:e.text}),e.attachments&&(0,j.jsx)($n,{attachments:e.attachments,onView:f})]},e.id)),(0,j.jsx)(`div`,{ref:p})]}),l&&(0,j.jsx)(`p`,{style:{color:`var(--danger)`,fontSize:12,marginBottom:8},children:l}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`flex-end`,borderTop:`0.5px solid var(--border)`,paddingTop:12},children:[(0,j.jsx)(`input`,{ref:m,type:`file`,accept:`image/*,application/pdf`,style:{display:`none`},onChange:_}),(0,j.jsx)(`button`,{className:`chat-attach-btn`,title:`Attach a document or photo`,onClick:()=>m.current?.click(),disabled:s||!r,children:(0,j.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`20`,height:`20`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,j.jsx)(`path`,{d:`M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48`})})}),(0,j.jsx)(`textarea`,{className:`ai-input`,style:{flex:1,minHeight:38},placeholder:`Message your patient…`,value:a,onChange:e=>o(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),g().catch(()=>{}))}}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,onClick:g,disabled:s||!a.trim()||!r,children:s?`Sending…`:`Send`})]}),(0,j.jsx)(Zn,{attachment:d,onClose:()=>f(null)})]})}var tr=3,nr=14,rr=[{key:`e3g`,label:`E3G`,max:250},{key:`lh`,label:`LH`,max:50},{key:`pdg`,label:`PdG`,max:50},{key:`fsh`,label:`FSH`,max:80}];function ir(e){let t=e?.bbt?parseFloat(e.bbt):NaN;return Number.isFinite(t)&&t>0?t:null}function ar(e){let t=e?.bleeding===null||e?.bleeding===void 0?0:Number(e.bleeding);return t>=1?Math.min(6,t):null}function or(e,t,n){let r=e.cycleStarts;if(r.length===0)return{start:xn(n,-nr),end:null};let i=Math.min(Math.max(0,t),r.length-1),a=r[i+1],o=a?xn(a,-1):null;return{start:r[i],end:o&&o<n?o:null}}function sr(e,t,n,r=new Date){let{start:i,end:a}=or(e,t,r),o=a?Sn(i,a)+1:Math.max(e.avgLength,Sn(i,r)+1+tr,28),s=[];for(let e=0;e<o;e++){let t=xn(i,e),a=I(t),o=Cn(t,r),c=!o&&t>r,l=c?null:n.getLogEntry(a);s.push({cycleDay:e+1,date:t,key:a,isToday:o,future:c,entry:l,bleeding:ar(l),mucus:Fn(l?.mucus??null),temperature:ir(l)})}return s}var cr={c:{min:36,max:37.2,step:.2},f:{min:96.8,max:99.2,step:.4}};function lr(e,t=`c`){let{min:n,max:r,step:i}=cr[t],a=Math.min(n,...e),o=Math.max(r,...e),s=Math.floor(a/i+1e-9),c=Math.ceil(o/i-1e-9),l=e=>Number((e*i).toFixed(1)),u=[];for(let e=s;e<=c;e+=2)u.push(l(e));return{min:l(s),max:l(c),ticks:u}}function ur(e,t,n,r,i){let a=n===t?0:(e-t)/(n-t);return r+i-Math.min(1,Math.max(0,a))*i}function dr(e){return e.some(e=>e.entry!==null)}function fr(e,t,n,r,i){return i||t===n?!0:e!==1&&e%7!=0?!1:n<0||Math.abs(t-n)*r>=21}function pr(e,t){return t===`f`?e*9/5+32:e}var mr=33,hr=26,gr=420,_r=.3,vr=.72,yr=4,br=21,xr=54,Sr=21,Cr=13,wr=`(orientation: landscape) and (max-height: 520px)`,Tr=[{id:`days`,height:42},{id:`bleeding`,height:33},{id:`mucus`,height:33},{id:`monitor`,height:33},{id:`temperature`,height:110},{id:`hormones`,height:110},{id:`intercourse`,height:26}],Er=[{id:`days`,height:33},{id:`bleeding`,height:26},{id:`mucus`,height:26},{id:`monitor`,height:26},{id:`temperature`,height:68},{id:`hormones`,height:68},{id:`intercourse`,height:21}],Dr=[{id:`days`,height:26},{id:`bleeding`,height:21},{id:`mucus`,height:21},{id:`monitor`,height:21},{id:`temperature`,height:68},{id:`hormones`,height:68}],Or=13;function kr(e){let t={},n=0;for(let r of e)t[r.id]=n,n+=r.height;return t.end=n,t}function Ar(){let e=(0,b.useRef)(null),[t,n]=(0,b.useState)(0);return(0,b.useEffect)(()=>{let t=e.current;if(!t||(n(t.clientWidth),typeof ResizeObserver>`u`))return;let r=new ResizeObserver(()=>n(t.clientWidth));return r.observe(t),()=>r.disconnect()},[]),[e,t]}function jr(){let[e,t]=(0,b.useState)(()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(wr).matches);return(0,b.useEffect)(()=>{if(typeof window.matchMedia!=`function`)return;let e=window.matchMedia(wr),n=()=>t(e.matches);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}function Mr({projection:e,cycleIndex:t,log:n,labels:r,ariaLabel:i,fit:a=!1,locale:o,temperatureUnit:s=`c`,onSelectDay:c,onOpen:l}){let[u,d]=Ar(),f=(0,b.useMemo)(()=>sr(e,t,n),[e,t,n,n.syncVersion]),p=jr(),m=a?Dr:p?Er:Tr,h=kr(m),g=h.end,_=!a&&d>0&&d/f.length>=Cr,v=a||_?Math.max(yr,Math.min(xr,d/f.length||yr)):d>0&&d<gr?hr:mr,y=v*f.length,x=v>=Sr,S=l!==void 0&&v<br,C=e=>e*v+v/2,w=e=>m.find(t=>t.id===e)?.height??0,ee=e=>m.some(t=>t.id===e),te=w(`days`),ne=a?17:Math.round(te*.43),T=te-7,re=(e,t)=>{let n=t.length*3.8;return Math.min(Math.max(C(e),n),Math.max(n,y-n))},E=f.findIndex(e=>e.isToday),ie=f.findIndex(e=>e.future);(0,b.useEffect)(()=>{let e=u.current;if(!e||a)return;let t=E>=0?C(E)-e.clientWidth*vr:e.scrollWidth;e.scrollLeft=Math.max(0,t)},[t,f.length,a,v]);let ae=e=>pr(e,s),D=lr(f.flatMap(e=>e.temperature===null?[]:[ae(e.temperature)]),s),oe=h.temperature+Or,se=w(`temperature`)-Or*2,O=e=>ur(e,D.min,D.max,oe,se),ce=h.hormones+Or,le=w(`hormones`)-Or*2,ue=(0,b.useMemo)(()=>new Intl.DateTimeFormat(o,{day:`numeric`}),[o]),de=(0,b.useMemo)(()=>new Intl.DateTimeFormat(o,{month:`short`}),[o]),fe=(0,b.useMemo)(()=>new Intl.DateTimeFormat(o,{weekday:`long`,day:`numeric`,month:`long`}),[o]),pe=(e,t)=>e.date.getDate()===1||t===0?de.format(e.date):ue.format(e.date);return(0,j.jsxs)(`div`,{className:`cycle-chart${a?` cycle-chart--fit`:``}`,children:[(0,j.jsx)(`div`,{className:`cycle-chart-labels`,"aria-hidden":`true`,children:m.map(e=>(0,j.jsxs)(`div`,{className:`cycle-chart-label cycle-chart-label--${e.id}`,style:{height:e.height},children:[e.id===`temperature`&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`span`,{children:r.temperature}),D.ticks.map(e=>(0,j.jsx)(`span`,{className:`cycle-chart-tick`,style:{top:O(e)-h.temperature},children:e.toFixed(1)},e))]}),e.id===`hormones`&&(0,j.jsx)(`span`,{className:`cycle-chart-hormone-names`,children:rr.map(e=>(0,j.jsx)(`span`,{className:`cycle-chart-hormone-name cc-ink--${e.key}`,children:e.label},e.key))}),e.id!==`days`&&e.id!==`temperature`&&e.id!==`hormones`&&(0,j.jsx)(`span`,{children:r[e.id]})]},e.id))}),(0,j.jsxs)(`div`,{className:`cycle-chart-scroll`,ref:u,children:[(0,j.jsxs)(`svg`,{className:`cycle-chart-svg`,width:y,height:g,viewBox:`0 0 ${y} ${g}`,role:`img`,"aria-label":i,children:[ie>=0&&(0,j.jsx)(`rect`,{className:`cc-future`,x:ie*v,y:0,width:y-ie*v,height:g}),E>=0&&(0,j.jsx)(`rect`,{className:`cc-today`,x:E*v,y:0,width:v,height:g,rx:Math.min(8,v/2)}),x&&f.map((e,t)=>t>0&&(0,j.jsx)(`line`,{className:`cc-grid`,x1:t*v,x2:t*v,y1:h.bleeding,y2:g},e.key)),m.slice(1).map(e=>(0,j.jsx)(`line`,{className:`cc-rule`,x1:0,x2:y,y1:h[e.id],y2:h[e.id]},e.id)),D.ticks.map(e=>(0,j.jsx)(`line`,{className:`cc-grid`,x1:0,x2:y,y1:O(e),y2:O(e)},e)),f.map((e,t)=>fr(e.cycleDay,t,E,v,x)&&(0,j.jsxs)(`g`,{children:[(0,j.jsx)(`text`,{className:`cc-daynum${e.isToday?` cc-daynum--today`:``}`,x:re(t,String(e.cycleDay)),y:ne,children:e.cycleDay}),!a&&(0,j.jsx)(`text`,{className:`cc-date`,x:re(t,pe(e,t)),y:T,children:pe(e,t)})]},e.key)),f.map((e,t)=>{if(e.bleeding===null)return null;let n=w(`bleeding`),r=5+e.bleeding*((n-11)/6),i=Math.max(5,Math.min(18,v-4));return(0,j.jsx)(`rect`,{className:`cc-bleed cc-bleed-${e.bleeding}`,x:C(t)-i/2,y:h.bleeding+n-3-r,width:i,height:r,rx:Math.min(4,i/2)},e.key)}),f.map((e,t)=>{if(e.mucus===null)return null;let n=h.mucus+w(`mucus`)/2,r=Math.min(w(`mucus`)/2-4,v/2-1.5)*(.4+e.mucus*.15);return(0,j.jsxs)(`g`,{children:[e.mucus===4&&(0,j.jsx)(`circle`,{className:`cc-mucus-ring`,cx:C(t),cy:n,r:r+2.2}),(0,j.jsx)(`circle`,{className:`cc-mucus cc-mucus-${e.mucus}`,cx:C(t),cy:n,r})]},e.key)}),f.map((e,t)=>{let n=e.entry?.lh,i=e.entry?.lhPeakDay===!0;if(!n&&!i)return null;let a=w(`monitor`),o=Math.max(6,Math.min(a-10,v-4)),s=h.monitor+a/2,c=n?r.monitorLetters[n===`low`?0:n===`high`?1:2]:``;return(0,j.jsxs)(`g`,{children:[n&&(0,j.jsx)(`rect`,{className:`cc-lh cc-lh-${n}`,x:C(t)-o/2,y:s-o/2,width:o,height:o,rx:Math.min(5,o/3)}),n&&x&&(0,j.jsx)(`text`,{className:`cc-lh-letter cc-lh-letter-${n}`,x:C(t),y:s+3.5,children:c}),i&&(0,j.jsx)(`path`,{className:`cc-lh-mark`,d:`M${C(t)-4} ${h.monitor+1.5}h8l-4 5z`})]},e.key)}),(0,j.jsx)(`polyline`,{className:`cc-temp-line`,points:f.flatMap((e,t)=>e.temperature===null?[]:[`${C(t)},${O(ae(e.temperature))}`]).join(` `)}),f.map((e,t)=>e.temperature!==null&&(0,j.jsx)(`circle`,{className:`cc-temp-dot`,cx:C(t),cy:O(ae(e.temperature)),r:x?3.4:2.2},e.key)),rr.map(e=>{let t=f.flatMap((t,n)=>{let r=t.entry?.hormones?.[e.key];return r?[{px:C(n),py:ur(r,0,e.max,ce,le),value:r}]:[]});if(t.length===0)return null;let n=t.reduce((e,t)=>t.value>e.value?t:e,t[0]),r=t[t.length-1];return(0,j.jsxs)(`g`,{className:`cc-hormone cc-hormone--${e.key}`,children:[(0,j.jsx)(`polyline`,{className:`cc-hormone-line`,points:t.map(e=>`${e.px},${e.py}`).join(` `)}),t.map(e=>(0,j.jsx)(`circle`,{className:`cc-hormone-dot`,cx:e.px,cy:e.py,r:x?2.8:1.9},e.px)),x&&!a&&[...new Set([n,r])].filter(t=>t.value>=e.max*_r).map(e=>(0,j.jsx)(`text`,{className:`cc-value`,x:e.px,y:e.py-7,children:Math.round(e.value*10)/10},e.px))]},e.key)}),ee(`intercourse`)&&f.map((e,t)=>e.entry?.intercourse===`yes`&&(0,j.jsx)(`circle`,{className:`cc-intercourse`,cx:C(t),cy:h.intercourse+w(`intercourse`)/2,r:4.5},e.key))]}),S&&(0,j.jsx)(`button`,{type:`button`,className:`cycle-chart-open`,"aria-label":r.open??i,onClick:l}),c&&!S&&(0,j.jsx)(`div`,{className:`cycle-chart-days`,style:{width:y},children:f.map(e=>(0,j.jsx)(`button`,{type:`button`,className:`cycle-chart-day`,style:{width:v},disabled:e.future,"aria-label":fe.format(e.date),title:fe.format(e.date),onClick:()=>c(e.date)},e.key))}),!dr(f)&&(0,j.jsx)(`div`,{className:`cycle-chart-empty`,children:r.empty})]})]})}var Nr={min:18,max:60},Pr=e=>!!e&&e.bleeding!==null&&Number(e.bleeding)>=2;function Fr(e,t){let n=e.getAllLogKeys().sort(),r=n.filter(t=>e.getLogEntry(t)?.periodStart);t?.lastPeriodDate&&r.push(t.lastPeriodDate);let i=[];for(let e of[...new Set(r)].sort()){let t=bn(e),n=i[i.length-1];(!n||Sn(n,t)>=18)&&i.push(t)}let a=[];for(let t of n){let n=e.getLogEntry(t);if(n?.notCycleStart||!Pr(n))continue;let r=bn(t),o=new Date(r);o.setDate(o.getDate()-1);let s=new Date(r);s.setDate(s.getDate()+1),!(Pr(e.getLogEntry(I(o)))||!Pr(e.getLogEntry(I(s))))&&[...i,...a].every(e=>Math.abs(Sn(e,r))>=18)&&a.push(r)}return{starts:[...i,...a].sort((e,t)=>e.getTime()-t.getTime()),inferred:a}}function Ir(e,t){let{starts:n,inferred:r}=Fr(e,t);if(n.length===0)return{computed:!0,cycleStarts:[],inferredStarts:[],avgLength:t?.avgLength||28,avgPeakDay:t?.avgPeakDay||14,bleedDays:t?.bleedDays||5,hasEnoughData:!1,cyclesUsed:0};let i=[];for(let e=1;e<n.length;e++){let t=Sn(n[e-1],n[e]);t>=Nr.min&&t<=Nr.max&&i.push(t)}let a=i.length>0?Math.round(i.reduce((e,t)=>e+t,0)/i.length):t?.avgLength||28,o=[];for(let t=0;t<n.length;t++){let r=n[t],i=t+1<n.length?n[t+1]:new Date(r.getTime()+a*864e5);for(let t=0;t<Sn(r,i);t++){let n=new Date(r);if(n.setDate(n.getDate()+t),e.getLogEntry(I(n))?.lhPeakDay){o.push(t);break}}}let s=o.length>0?Math.round(o.reduce((e,t)=>e+t,0)/o.length):t?.avgPeakDay||14,c=[];for(let t of n){let n=0;for(let r=0;r<10;r++){let i=new Date(t);i.setDate(i.getDate()+r);let a=e.getLogEntry(I(i));if(a?.bleeding&&Number(a.bleeding)>0)n++;else if(r>0)break}n>0&&c.push(n)}return{computed:!0,cycleStarts:n,inferredStarts:r,avgLength:a,avgPeakDay:s,bleedDays:c.length>0?Math.round(c.reduce((e,t)=>e+t,0)/c.length):t?.bleedDays||5,hasEnoughData:i.length>=1,cyclesUsed:i.length}}var Lr={bleeding:`Bleeding`,mucus:`Mucus`,monitor:`Monitor`,temperature:`°C`,hormones:`Hormones`,intercourse:`Intercourse`,empty:`No sign recorded in this cycle.`,monitorLetters:[`L`,`H`,`P`]};function Rr({entries:e}){let[t,n]=(0,b.useState)(0),r=(0,b.useMemo)(()=>({getLogEntry:t=>e.get(t)??null,getAllLogKeys:()=>Array.from(e.keys())}),[e]),i=(0,b.useMemo)(()=>Ir(r,null),[r]),a=i.cycleStarts.length;return(0,b.useEffect)(()=>{n(Math.max(0,a-1))},[a]),e.size===0?(0,j.jsx)(`div`,{className:`mon-card`,children:(0,j.jsx)(`div`,{className:`mon-empty`,children:`This patient hasn't recorded any observations yet.`})}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`div`,{className:`mon-figures`,children:[(0,j.jsx)(zr,{label:`Days recorded`,value:e.size}),(0,j.jsx)(zr,{label:`Cycles`,value:a}),(0,j.jsx)(zr,{label:`Avg length`,value:i.avgLength,unit:`d`}),(0,j.jsx)(zr,{label:`Avg peak day`,value:i.avgPeakDay})]}),(0,j.jsxs)(`div`,{className:`mon-card`,children:[(0,j.jsxs)(`div`,{className:`mon-chart-head`,children:[(0,j.jsx)(`div`,{className:`card-title`,children:`Cycle chart`}),a>1&&(0,j.jsxs)(`div`,{className:`mon-chart-pager`,children:[(0,j.jsx)(`button`,{className:`chart-nav-btn`,"aria-label":`Previous cycle`,onClick:()=>n(e=>Math.max(0,e-1)),disabled:t<=0,children:`‹`}),(0,j.jsxs)(`span`,{children:[`Cycle `,t+1,` / `,a]}),(0,j.jsx)(`button`,{className:`chart-nav-btn`,"aria-label":`Next cycle`,onClick:()=>n(e=>Math.min(a-1,e+1)),disabled:t>=a-1,children:`›`})]})]}),(0,j.jsx)(Mr,{projection:i,cycleIndex:t,log:r,labels:Lr,locale:`en`,ariaLabel:`Cycle ${t+1}: bleeding, mucus, monitor, temperature and hormones by day`})]})]})}function zr({label:e,value:t,unit:n}){return(0,j.jsxs)(`div`,{className:`mon-card`,children:[(0,j.jsx)(`div`,{className:`card-title`,children:e}),(0,j.jsxs)(`div`,{className:`mon-figure`,children:[t,n&&(0,j.jsxs)(`small`,{children:[` `,n]})]})]})}function Br(){let{inviteEventId:e}=r(),{connection:t}=M(),[n,i]=(0,b.useState)(null),[a,s]=(0,b.useState)(null),[c,l]=(0,b.useState)(null),[u,d]=(0,b.useState)(`chart`),f=(0,b.useCallback)(async()=>{if(!(!t||!e))try{let n=(await De(t)).find(t=>t.inviteEventId===e)??null;if(i(n),!n){l(`Invitation not found.`);return}if(!A(n)){l(`This patient has not accepted the invitation yet.`);return}let r=Oe(n);if(!r){l(`No data grant on this invitation.`);return}s(await Yn(r)),l(null)}catch(e){l(e.message)}},[t,e]);return(0,b.useEffect)(()=>{f().catch(()=>{})},[f]),(0,j.jsxs)(`div`,{className:`mon-main`,children:[(0,j.jsx)(o,{to:`/patients`,className:`mon-back`,children:`← Patients`}),(0,j.jsx)(`h1`,{className:`mon-page-title`,children:n?.patientLabel||n?.counterparty?.username||`Patient`}),(0,j.jsxs)(`p`,{className:`mon-page-sub`,children:[n?.counterparty?.username&&(0,j.jsxs)(j.Fragment,{children:[`Account `,(0,j.jsx)(`strong`,{children:n.counterparty.username}),` · `]}),`Read-only — you cannot modify this patient's data.`]}),c&&(0,j.jsx)(`div`,{className:`mon-card`,children:(0,j.jsxs)(`span`,{className:`mon-status`,children:[(0,j.jsx)(`span`,{className:`mon-status-dot warn`}),` `,c]})}),!c&&n&&(0,j.jsxs)(`div`,{className:`mon-tabs`,children:[(0,j.jsx)(`button`,{className:`mon-tab ${u===`chart`?`active`:``}`,onClick:()=>d(`chart`),children:`Chart`}),(0,j.jsx)(`button`,{className:`mon-tab ${u===`notes`?`active`:``}`,onClick:()=>d(`notes`),children:`Private notes`}),(0,j.jsx)(`button`,{className:`mon-tab ${u===`chat`?`active`:``}`,onClick:()=>d(`chat`),children:`Chat`})]}),!c&&n&&u===`notes`&&(0,j.jsx)(Xn,{inviteEventId:n.inviteEventId}),!c&&n&&u===`chat`&&(0,j.jsx)(er,{invite:n}),!c&&u===`chart`&&a===null&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Loading chart…`}),!c&&u===`chart`&&a!==null&&(0,j.jsx)(Rr,{entries:a})]})}var Vr=[{startOffset:-150,length:27,peakDay:13,bleedDays:5},{startOffset:-123,length:28,peakDay:14,bleedDays:5},{startOffset:-95,length:29,peakDay:15,bleedDays:4},{startOffset:-66,length:27,peakDay:13,bleedDays:5},{startOffset:-39,length:28,peakDay:14,bleedDays:5},{startOffset:-11,length:null,peakDay:14,bleedDays:5}],Hr=[5,4,4,2,1],Ur=[-6,-2,5,9];function Wr(e){let t=e;return()=>(t=(t*1664525+1013904223)%4294967296,t/4294967296)}function Gr(e){return{bleeding:null,periodStart:!1,lh:null,lh_pn:null,lhPeakDay:!1,lhPeakHormone:!1,lhPeakMonitor:!1,hormones:{},mucus:null,bbt:``,symptoms:[],intercourse:null,intention:``,motivation:0,notes:``,storage:`local`,savedAt:e}}function Kr(e){return e>=-1&&e<=0?4:e>=-3&&e<=1?3:e>=-5&&e<-3?2:1}function qr(e){return e===0?`peak`:e===-1||e===-2?`high`:e<-2?`low`:null}function Jr(e,t){return((e<=1?36.3:36.72)+t()*.18).toFixed(2)}function Yr(e,t){let n=e=>(t()-.5)*e,r=70+Math.max(0,1-Math.abs(e+1)/5)*150+(e>3?40:0)+n(16),i=e===0?38+n(8):Math.abs(e)===1?13+n(4):4.5+n(2),a=1.5+Math.min(1,Math.max(0,(e-1)/5))*Math.min(1,Math.max(.25,(13-e)/5))*13+n(1),o=(e===0?8:4.5)+n(1.5),s=e=>Math.round(Math.max(.5,e)*10)/10;return{e3g:s(r),lh:s(i),pdg:s(a),fsh:s(o),time:`07:10`}}function Xr(e,t,n,r){let i=Gr(r),a=t-e.peakDay;return t<=e.bleedDays?(i.bleeding=Hr[t-1]??1,i.periodStart=t===1,i):(i.mucus={method:`bigelow`,observation:Kr(a)},i.bbt=Jr(a,n),i.lh=qr(a),i.hormones=Yr(a,n),a===0&&(i.lhPeakDay=!0,i.lhPeakMonitor=!0),Ur.includes(a)&&(i.intercourse=`yes`),i)}function Zr(e=new Date){let t=new Date(e);t.setHours(23,59,59,999);let n=e.toISOString(),r=[];for(let[i,a]of Vr.entries()){let o=Wr(i+1),s=new Date(e);s.setHours(12,0,0,0),s.setDate(s.getDate()+a.startOffset);let c=a.length??a.peakDay;for(let e=0;e<c;e++){let i=new Date(s);if(i.setDate(i.getDate()+e),i>t)break;r.push({dateKey:I(i),entry:Xr(a,e+1,o,n)})}}return r}function Qr(){let e=(0,b.useMemo)(()=>new Map(Zr().map(e=>[e.dateKey,e.entry])),[]);return(0,j.jsxs)(`div`,{className:`mon-main`,children:[(0,j.jsx)(o,{to:`/`,className:`mon-back`,children:`← Back`}),(0,j.jsx)(`h1`,{className:`mon-page-title`,children:`Sample patient`}),(0,j.jsx)(`p`,{className:`mon-page-sub`,children:`Sample data: what she charts herself and what her device measures, on one chart. No real person.`}),(0,j.jsx)(Rr,{entries:e})]})}async function $r(e){let t=await de();if(t){let n=p.utils.decomposeAPIEndpoint(e,t);if(n.host)return n.host}try{return new URL(e).host.split(`.`).slice(1).join(`.`)}catch{return``}}function ei(){let{connection:e,displayName:t,username:n}=M(),{teams:r,unreachable:i,error:a,refresh:s,pending:c,addPending:l}=jt(),[u,d]=(0,b.useState)(``),[f,p]=(0,b.useState)(tt),[m,h]=(0,b.useState)(t||n||``),[g,_]=(0,b.useState)(!1),[v,y]=(0,b.useState)(null),[x,S]=(0,b.useState)(!1);(0,b.useEffect)(()=>{!m&&(t||n)&&h(t||n||``)},[t,n,m]);async function C(t){if(t.preventDefault(),e){y(null),_(!0);try{l(await gt(e,{group:ct(u,await $r(e.apiEndpoint)),teams:st(f),displayName:m.trim()||n||`A practitioner`})),d(``)}catch(e){y(e.message)}finally{_(!1)}}}async function w(){S(!0);try{await s()}finally{S(!1)}}return(0,j.jsxs)(`div`,{className:`mon-main`,children:[(0,j.jsx)(o,{to:`/patients`,className:`mon-back`,children:`← My own patients`}),(0,j.jsx)(`h1`,{className:`mon-page-title`,children:`Groups`}),(0,j.jsx)(`p`,{className:`mon-page-sub`,children:`A group is a Health Data Safe account shared by a practice or a research team. As a member, you invite patients on the group's behalf and open the charts they share with the group, read-only, in your own name.`}),(0,j.jsxs)(`div`,{className:`mon-card`,style:{marginBottom:16},children:[(0,j.jsx)(`div`,{className:`card-title`,children:`Your groups`}),r===null&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Reading your memberships…`}),r!==null&&r.length===0&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`You are not a member of any group yet.`}),r!==null&&r.length>0&&(0,j.jsx)(`ul`,{style:{listStyle:`none`,padding:0,margin:0},children:r.map(e=>(0,j.jsx)(`li`,{style:{padding:`8px 0`,borderBottom:`0.5px solid var(--border)`},children:(0,j.jsx)(o,{to:`/group/${encodeURIComponent(e.key)}`,children:kt(e,r)})},e.key))}),i.map(e=>(0,j.jsxs)(`p`,{className:`mon-status`,style:{marginTop:8},children:[(0,j.jsx)(`span`,{className:`mon-status-dot warn`}),` The group `,e.username,` could not be reached. Try again later.`]},e.username+e.host)),a&&(0,j.jsx)(`p`,{style:{color:`var(--danger)`,fontSize:12,marginTop:8},children:a}),r!==null&&r.length>0&&(0,j.jsxs)(`p`,{style:{fontSize:12,color:`var(--text-3)`,marginTop:12,lineHeight:1.5},children:[`To leave a group, open it and choose `,(0,j.jsx)(`strong`,{children:`Leave this group`}),` at the bottom of its page.`]})]}),c.map(e=>(0,j.jsx)(ti,{req:e,onCheck:w,checking:x},e.capabilityUrl)),(0,j.jsxs)(`div`,{className:`mon-card`,children:[(0,j.jsx)(`div`,{className:`card-title`,children:`Join a group`}),(0,j.jsxs)(`form`,{onSubmit:C,style:{display:`grid`,gap:12,maxWidth:460},children:[(0,j.jsxs)(`label`,{style:{display:`grid`,gap:4,fontSize:13},children:[`Group's Health Data Safe username`,(0,j.jsx)(`input`,{className:`ai-input`,value:u,onChange:e=>d(e.target.value),placeholder:`e.g. drbouchard-practice`,required:!0,autoCapitalize:`off`,autoCorrect:`off`,spellCheck:!1})]}),(0,j.jsxs)(`label`,{style:{display:`grid`,gap:4,fontSize:13},children:[`Teams (ask the administrator; usually "`,tt,`")`,(0,j.jsx)(`input`,{className:`ai-input`,value:f,onChange:e=>p(e.target.value),placeholder:tt,autoCapitalize:`off`,autoCorrect:`off`,spellCheck:!1})]}),(0,j.jsxs)(`label`,{style:{display:`grid`,gap:4,fontSize:13},children:[`Your name, as the administrator will see it`,(0,j.jsx)(`input`,{className:`ai-input`,value:m,onChange:e=>h(e.target.value)})]}),v&&(0,j.jsx)(`p`,{style:{color:`var(--danger)`,fontSize:12},children:v}),(0,j.jsx)(`div`,{children:(0,j.jsx)(`button`,{type:`submit`,className:`mon-btn mon-btn-primary`,disabled:g||!e||!u.trim(),children:g?`Asking…`:`Ask to join`})})]})]})]})}function ti({req:e,onCheck:t,checking:n}){let r=me(e.capabilityUrl),[i,a]=(0,b.useState)(!1),o=(0,b.useRef)(null);(0,b.useEffect)(()=>{o.current&&pn.toCanvas(o.current,r,{width:176,margin:1}).catch(e=>console.warn(`QR render failed`,e))},[r]);async function s(){try{await navigator.clipboard.writeText(r),a(!0),setTimeout(()=>a(!1),2e3)}catch{}}let c=e.expiresAt?new Date(e.expiresAt*1e3).toLocaleDateString():null;return(0,j.jsxs)(`div`,{className:`mon-card`,style:{marginBottom:16,borderColor:`var(--brand-bright)`},children:[(0,j.jsxs)(`div`,{className:`card-title`,children:[`Request to join `,e.group.username,` (`,e.teams.map(e=>ot(e)).join(`, `),`)`]}),(0,j.jsxs)(`p`,{style:{fontSize:13,fontWeight:300,lineHeight:1.55,marginBottom:12},children:[`Send this link to the group's administrator: they approve it on the Health Data Safe account app (Group members page), signed in as the group. You become a member once they approve it`,c?`; the link expires on ${c}`:``,`.`]}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,j.jsx)(`canvas`,{ref:o,style:{borderRadius:8}}),(0,j.jsxs)(`div`,{style:{flex:1,minWidth:220},children:[(0,j.jsx)(`textarea`,{className:`ai-input`,readOnly:!0,value:r,style:{width:`100%`,minHeight:72,fontSize:11,wordBreak:`break-all`},onFocus:e=>e.target.select()}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:8,marginTop:8},children:[(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,onClick:s,children:i?`Copied ✓`:`Copy link`}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-ghost`,onClick:t,disabled:n,children:n?`Checking…`:`Check now`})]}),(0,j.jsx)(`p`,{style:{fontSize:12,color:`var(--text-3)`,marginTop:8},children:`While Monitor stays open, it looks for the approval by itself.`})]})]})]})}function ni(){return(0,j.jsxs)(`p`,{style:{fontSize:12,color:`var(--text-3)`,marginTop:12,lineHeight:1.5},children:[`To leave a group, ask its administrator to end your membership on the`,` `,(0,j.jsx)(`a`,{href:fe(),target:`_blank`,rel:`noopener noreferrer`,children:`Health Data Safe account app`}),` `,`(Group members page). Your accesses to the group's patients are then removed.`]})}function ri({membership:e}){let{connection:t}=M(),{refresh:n}=jt(),r=l(),[i,a]=(0,b.useState)(!1),[o,s]=(0,b.useState)(!1),[c,u]=(0,b.useState)(!1),[d,f]=(0,b.useState)(null),p=e.group.username;async function m(){if(t){s(!0),f(null);try{await Dt(t,e),await n(),r(`/groups`)}catch(e){e instanceof Et?u(!0):f(`Could not leave the group: ${nt(e)??e.message}`),a(!1)}finally{s(!1)}}}return c?(0,j.jsx)(ni,{}):(0,j.jsxs)(`div`,{style:{marginTop:16,fontSize:13},children:[!i&&(0,j.jsx)(`button`,{className:`mon-btn mon-btn-ghost`,onClick:()=>a(!0),children:`Leave this group`}),i&&(0,j.jsxs)(`div`,{className:`mon-card`,style:{borderColor:`var(--danger)`},children:[(0,j.jsxs)(`p`,{style:{marginBottom:12},children:[`Leave `,(0,j.jsx)(`strong`,{children:p}),`? Your accesses to the group's patients end now, and only the group's administrator can let you in again. Your private notes stay on your own account.`]}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,onClick:m,disabled:o,children:o?`Leaving…`:`Leave the group`}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-ghost`,onClick:()=>a(!1),disabled:o,children:`Cancel`})]})]}),d&&(0,j.jsx)(`p`,{style:{color:`var(--danger)`,fontSize:12,marginTop:8},children:d})]})}var ii=e=>/research/i.test(ot(e));function ai(){let{groupKey:e=``}=r(),{teams:t,findTeam:n}=jt(),i=n(e),a=l(),[s,c]=(0,b.useState)(null),[u,d]=(0,b.useState)(null),[f,p]=(0,b.useState)(null),[m,h]=(0,b.useState)(!1),[g,_]=(0,b.useState)(``),[v,y]=(0,b.useState)(!0),[x,S]=(0,b.useState)(!1),[C,w]=(0,b.useState)(null),ee=i?.key,te=i?.membership.group.username??``,ne=i?!ii(i.team):!0;(0,b.useEffect)(()=>{_(te),y(ne)},[ee,te,ne]);let T=(0,b.useCallback)(async()=>{if(i)try{let[e,t]=await Promise.all([_t(i.membership,i.team),xt(i.membership,i.team)]);c(e),d(t),p(null)}catch(e){p(e.message)}},[i]);(0,b.useEffect)(()=>{T().catch(()=>{})},[T]),(0,b.useEffect)(()=>{let e=setInterval(()=>{T().catch(()=>{})},2e4);return()=>clearInterval(e)},[T]);async function re(){if(i){S(!0);try{w(await St(i.membership,i.team,{displayName:g.trim()||i.membership.group.username,chat:v})),await T()}catch(e){p(e.message)}finally{S(!1)}}}return t===null?(0,j.jsx)(`div`,{className:`mon-main`,children:(0,j.jsx)(`div`,{className:`mon-empty`,children:`Reading your memberships…`})}):i?(0,j.jsxs)(`div`,{className:`mon-main`,children:[(0,j.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-start`,justifyContent:`space-between`,gap:12},children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h1`,{className:`mon-page-title`,children:kt(i,t)}),(0,j.jsx)(`p`,{className:`mon-page-sub`,children:`Patients who accepted the group's link share their cycle chart with the group, read-only. You open each chart with an access in your own name, valid for 24 hours.`})]}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,onClick:()=>h(e=>!e),children:`Group invitation link`})]}),f&&(0,j.jsx)(`div`,{className:`mon-card`,style:{marginBottom:16,borderColor:`var(--danger)`},children:(0,j.jsxs)(`span`,{className:`mon-status`,children:[(0,j.jsx)(`span`,{className:`mon-status-dot err`}),` `,f]})}),m&&(0,j.jsxs)(`div`,{className:`mon-card`,style:{marginBottom:16},children:[(0,j.jsx)(`div`,{className:`card-title`,children:`The group's invitation links`}),(0,j.jsx)(`p`,{style:{fontSize:12,color:`var(--text-3)`,marginBottom:12},children:`A permanent link for any number of patients. They accept the group, not you.`}),u===null&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Loading…`}),u!==null&&u.length>0&&(0,j.jsx)(`ul`,{style:{listStyle:`none`,padding:0,margin:`0 0 16px`},children:u.map(e=>(0,j.jsxs)(`li`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`8px 0`,borderBottom:`0.5px solid var(--border)`,fontSize:13},children:[(0,j.jsxs)(`span`,{children:[e.patientLabel||`—`,` · `,e.chat?`chat on`:`no chat`,e.createdAt?` · ${new Date(e.createdAt*1e3).toLocaleDateString()}`:``]}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-ghost`,onClick:()=>w(e),children:`Show`})]},e.inviteEventId))}),(0,j.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:460},children:[(0,j.jsxs)(`label`,{style:{display:`grid`,gap:4,fontSize:13},children:[`Name shown to patients`,(0,j.jsx)(`input`,{className:`ai-input`,value:g,onChange:e=>_(e.target.value)})]}),(0,j.jsxs)(`label`,{style:{display:`flex`,gap:8,alignItems:`center`,fontSize:13},children:[(0,j.jsx)(`input`,{type:`checkbox`,checked:v,onChange:e=>y(e.target.checked)}),`Patients can write to the group (care). Untick for research.`]}),(0,j.jsx)(`div`,{children:(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,onClick:re,disabled:x,children:x?`Creating…`:`Create a new link`})})]})]}),s===null&&!f&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Loading…`}),s!==null&&s.length===0&&(0,j.jsx)(`div`,{className:`mon-card`,children:(0,j.jsxs)(`div`,{className:`mon-empty`,children:[`No patient has accepted the group's link yet.`,(0,j.jsx)(`br`,{}),`Use `,(0,j.jsx)(`strong`,{children:`Group invitation link`}),` to get it.`]})}),s!==null&&s.length>0&&(0,j.jsxs)(`table`,{className:`mon-table`,children:[(0,j.jsx)(`thead`,{children:(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`th`,{children:`Account`}),(0,j.jsx)(`th`,{children:`Chat`})]})}),(0,j.jsx)(`tbody`,{children:s.map(e=>(0,j.jsxs)(`tr`,{onClick:()=>e.host&&a(`/group/${encodeURIComponent(i.key)}/patients/${encodeURIComponent(e.slug)}`),style:{cursor:e.host?`pointer`:`default`},title:e.host?`View chart`:`This patient is on another Health Data Safe platform`,children:[(0,j.jsxs)(`td`,{children:[e.username,!e.host&&(0,j.jsx)(`span`,{style:{color:`var(--text-3)`},children:` (other platform)`})]}),(0,j.jsx)(`td`,{children:e.hasChat?`Yes`:(0,j.jsx)(`span`,{style:{color:`var(--text-3)`},children:`—`})})]},e.slug))})]}),(0,j.jsx)(ri,{membership:i.membership}),C&&(0,j.jsx)(mn,{invite:C,onClose:()=>w(null)})]}):(0,j.jsxs)(`div`,{className:`mon-main`,children:[(0,j.jsx)(o,{to:`/groups`,className:`mon-back`,children:`← Groups`}),(0,j.jsx)(`div`,{className:`mon-card`,children:(0,j.jsxs)(`span`,{className:`mon-status`,children:[(0,j.jsx)(`span`,{className:`mon-status-dot warn`}),` You are not a member of this group (any more).`]})})]})}function oi({gt:e,patient:t}){let{username:n}=M(),[r,i]=(0,b.useState)(null),[a,o]=(0,b.useState)(null),[s,c]=(0,b.useState)(``),[l,u]=(0,b.useState)(!1),[d,f]=(0,b.useState)(null),p=(0,b.useRef)(null),m=(0,b.useCallback)(async()=>{try{i(await Ct(e.membership,e.team,t,n)),o(null)}catch(e){o(e.message)}},[e,t,n]);(0,b.useEffect)(()=>{m().catch(()=>{})},[m]),(0,b.useEffect)(()=>{let e=setInterval(()=>{m().catch(()=>{})},15e3);return()=>clearInterval(e)},[m]),(0,b.useEffect)(()=>{p.current?.scrollIntoView({behavior:`smooth`})},[r?.length]);async function h(){let n=s.trim();if(!(!n||l)){u(!0);try{await Tt(e.membership,e.team,t,n),c(``),await m()}catch(e){o(wt(e))}finally{u(!1)}}}let g=e.membership.group.username;return(0,j.jsxs)(`div`,{className:`mon-card`,children:[(0,j.jsx)(`div`,{className:`card-title`,children:`Chat`}),(0,j.jsxs)(`p`,{style:{fontFamily:`var(--font-body)`,fontSize:12,fontWeight:300,color:`var(--text-3)`,marginBottom:12},children:[`The patient's thread with the group. You reply as `,(0,j.jsx)(`strong`,{children:g}),`; the patient also sees which member wrote, unless the group hides it. Messages cannot be deleted.`]}),(0,j.jsxs)(`div`,{style:{maxHeight:380,overflowY:`auto`,display:`flex`,flexDirection:`column`,gap:10,padding:`4px 0 12px`},children:[r===null&&!a&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Loading…`}),r?.length===0&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`No messages yet.`}),r?.map(e=>(0,j.jsxs)(`div`,{className:`msg ${e.fromGroup?`user`:`ai`}`,style:{alignSelf:e.fromGroup?`flex-end`:`flex-start`},children:[e.text&&(0,j.jsx)(`div`,{className:`msg-bubble`,title:new Date(e.time*1e3).toLocaleString(),children:e.text}),e.attachments&&(0,j.jsx)($n,{attachments:e.attachments,onView:f}),e.fromGroup&&(0,j.jsx)(`div`,{style:{fontSize:11,color:`var(--text-3)`,textAlign:`right`,marginTop:2},children:e.mine?`You`:e.author??g})]},e.id)),(0,j.jsx)(`div`,{ref:p})]}),a&&(0,j.jsx)(`p`,{style:{color:`var(--danger)`,fontSize:12},children:a}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`flex-end`,borderTop:`0.5px solid var(--border)`,paddingTop:12},children:[(0,j.jsx)(`textarea`,{className:`ai-input`,rows:2,style:{flex:1,resize:`vertical`},placeholder:`Reply as ${g}…`,value:s,onChange:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),h().catch(()=>{}))}}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-primary`,onClick:h,disabled:l||!s.trim(),children:l?`Sending…`:`Send`})]}),(0,j.jsx)(Zn,{attachment:d,onClose:()=>f(null)})]})}function si(){let{groupKey:e=``,slug:t=``}=r(),{teams:n,findTeam:i,patientConnection:a}=jt(),s=i(e),[c,l]=(0,b.useState)(null),[u,d]=(0,b.useState)(null),[f,p]=(0,b.useState)(null),[m,h]=(0,b.useState)(`chart`),g=(0,b.useCallback)(async()=>{if(s)try{let e=(await _t(s.membership,s.team)).find(e=>e.slug===t)??null;if(l(e),!e){p(`This patient does not share their chart with the group (any more). Invite them again.`);return}let n=await a(s,e);try{d(await Yn(n))}catch(t){if(!rt(t))throw t;n=await a(s,e,!0),d(await Yn(n))}p(null)}catch(e){p(e instanceof vt?e.message:`Could not open this chart: ${e.message}`)}},[s,t,a]);(0,b.useEffect)(()=>{g().catch(()=>{})},[g]);let _=(0,j.jsx)(o,{to:`/group/${encodeURIComponent(e)}`,className:`mon-back`,children:`← Group patients`});return n===null?(0,j.jsx)(`div`,{className:`mon-main`,children:(0,j.jsx)(`div`,{className:`mon-empty`,children:`Reading your memberships…`})}):s?(0,j.jsxs)(`div`,{className:`mon-main`,children:[_,(0,j.jsx)(`h1`,{className:`mon-page-title`,children:c?.username??`Patient`}),(0,j.jsxs)(`p`,{className:`mon-page-sub`,children:[`Shared with the group `,(0,j.jsx)(`strong`,{children:s.membership.group.username}),` · Read-only — you cannot modify this patient's data.`]}),f&&(0,j.jsx)(`div`,{className:`mon-card`,children:(0,j.jsxs)(`span`,{className:`mon-status`,children:[(0,j.jsx)(`span`,{className:`mon-status-dot warn`}),` `,f]})}),!f&&c&&(0,j.jsxs)(`div`,{className:`mon-tabs`,children:[(0,j.jsx)(`button`,{className:`mon-tab ${m===`chart`?`active`:``}`,onClick:()=>h(`chart`),children:`Chart`}),(0,j.jsx)(`button`,{className:`mon-tab ${m===`notes`?`active`:``}`,onClick:()=>h(`notes`),children:`Private notes`}),c.hasChat&&(0,j.jsx)(`button`,{className:`mon-tab ${m===`chat`?`active`:``}`,onClick:()=>h(`chat`),children:`Chat`})]}),!f&&c&&m===`notes`&&(0,j.jsx)(Xn,{inviteEventId:`g-${c.slug}`}),!f&&c&&m===`chat`&&(0,j.jsx)(oi,{gt:s,patient:c}),!f&&m===`chart`&&u===null&&(0,j.jsx)(`div`,{className:`mon-empty`,children:`Loading chart…`}),!f&&m===`chart`&&u!==null&&(0,j.jsx)(Rr,{entries:u})]}):(0,j.jsxs)(`div`,{className:`mon-main`,children:[(0,j.jsx)(o,{to:`/groups`,className:`mon-back`,children:`← Groups`}),(0,j.jsx)(`div`,{className:`mon-card`,children:(0,j.jsxs)(`span`,{className:`mon-status`,children:[(0,j.jsx)(`span`,{className:`mon-status-dot warn`}),` You are not a member of this group (any more).`]})})]})}function ci(){let{status:e,username:t,displayName:r,logout:a}=M(),o=e===`connected`;return(0,j.jsxs)(`div`,{className:`mon-shell`,children:[(0,j.jsxs)(`header`,{className:`mon-topbar`,children:[(0,j.jsxs)(`div`,{className:`mon-brand`,children:[(0,j.jsx)(`div`,{className:`mon-logo`,children:`CI`}),(0,j.jsxs)(`div`,{className:`mon-wordmark`,children:[(0,j.jsx)(`b`,{children:`Cycle Intelligence`}),(0,j.jsx)(`span`,{children:`Practitioner`})]})]}),(0,j.jsx)(`div`,{className:`mon-topbar-right`,children:o?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Pt,{}),(0,j.jsx)(`span`,{children:r||t}),(0,j.jsx)(`a`,{className:`mon-btn mon-btn-ghost`,href:pe(`apps`),target:`_blank`,rel:`noopener noreferrer`,children:`My HDS account`}),(0,j.jsx)(`button`,{className:`mon-btn mon-btn-ghost`,onClick:a,children:`Sign out`})]}):(0,j.jsx)(`span`,{children:`Monitoring`})})]}),(0,j.jsx)(`div`,{className:`mon-body`,children:(0,j.jsxs)(n,{children:[(0,j.jsx)(i,{path:`/sample`,element:(0,j.jsx)(Qr,{})}),o?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(i,{path:`/`,element:(0,j.jsx)(c,{to:`/patients`,replace:!0})}),(0,j.jsx)(i,{path:`/patients`,element:(0,j.jsx)(hn,{})}),(0,j.jsx)(i,{path:`/patients/:inviteEventId`,element:(0,j.jsx)(Br,{})}),(0,j.jsx)(i,{path:`/groups`,element:(0,j.jsx)(ei,{})}),(0,j.jsx)(i,{path:`/group/:groupKey`,element:(0,j.jsx)(ai,{})}),(0,j.jsx)(i,{path:`/group/:groupKey/patients/:slug`,element:(0,j.jsx)(si,{})}),(0,j.jsx)(i,{path:`*`,element:(0,j.jsx)(c,{to:`/patients`,replace:!0})})]}):(0,j.jsx)(i,{path:`*`,element:(0,j.jsx)(It,{})})]})})]})}function li(){return(0,j.jsx)(u,{children:(0,j.jsx)($e,{children:(0,j.jsx)(At,{children:(0,j.jsx)(ci,{})})})})}var ui=`# body-skin-* item translation overlays for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/items/body-skin.yaml.
# Upstream already has en/fr — we add es/it.

body-skin-acne:
  version: v1
  label:
    en: Acne
    fr: Acné
    es: Acné
    it: Acne
  description:
    en: Acne breakout — papules, pustules, or comedones, often cyclic in the luteal phase.
    fr: Poussée d'acné — papules, pustules ou comédons, souvent cyclique en phase lutéale.
    es: Brote de acné — pápulas, pústulas o comedones, a menudo cíclico en la fase lútea.
    it: Comparsa di acne — papule, pustole o comedoni, spesso ciclica nella fase luteale.
  streamId: body-skin-acne
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited
`,di=`# body-vulva-* item translation overlays for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/items/body-vulva.yaml.
# Only the localized fields (label, description, option labels) are
# overridden — all structural fields (version, streamId, eventType, type,
# repeatable, etc.) match upstream.

## MUCUS

body-vulva-mucus-inspect:
  version: v2
  label:
    en: Cervical Fluid Inspect
    fr: Inspection du mucus cervical
    es: Inspección del moco cervical
    it: Ispezione del muco cervicale
  description:
    en: Cervical fluid observation as a 9-dimensional vector, convertible across charting methods (Apple Health, Creighton, Billings, Mira, etc.)
    fr: Observation du mucus cervical sous forme de vecteur à 9 dimensions, convertible entre méthodes de suivi (Apple Health, Creighton, Billings, Mira, etc.)
    es: Observación del moco cervical como vector de 9 dimensiones, convertible entre métodos (Apple Health, Creighton, Billings, Mira, etc.)
    it: Osservazione del muco cervicale come vettore a 9 dimensioni, convertibile tra metodi di monitoraggio (Apple Health, Creighton, Billings, Mira, etc.)
  streamId: body-vulva-mucus-inspect
  eventType: vulva-mucus-inspect/9d-vector
  type: convertible
  converter-engine:
    key: euclidian-distance
    version: v0
    models: cervical-fluid
  repeatable: unlimited

body-vulva-mucus-stretch:
  version: v1
  label:
    en: Cervical Fluid Stretch
    fr: Étirement du mucus cervical
    es: Elasticidad del moco cervical
    it: Elasticità del muco cervicale
  description:
    en: Manual stretch test of cervical fluid. Short can be stretched less than 2 cm, long greater than 2 cm.
    fr: Test d'étirement manuel du mucus cervical. Court — étirable moins de 2 cm, long — plus de 2 cm.
    es: Prueba de estiramiento manual del moco cervical. Corto — menos de 2 cm, largo — más de 2 cm.
    it: Test di estensione manuale del muco cervicale. Corto — meno di 2 cm, lungo — oltre 2 cm.
  streamId: body-vulva-mucus-stretch
  eventType: ratio/generic
  type: select
  options:
    - value: 0
      label:
        en: No Stretch
        fr: Aucun étirement
        es: Sin estiramiento
        it: Nessuna estensione
    - value: 1
      label:
        en: Short
        fr: Court
        es: Corto
        it: Corto
    - value: 2
      label:
        en: Long
        fr: Long
        es: Largo
        it: Lungo
  repeatable: unlimited

## WETNESS

body-vulva-wetness-feeling:
  version: v1
  label:
    en: Vulva Wetness feeling
    fr: Sensation d'humidité vulvaire
    es: Sensación de humedad vulvar
    it: Sensazione di umidità vulvare
  description:
    en: Subjective feeling of vulva wetness during the day.
    fr: Sensation subjective d'humidité vulvaire au cours de la journée.
    es: Sensación subjetiva de humedad vulvar durante el día.
    it: Sensazione soggettiva di umidità vulvare durante il giorno.
  streamId: body-vulva-wetness-feeling
  eventType: ratio/generic
  type: select
  options:
    - value: 0
      label: { en: Dry, fr: Sec, es: Seco, it: Secco }
    - value: 1
      label: { en: Wet, fr: Humide, es: Húmedo, it: Umido }
    - value: 2
      label: { en: Very wet, fr: Très humide, es: Muy húmedo, it: Molto umido }
  repeatable: unlimited

body-vulva-wetness-wiping:
  version: v1
  label:
    en: Vulva Wetness when wiping
    fr: Humidité vulvaire à l'essuyage
    es: Humedad vulvar al limpiar
    it: Umidità vulvare durante la pulizia
  description:
    en: Vulva wetness observed when wiping with toilet paper.
    fr: Humidité vulvaire observée lors de l'essuyage au papier hygiénique.
    es: Humedad vulvar observada al limpiar con papel higiénico.
    it: Umidità vulvare osservata durante la pulizia con la carta igienica.
  streamId: body-vulva-wetness-wiping
  eventType: ratio/generic
  type: select
  options:
    - value: 0
      label: { en: Dry, fr: Sec, es: Seco, it: Secco }
    - value: 1
      label: { en: Wet, fr: Humide, es: Húmedo, it: Umido }
    - value: 2
      label: { en: Very wet, fr: Très humide, es: Muy húmedo, it: Molto umido }
  repeatable: unlimited

## BLEEDING

body-vulva-bleeding:
  version: v2
  label:
    en: Bleeding intensity
    fr: Intensité du saignement
    es: Intensidad del sangrado
    it: Intensità del sanguinamento
  description:
    en: Subjective bleeding intensity on a 0–1 proportion scale.
    fr: Intensité subjective du saignement sur une échelle de 0 à 1.
    es: Intensidad subjetiva del sangrado en una escala de 0 a 1.
    it: Intensità soggettiva del sanguinamento su una scala da 0 a 1.
  streamId: body-vulva-bleeding
  eventType: ratio/proportion
  type: select
  options:
    - value: 0.0
      label:
        en: None
        fr: Aucun
        es: Ninguno
        it: Nessuno
    - value: 0.08
      label:
        en: Spotting
        fr: Spotting
        es: Manchado
        it: Spotting
    - value: 0.20
      label:
        en: Very light
        fr: Très léger
        es: Muy ligero
        it: Molto leggero
    - value: 0.35
      label:
        en: Light
        fr: Léger
        es: Ligero
        it: Leggero
    - value: 0.55
      label:
        en: Moderate
        fr: Modéré
        es: Moderado
        it: Moderato
    - value: 0.75
      label:
        en: Heavy
        fr: Abondant
        es: Abundante
        it: Abbondante
    - value: 0.95
      label:
        en: Very heavy
        fr: Très abondant
        es: Muy abundante
        it: Molto abbondante
  repeatable: unlimited

body-vulva-bleeding-browndark:
  version: v1
  label:
    en: Brown/dark coloration
    fr: Coloration brune/sombre
    es: Coloración marrón/oscura
    it: Colorazione marrone/scura
  description:
    en: Presence of brown or dark coloration in bleeding. Qualifier for a co-occurring body-vulva-bleeding event.
    fr: Présence de coloration brune ou sombre dans le saignement. Qualificateur d'un événement body-vulva-bleeding concomitant.
    es: Presencia de coloración marrón u oscura en el sangrado. Calificador de un evento body-vulva-bleeding simultáneo.
    it: Presenza di colorazione marrone o scura nel sanguinamento. Qualificatore per un evento body-vulva-bleeding concomitante.
  streamId: body-vulva-bleeding-browndark
  eventType: activity/plain
  type: checkbox
  repeatable: P1D

body-vulva-bleeding-clots:
  version: v1
  label:
    en: Blood clots
    fr: Caillots de sang
    es: Coágulos de sangre
    it: Coaguli di sangue
  description:
    en: Presence of blood clots during bleeding. Qualifier for a co-occurring bleeding event.
    fr: Présence de caillots sanguins pendant le saignement. Qualificateur d'un événement de saignement concomitant.
    es: Presencia de coágulos sanguíneos durante el sangrado. Calificador de un evento de sangrado simultáneo.
    it: Presenza di coaguli di sangue durante il sanguinamento. Qualificatore per un evento di sanguinamento concomitante.
  streamId: body-vulva-bleeding-clots
  eventType: activity/plain
  type: checkbox
  repeatable: P1D
`,fi=`# body-* overlays for Cycle Intelligence
#
# body-temperature-basal is now upstream (see model.datasafe.dev/pack.json).
# This overlay only extends the labels/descriptions with ES + IT locales and
# tightens the numeric bounds. Immutable fields (streamId / eventType / type)
# are intentionally omitted so the overlay merges into upstream cleanly.

body-temperature-basal:
  label:
    es: Temperatura corporal basal
    it: Temperatura corporea basale
  description:
    es: Temperatura corporal basal tomada en reposo, antes de cualquier actividad (típicamente al despertar). Usada en PFN/FAM sintotérmico para detectar el cambio térmico post-ovulatorio.
    it: Temperatura corporea basale rilevata a riposo, prima di qualsiasi attività (tipicamente subito dopo il risveglio). Utilizzata nella PFN/FAM sinto-termica per rilevare lo spostamento termico post-ovulatorio.
  unit: °C
  min: 35.0
  max: 39.0
  step: 0.1
  repeatable: P1D
`,pi=`# fertility-* item translation overlays + additions for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/items/fertility.yaml.

## Quantitative hormones — translation overlays
#
# Keyed to the ACTIVE upstream items. The old \`fertility-hormone-*\` keys are
# deprecated rename-aliases that upstream will REMOVE once their own consumers
# migrate; overlaying them would pin these translations to a doomed item and the
# app would fall back to upstream's en/fr-only "E3G (urine)" labels.
#
# For items that already exist upstream, only label/description/reminder/
# repeatable survive (OVERLAY_ALLOWED_FIELDS_EXISTING in ../index.ts) — the
# loader strips streamId/eventType/type/unit, so they are deliberately not
# declared here. The real streamId and eventType come from the model.

body-urine-hormones-e3g:
  version: v1
  label:
    en: E3G
    fr: E3G
    es: E3G
    it: E3G
  description:
    en: Estrone-3-glucuronide, the main urinary metabolite of estradiol. Rises in the late follicular phase as the dominant follicle matures.
    fr: Glucuronide d'estrone-3, principal métabolite urinaire de l'estradiol. Augmente en phase folliculaire tardive à mesure que le follicule dominant mûrit.
    es: Glucurónido de estrona-3, el principal metabolito urinario del estradiol. Aumenta en la fase folicular tardía a medida que madura el folículo dominante.
    it: Glucuronide di estrone-3, il principale metabolita urinario dell'estradiolo. Aumenta nella fase follicolare tardiva man mano che il follicolo dominante matura.
  repeatable: unlimited

body-urine-hormones-lh:
  version: v1
  label:
    en: LH
    fr: LH
    es: LH
    it: LH
  description:
    en: Luteinizing hormone, urinary or serum quantitative measurement. Surge triggers ovulation 24–36 h later.
    fr: Hormone lutéinisante, mesure quantitative urinaire ou sérique. Le pic déclenche l'ovulation 24 à 36 h plus tard.
    es: Hormona luteinizante, medición cuantitativa urinaria o sérica. El pico desencadena la ovulación 24–36 h después.
    it: Ormone luteinizzante, misurazione quantitativa urinaria o sierica. Il picco scatena l'ovulazione 24–36 h dopo.
  repeatable: unlimited

body-urine-hormones-pdg:
  version: v1
  label:
    en: PdG
    fr: PdG
    es: PdG
    it: PdG
  description:
    en: Pregnanediol-3α-glucuronide, urinary metabolite of progesterone. Sustained rise confirms ovulation has occurred.
    fr: Pregnanediol-3α-glucuronide, métabolite urinaire de la progestérone. Une augmentation soutenue confirme que l'ovulation a eu lieu.
    es: Pregnanediol-3α-glucurónido, metabolito urinario de la progesterona. Un aumento sostenido confirma que la ovulación ocurrió.
    it: Pregnandiolo-3α-glucuronide, metabolita urinario del progesterone. Un aumento sostenuto conferma che l'ovulazione è avvenuta.
  repeatable: unlimited

body-urine-hormones-fsh:
  version: v1
  label:
    en: FSH
    fr: FSH
    es: FSH
    it: FSH
  description:
    en: Follicle-stimulating hormone. Recruits the next cohort of antral follicles in the early follicular phase.
    fr: Hormone folliculo-stimulante. Recrute la prochaine cohorte de follicules antraux en phase folliculaire précoce.
    es: Hormona foliculoestimulante. Recluta la próxima cohorte de folículos antrales en la fase folicular temprana.
    it: Ormone follicolo-stimolante. Recluta la successiva coorte di follicoli antrali nella fase follicolare precoce.
  repeatable: unlimited

## Cycle landmarks — translation overlays

fertility-cycles-start:
  version: v1
  label:
    en: New Cycle
    fr: Début de cycle
    es: Inicio de ciclo
    it: Inizio del ciclo
  description:
    en: First day of menstrual bleeding — Day 1 of a new cycle.
    fr: Premier jour du saignement menstruel — Jour 1 d'un nouveau cycle.
    es: Primer día del sangrado menstrual — Día 1 de un nuevo ciclo.
    it: Primo giorno del sanguinamento mestruale — Giorno 1 di un nuovo ciclo.
  streamId: fertility-cycles-start
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

fertility-cycles-period-end:
  version: v1
  label:
    en: End of period
    fr: Fin des règles
    es: Fin del periodo
    it: Fine del ciclo mestruale
  description:
    en: Last day of menstrual bleeding for the current cycle.
    fr: Dernier jour de saignement menstruel pour le cycle en cours.
    es: Último día del sangrado menstrual para el ciclo actual.
    it: Ultimo giorno del sanguinamento mestruale per il ciclo corrente.
  streamId: fertility-cycles-period
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

fertility-cycles-peak-day:
  version: v1
  label:
    en: Peak day of fertility
    fr: Jour de pic de fertilité
    es: Día pico de fertilidad
    it: Giorno di picco della fertilità
  description:
    en: Last day of peak-type cervical mucus / confirmed LH peak — the most fertile day of the cycle.
    fr: Dernier jour de mucus cervical type pic / pic LH confirmé — le jour le plus fertile du cycle.
    es: Último día con moco cervical tipo pico / pico de LH confirmado — el día más fértil del ciclo.
    it: Ultimo giorno con muco cervicale tipo picco / picco LH confermato — il giorno più fertile del ciclo.
  streamId: fertility-cycles-peak-day
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

fertility-cycles-ovulation:
  version: v1
  label:
    en: Ovulation Day
    fr: Jour d'ovulation
    es: Día de ovulación
    it: Giorno dell'ovulazione
  description:
    en: Day on which ovulation occurred — typically the day after the LH peak.
    fr: Jour de l'ovulation — typiquement le lendemain du pic LH.
    es: Día en que ocurrió la ovulación — típicamente el día siguiente al pico de LH.
    it: Giorno in cui si è verificata l'ovulazione — tipicamente il giorno dopo il picco di LH.
  streamId: fertility-cycles-ovulation
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

fertility-cycles-fertile-window:
  version: v1
  label:
    en: Fertile Window
    fr: Fenêtre fertile
    es: Ventana fértil
    it: Finestra fertile
  description:
    en: Multi-day fertile window encompassing the days leading up to and including ovulation.
    fr: Fenêtre fertile s'étendant sur plusieurs jours, autour de l'ovulation.
    es: Ventana fértil de varios días alrededor de la ovulación.
    it: Finestra fertile di più giorni intorno all'ovulazione.
  streamId: fertility-cycles-fertile-window
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

## Sexual activity — translation overlay

fertility-sexual-activity:
  version: v1
  label:
    en: Sexual activity
    fr: Activité sexuelle
    es: Actividad sexual
    it: Attività sessuale
  description:
    en: Whether sexual intercourse occurred on this day. Used in NFP charting to correlate intention with the fertile window.
    fr: Indique si un rapport sexuel a eu lieu ce jour-là. Utilisé en PFN pour corréler l'intention avec la fenêtre fertile.
    es: Indica si hubo relación sexual ese día. Usado en PFN para correlacionar la intención con la ventana fértil.
    it: Indica se vi è stato un rapporto sessuale quel giorno. Utilizzato nella PFN per correlare l'intenzione con la finestra fertile.
  streamId: fertility-sexual-activity
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

## NEW: Marquette LH monitor qualitative reading

fertility-monitor-lh-marquette:
  version: v1
  label:
    en: LH monitor reading
    fr: Lecture du moniteur LH
    es: Lectura del monitor LH
    it: Lettura del monitor LH
  description:
    en: Qualitative LH urinary monitor reading from devices like the ClearBlue Fertility Monitor used in the Marquette Method. Distinct from quantitative LH (body-urine-hormones-lh) which records actual mIU/mL values.
    fr: Lecture qualitative du moniteur urinaire LH provenant d'appareils comme le ClearBlue Fertility Monitor utilisé dans la Méthode Marquette. Distinct du LH quantitatif (body-urine-hormones-lh) qui enregistre des valeurs réelles en mIU/mL.
    es: Lectura cualitativa del monitor urinario de LH de dispositivos como el ClearBlue Fertility Monitor usado en el Método Marquette. Distinto del LH cuantitativo (body-urine-hormones-lh) que registra valores reales en mIU/mL.
    it: Lettura qualitativa del monitor urinario di LH da dispositivi come il ClearBlue Fertility Monitor utilizzato nel Metodo Marquette. Distinto dall'LH quantitativo (body-urine-hormones-lh) che registra valori reali in mIU/mL.
  streamId: fertility-monitor-lh-marquette
  eventType: ratio/generic
  type: select
  options:
    - value: 0
      label:
        en: Low
        fr: Bas
        es: Bajo
        it: Basso
    - value: 1
      label:
        en: High
        fr: Haut
        es: Alto
        it: Alto
    - value: 2
      label:
        en: Peak
        fr: Pic
        es: Pico
        it: Picco
  repeatable: unlimited

# NOTE: A \`fertility-motivation-fehring\` item used to live here. It has been
# removed in favor of the upstream \`fertility-ttc-tta\` (ratio/generic, 0-10
# select) which combines intention AND motivation in a single Fehring-derived
# scale. CI's intention + motivation fields are encoded into one ttc-tta event
# at write time and split back at read time.

## ═══════════════════════════════════════════════════════════════════════
## CI-custom items — fields that have no upstream HDS equivalent.
## These use the \`ci-custom/*\` event type namespace so they're clearly
## app-specific and won't collide with upstream types.
## ═══════════════════════════════════════════════════════════════════════

fertility-ci-custom-peak-source:
  version: v1
  label:
    en: Peak confirmation source
    fr: Source de confirmation du pic
    es: Fuente de confirmación del pico
    it: Fonte di conferma del picco
  description:
    en: Which source confirmed the peak day — hormone data, monitor device, or both.
    fr: Quelle source a confirmé le jour du pic — données hormonales, moniteur, ou les deux.
    es: Qué fuente confirmó el día pico — datos hormonales, monitor, o ambos.
    it: Quale fonte ha confermato il giorno di picco — dati ormonali, monitor, o entrambi.
  streamId: fertility-ci-custom-peak-source
  eventType: ci-custom/peak-source
  type: select
  options:
    - value: hormone
      label: { en: Hormone data, fr: Données hormonales, es: Datos hormonales, it: Dati ormonali }
    - value: monitor
      label: { en: Monitor device, fr: Moniteur, es: Monitor, it: Monitor }
    - value: both
      label: { en: Both, fr: Les deux, es: Ambos, it: Entrambi }
  repeatable: unlimited

fertility-ci-custom-intercourse-no:
  version: v1
  label:
    en: No intercourse (explicit)
    fr: Pas de rapport (explicite)
    es: Sin relación (explícito)
    it: Nessun rapporto (esplicito)
  description:
    en: User explicitly reported no intercourse on this day. Distinguishes "answered no" from "not answered" for NFP charting completeness.
    fr: L'utilisatrice a explicitement signalé l'absence de rapport ce jour-là. Distingue "répondu non" de "non répondu" pour la complétude du relevé PFN.
    es: La usuaria reportó explícitamente que no hubo relación sexual. Distingue "respondió no" de "no respondió" para completar el gráfico PFN.
    it: L'utente ha segnalato esplicitamente che non vi è stato rapporto. Distingue "risposto no" da "non risposto" per la completezza del grafico PFN.
  streamId: fertility-ci-custom-intercourse-no
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

fertility-ci-custom-not-cycle-start:
  version: v1
  label:
    en: Not a period start (explicit)
    fr: Pas un début de règles (explicite)
    es: No es inicio del periodo (explícito)
    it: Non è l'inizio del ciclo (esplicito)
  description:
    en: The user said this day's bleeding does not start a new cycle, although it looks like it (two or more days of flow). Apps must not infer a cycle start on this day.
    fr: L'utilisatrice a indiqué que le saignement de ce jour ne commence pas un nouveau cycle, bien qu'il y ressemble (deux jours de flux ou plus). Les apps ne doivent pas déduire de début de cycle ce jour-là.
    es: La usuaria indicó que el sangrado de este día no inicia un nuevo ciclo, aunque lo parezca (dos o más días de flujo). Las apps no deben deducir un inicio de ciclo en este día.
    it: L'utente ha indicato che il sanguinamento di questo giorno non avvia un nuovo ciclo, anche se lo sembra (due o più giorni di flusso). Le app non devono dedurre un inizio di ciclo in questo giorno.
  streamId: fertility-ci-custom-not-cycle-start
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

fertility-ci-custom-notes:
  version: v1
  label:
    en: Daily notes
    fr: Notes du jour
    es: Notas del día
    it: Note del giorno
  description:
    en: Free-text observations for the day.
    fr: Observations en texte libre pour la journée.
    es: Observaciones en texto libre del día.
    it: Osservazioni in testo libero del giorno.
  streamId: fertility-ci-custom-notes
  eventType: note/txt
  type: text
  repeatable: unlimited

fertility-ci-custom-card-values:
  version: v1
  label:
    en: Custom card values
    fr: Valeurs cartes personnalisées
    es: Valores tarjetas personalizadas
    it: Valori schede personalizzate
  description:
    en: JSON object containing all user-defined custom card values for the day.
    fr: Objet JSON contenant toutes les valeurs des cartes personnalisées pour la journée.
    es: Objeto JSON con todos los valores de tarjetas personalizadas del día.
    it: Oggetto JSON con tutti i valori delle schede personalizzate del giorno.
  streamId: fertility-ci-custom-card-values
  eventType: ci-custom/card-values
  type: text
  repeatable: unlimited
`,mi=`# symptom-* item translation overlays + additions for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/items/symptom.yaml.

## Gastrointestinal

symptom-gastrointestinal-nausea:
  version: v1
  label:
    en: Nausea
    fr: Nausée
    es: Náuseas
    it: Nausea
  description:
    en: Feeling of nausea or urge to vomit.
    fr: Sensation de nausée ou envie de vomir.
    es: Sensación de náuseas o ganas de vomitar.
    it: Sensazione di nausea o stimolo al vomito.
  streamId: symptom-gastrointestinal-nausea
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

symptom-gastrointestinal-cramps:
  version: v1
  label:
    en: Cramps
    fr: Crampes
    es: Calambres
    it: Crampi
  description:
    en: Abdominal or pelvic cramps.
    fr: Crampes abdominales ou pelviennes.
    es: Calambres abdominales o pélvicos.
    it: Crampi addominali o pelvici.
  streamId: symptom-gastrointestinal-cramps
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

symptom-gastrointestinal-bloating:
  version: v1
  label:
    en: Bloating
    fr: Ballonnements
    es: Hinchazón
    it: Gonfiore
  description:
    en: Abdominal bloating or distension.
    fr: Ballonnements ou distension abdominale.
    es: Hinchazón o distensión abdominal.
    it: Gonfiore o distensione addominale.
  streamId: symptom-gastrointestinal-bloating
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

## Pain / Musculoskeletal

symptom-pain-headache:
  version: v1
  label:
    en: Headache
    fr: Mal de tête
    es: Dolor de cabeza
    it: Mal di testa
  description:
    en: Head pain, tension-type or unspecified.
    fr: Douleur à la tête, de type tensionnel ou non spécifiée.
    es: Dolor de cabeza, tipo tensional o no especificado.
    it: Dolore alla testa, di tipo tensivo o non specificato.
  streamId: symptom-pain-headache
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

symptom-pain-sore-breasts:
  version: v1
  label:
    en: Sore Breasts
    fr: Sensibilité mammaire
    es: Sensibilidad mamaria
    it: Tensione mammaria
  description:
    en: Breast tenderness or soreness, often cyclic in the luteal phase.
    fr: Sensibilité ou douleur mammaire, souvent cyclique en phase lutéale.
    es: Sensibilidad o dolor mamario, a menudo cíclico en la fase lútea.
    it: Sensibilità o dolore al seno, spesso ciclico nella fase luteale.
  streamId: symptom-pain-sore-breasts
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

symptom-pain-backache:
  version: v1
  label:
    en: Backache
    fr: Mal de dos
    es: Dolor de espalda
    it: Mal di schiena
  description:
    en: Lower or middle back pain.
    fr: Douleur dans le bas ou le milieu du dos.
    es: Dolor en la parte baja o media de la espalda.
    it: Dolore nella parte bassa o centrale della schiena.
  streamId: symptom-pain-backache
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

## NEW: Ovulation pain (mittelschmerz)

symptom-pain-ovulation:
  version: v1
  label:
    en: Ovulation pain
    fr: Douleur d'ovulation
    es: Dolor de ovulación
    it: Dolore ovulatorio
  description:
    en: One-sided lower abdominal or pelvic pain occurring around ovulation, also known as mittelschmerz.
    fr: Douleur unilatérale du bas-ventre ou pelvienne survenant autour de l'ovulation, aussi appelée mittelschmerz.
    es: Dolor unilateral en la parte baja del abdomen o pélvico que ocurre alrededor de la ovulación, también conocido como mittelschmerz.
    it: Dolore unilaterale nella parte bassa dell'addome o pelvico che si verifica intorno all'ovulazione, noto anche come mittelschmerz.
  streamId: symptom-pain-ovulation
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

## Sleep / general

symptom-sleep-insomnia:
  version: v1
  label:
    en: Insomnia
    fr: Insomnie
    es: Insomnio
    it: Insonnia
  description:
    en: Difficulty falling asleep or staying asleep.
    fr: Difficulté à s'endormir ou à rester endormie.
    es: Dificultad para conciliar el sueño o mantenerlo.
    it: Difficoltà ad addormentarsi o a mantenere il sonno.
  streamId: symptom-sleep-insomnia
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited

symptom-general-fatigue:
  version: v1
  label:
    en: Fatigue
    fr: Fatigue
    es: Fatiga
    it: Stanchezza
  description:
    en: General tiredness or lack of energy.
    fr: Fatigue générale ou manque d'énergie.
    es: Cansancio general o falta de energía.
    it: Stanchezza generale o mancanza di energia.
  streamId: symptom-general-fatigue
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited
`,hi=`# wellbeing-* item translation overlays + additions for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/items/wellbeing.yaml.

wellbeing-mood:
  version: v1
  label:
    en: Mood
    fr: Humeur
    es: Estado de ánimo
    it: Umore
  description:
    en: Self-reported mood, often used to track cyclic mood variation across the menstrual cycle.
    fr: Humeur auto-déclarée, souvent utilisée pour suivre la variation cyclique de l'humeur au cours du cycle menstruel.
    es: Estado de ánimo autoinformado, a menudo usado para seguir la variación cíclica del humor durante el ciclo menstrual.
    it: Umore auto-riferito, spesso utilizzato per monitorare la variazione ciclica dell'umore durante il ciclo mestruale.
  streamId: wellbeing-mood
  eventType: ratio/proportion
  type: select
  options:
    - value: 0.0
      label: { en: Very low, fr: Très bas, es: Muy bajo, it: Molto basso }
    - value: 0.25
      label: { en: Low, fr: Bas, es: Bajo, it: Basso }
    - value: 0.5
      label: { en: Neutral, fr: Neutre, es: Neutro, it: Neutro }
    - value: 0.75
      label: { en: Good, fr: Bonne, es: Bueno, it: Buono }
    - value: 1.0
      label: { en: Very good, fr: Très bonne, es: Muy bueno, it: Molto buono }
  repeatable: unlimited

wellbeing-sex-drive:
  version: v1
  label:
    en: Sex Drive
    fr: Libido
    es: Libido
    it: Libido
  description:
    en: Self-reported sexual desire or libido.
    fr: Désir sexuel ou libido auto-déclaré.
    es: Deseo sexual o libido autoinformado.
    it: Desiderio sessuale o libido auto-riferito.
  streamId: wellbeing-sex-drive
  eventType: ratio/proportion
  type: select
  options:
    - value: 0.0
      label: { en: None, fr: Aucune, es: Ninguna, it: Nessuna }
    - value: 0.5
      label: { en: Average, fr: Moyenne, es: Media, it: Media }
    - value: 1.0
      label: { en: High, fr: Élevée, es: Alta, it: Alta }
  repeatable: unlimited

## NEW: High energy / euphoria

wellbeing-energy-high:
  version: v1
  label:
    en: High energy
    fr: Haute énergie
    es: Alta energía
    it: Alta energia
  description:
    en: Self-reported feeling of high energy, vitality or euphoria, often peaking around mid-cycle in correlation with rising estradiol.
    fr: Sensation auto-déclarée de haute énergie, vitalité ou euphorie, souvent culminant autour du milieu du cycle en corrélation avec la montée de l'œstradiol.
    es: Sensación autoinformada de alta energía, vitalidad o euforia, a menudo alcanzando el pico alrededor del medio del ciclo en correlación con el aumento del estradiol.
    it: Sensazione auto-riferita di alta energia, vitalità o euforia, che spesso raggiunge il picco a metà ciclo in correlazione con l'aumento dell'estradiolo.
  streamId: wellbeing-energy-high
  eventType: activity/plain
  type: checkbox
  repeatable: unlimited
`,gi=`# activity stream overlay for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/streams/activity.yaml.
# Adds localized name objects (en/fr/es/it) to the upstream activity streams
# CI records (lifestyle section of the data set).

id: activity
name:
  en: Physical Activity
  fr: Activité physique
  es: Actividad física
  it: Attività fisica
parentId: null
children:
  - id: activity-cycling
    name: { en: Cycling, fr: Vélo, es: Ciclismo, it: Ciclismo }
  - id: activity-hiit
    name: { en: HIIT, fr: HIIT, es: HIIT, it: HIIT }
  - id: activity-hiking
    name: { en: Hiking, fr: Randonnée, es: Senderismo, it: Escursionismo }
  - id: activity-jogging
    name: { en: Jogging, fr: Footing, es: Correr, it: Corsa }
  - id: activity-pilates
    name: { en: Pilates, fr: Pilates, es: Pilates, it: Pilates }
  - id: activity-stretching
    name: { en: Stretching, fr: Étirements, es: Estiramientos, it: Stretching }
  - id: activity-swimming
    name: { en: Swimming, fr: Natation, es: Natación, it: Nuoto }
  - id: activity-weights
    name: { en: Weights, fr: Musculation, es: Pesas, it: Pesi }
  - id: activity-yoga
    name: { en: Yoga, fr: Yoga, es: Yoga, it: Yoga }
`,_i=`# body stream overlay for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/streams/body.yaml.
# Adds localized name objects (en/fr/es/it) to the upstream streams CI reads
# or writes (consent screen shows them by name).

id: body
name:
  en: Body
  fr: Corps
  es: Cuerpo
  it: Corpo
parentId: null
children:
  - id: body-temperature
    name:
      en: Body temperature
      fr: Température corporelle
      es: Temperatura corporal
      it: Temperatura corporea
    children:
      - id: body-temperature-basal
        name:
          en: Basal body temperature
          fr: Température basale
          es: Temperatura basal
          it: Temperatura basale
  - id: body-vulva
    name:
      en: Vulva
      fr: Vulve
      es: Vulva
      it: Vulva
    children:
      - id: body-vulva-bleeding
        name:
          en: Vulva Bleeding
          fr: Saignement vulvaire
          es: Sangrado vulvar
          it: Sanguinamento vulvare
        children:
          - id: body-vulva-bleeding-browndark
            name:
              en: Presence of brown/dark coloration
              fr: Présence de coloration brune/foncée
              es: Presencia de coloración marrón/oscura
              it: Presenza di colorazione marrone/scura
          - id: body-vulva-bleeding-clots
            name:
              en: Presence of blood clots
              fr: Présence de caillots sanguins
              es: Presencia de coágulos de sangre
              it: Presenza di coaguli di sangue
          - id: body-vulva-bleeding-miscarriage
            name:
              en: Miscarriage Bleeding
              fr: Saignement de fausse couche
              es: Sangrado por aborto espontáneo
              it: Sanguinamento da aborto spontaneo
          - id: body-vulva-bleeding-postpartum
            name:
              en: Postpartum Bleeding
              fr: Saignement du post-partum
              es: Sangrado posparto
              it: Sanguinamento post-partum
      - id: body-vulva-mucus
        name:
          en: Vulva Mucus
          fr: Mucus vulvaire
          es: Moco vulvar
          it: Muco vulvare
        children:
          - id: body-vulva-mucus-inspect
            name:
              en: Cervical Fluid Inspect
              fr: Inspection du mucus
              es: Inspección del moco
              it: Ispezione del muco
          - id: body-vulva-mucus-stretch
            name:
              en: Cervical Fluid Stretch
              fr: Étirement du mucus
              es: Elasticidad del moco
              it: Elasticità del muco
      - id: body-vulva-cervix-position
        name:
          en: Cervical Position
          fr: Position du col de l'utérus
          es: Posición del cuello uterino
          it: Posizione della cervice
      - id: body-vulva-wetness
        name:
          en: Vulva Wetness
          fr: Humidité vulvaire
          es: Humedad vulvar
          it: Umidità vulvare
        children:
          - id: body-vulva-wetness-feeling
            name:
              en: Vulva Wetness feeling
              fr: Sensation d'humidité vulvaire
              es: Sensación de humedad vulvar
              it: Sensazione di umidità vulvare
          - id: body-vulva-wetness-wiping
            name:
              en: Vulva Wetness when wiping
              fr: Humidité vulvaire à l'essuyage
              es: Humedad vulvar al limpiar
              it: Umidità vulvare durante la pulizia
  # Quantitative hormones. Upstream names these in English only; the localized
  # names below were previously carried on a \`fertility-hormones\` tree that does
  # not exist in the model — these are the streams the events actually land in.
  - id: body-urine
    name:
      en: Urine
      fr: Urine
      es: Orina
      it: Urina
    children:
      - id: body-urine-hormones
        name:
          en: Urine Hormones
          fr: Hormones urinaires
          es: Hormonas urinarias
          it: Ormoni urinari
        children:
          - id: body-urine-hormones-e3g
            name: { en: E3G, fr: E3G, es: E3G, it: E3G }
          - id: body-urine-hormones-lh
            name: { en: LH, fr: LH, es: LH, it: LH }
          - id: body-urine-hormones-pdg
            name: { en: PdG, fr: PdG, es: PdG, it: PdG }
          - id: body-urine-hormones-fsh
            name: { en: FSH, fr: FSH, es: FSH, it: FSH }
          - id: body-urine-hormones-hcg
            name: { en: hCG, fr: hCG, es: hCG, it: hCG }
  - id: body-skin
    name:
      en: Skin
      fr: Peau
      es: Piel
      it: Pelle
    children:
      - id: body-skin-acne
        name:
          en: Acne
          fr: Acné
          es: Acné
          it: Acne
      - id: body-skin-dry
        name: { en: Dry Skin, fr: Peau sèche, es: Piel seca, it: Pelle secca }
      - id: body-skin-oily
        name: { en: Oily Skin, fr: Peau grasse, es: Piel grasa, it: Pelle grassa }
      - id: body-skin-glowing
        name: { en: Glowing Skin, fr: Peau éclatante, es: Piel luminosa, it: Pelle luminosa }
  - id: body-weight
    name:
      en: Body Weight
      fr: Poids corporel
      es: Peso corporal
      it: Peso corporeo
`,vi=`# fertility stream overlay for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/streams/fertility.yaml.
# Adds localized name objects (en/fr/es/it) on top of the existing
# upstream tree, plus the CI-only fertility-monitor and fertility-ci-custom
# leaves. (Reviewed against data-model 4.43.0 in Plan 17: period-end lives in
# upstream's fertility-cycles-period; charted-count is deprecated upstream;
# fertility-motivation had no item and was dropped.)

id: fertility
name:
  en: Fertility
  fr: Fertilité
  es: Fertilidad
  it: Fertilità
parentId: null
children:
  - id: fertility-cycles
    name:
      en: Cycles
      fr: Cycles
      es: Ciclos
      it: Cicli
    children:
      - id: fertility-cycles-start
        name:
          en: New Cycle
          fr: Début de cycle
          es: Inicio de ciclo
          it: Inizio del ciclo
      - id: fertility-cycles-period
        name:
          en: Period
          fr: Règles
          es: Periodo
          it: Mestruazioni
      - id: fertility-cycles-fertile-window
        name:
          en: Fertile Window
          fr: Fenêtre fertile
          es: Ventana fértil
          it: Finestra fertile
      - id: fertility-cycles-ovulation
        name:
          en: Ovulation Day
          fr: Jour d'ovulation
          es: Día de ovulación
          it: Giorno di ovulazione
      - id: fertility-cycles-peak-day
        name:
          en: Peak Day
          fr: Jour de pic
          es: Día pico
          it: Giorno di picco
  # NOTE: there is deliberately no \`fertility-hormones\` subtree here.
  # Quantitative hormones live under \`body-urine-hormones-*\` upstream (see
  # ../streams/body.yaml); \`fertility-hormones\` does not exist in the model at
  # all. Declaring it here only invented a tree nothing ever wrote to.
  - id: fertility-monitor
    name:
      en: Fertility monitor
      fr: Moniteur de fertilité
      es: Monitor de fertilidad
      it: Monitor della fertilità
    children:
      - id: fertility-monitor-lh-marquette
        name:
          en: LH monitor reading
          fr: Lecture du moniteur LH
          es: Lectura del monitor LH
          it: Lettura del monitor LH
  - id: fertility-sexual-activity
    name:
      en: Sexual Activity
      fr: Activité sexuelle
      es: Actividad sexual
      it: Attività sessuale
  - id: fertility-test-opk
    name:
      en: Ovulation Test (OPK)
      fr: Test d'ovulation (OPK)
      es: Prueba de ovulación (OPK)
      it: Test di ovulazione (OPK)
  - id: fertility-test-pregnancy
    name:
      en: Pregnancy Test
      fr: Test de grossesse
      es: Prueba de embarazo
      it: Test di gravidanza
  - id: fertility-ttc-tta
    name:
      en: Trying to conceive / Avoiding pregnancy
      fr: Désir de grossesse / Éviter une grossesse
      es: Buscar embarazo / Evitar embarazo
      it: Cercare una gravidanza / Evitare una gravidanza
  - id: fertility-ci-custom
    name:
      en: Cycle Intelligence
      fr: Cycle Intelligence
      es: Cycle Intelligence
      it: Cycle Intelligence
    children:
      - id: fertility-ci-custom-peak-source
        name:
          en: Peak confirmation source
          fr: Source de confirmation du pic
          es: Fuente de confirmación del pico
          it: Fonte di conferma del picco
      - id: fertility-ci-custom-intercourse-no
        name:
          en: No intercourse
          fr: Pas de rapport
          es: Sin relación
          it: Nessun rapporto
      - id: fertility-ci-custom-not-cycle-start
        name:
          en: Not a period start
          fr: Pas un début de règles
          es: No es inicio del periodo
          it: Non è l'inizio del ciclo
      - id: fertility-ci-custom-notes
        name:
          en: Daily notes
          fr: Notes du jour
          es: Notas del día
          it: Note del giorno
      - id: fertility-ci-custom-card-values
        name:
          en: Custom card values
          fr: Valeurs cartes personnalisées
          es: Valores tarjetas personalizadas
          it: Valori schede personalizzate
`,yi=`# medication stream overlay for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/streams/medication.yaml.
# Adds localized name objects (en/fr/es/it) to the upstream streams CI records.

id: medication
name:
  en: Medication
  fr: Médicaments
  es: Medicación
  it: Farmaci
parentId: null
children:
  - id: medication-intake
    name:
      en: Medication intake
      fr: Prise de médicaments
      es: Toma de medicamentos
      it: Assunzione di farmaci
`,bi=`# nutrition stream overlay for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/streams/nutrition.yaml.
# Adds localized name objects (en/fr/es/it) to the upstream streams CI records.

id: nutrition
name:
  en: Nutrition
  fr: Alimentation
  es: Nutrición
  it: Alimentazione
parentId: null
children:
  - id: nutrition-appetite
    name: { en: Appetite, fr: Appétit, es: Apetito, it: Appetito }
`,xi=`# symptom stream overlay for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/streams/symptom.yaml.

id: symptom
name:
  en: Symptoms
  fr: Symptômes
  es: Síntomas
  it: Sintomi
parentId: null
children:
  - id: symptom-gastrointestinal
    name:
      en: Gastrointestinal
      fr: Gastro-intestinal
      es: Gastrointestinal
      it: Gastrointestinale
    children:
      - id: symptom-gastrointestinal-nausea
        name: { en: Nausea, fr: Nausée, es: Náuseas, it: Nausea }
      - id: symptom-gastrointestinal-cramps
        name: { en: Cramps, fr: Crampes, es: Calambres, it: Crampi }
      - id: symptom-gastrointestinal-bloating
        name: { en: Bloating, fr: Ballonnements, es: Hinchazón, it: Gonfiore }
      - id: symptom-gastrointestinal-constipation
        name: { en: Constipation, fr: Constipation, es: Estreñimiento, it: Stitichezza }
      - id: symptom-gastrointestinal-diarrhea
        name: { en: Diarrhea, fr: Diarrhée, es: Diarrea, it: Diarrea }
      - id: symptom-gastrointestinal-gas
        name: { en: Gas, fr: Gaz, es: Gases, it: Gas intestinali }
      - id: symptom-gastrointestinal-cravings
        name: { en: Cravings, fr: Fringales, es: Antojos, it: Voglie alimentari }
  - id: symptom-pain
    name:
      en: Pain
      fr: Douleur
      es: Dolor
      it: Dolore
    children:
      - id: symptom-pain-headache
        name:
          en: Headache
          fr: Mal de tête
          es: Dolor de cabeza
          it: Mal di testa
      - id: symptom-pain-sore-breasts
        name:
          en: Sore Breasts
          fr: Sensibilité mammaire
          es: Sensibilidad mamaria
          it: Tensione mammaria
      - id: symptom-pain-backache
        name:
          en: Backache
          fr: Mal de dos
          es: Dolor de espalda
          it: Mal di schiena
      - id: symptom-pain-migraine
        name: { en: Migraine, fr: Migraine, es: Migraña, it: Emicrania }
      - id: symptom-pain-ovulation
        name:
          en: Ovulation pain
          fr: Douleur d'ovulation
          es: Dolor de ovulación
          it: Dolore ovulatorio
  - id: symptom-sleep
    name:
      en: Sleep
      fr: Sommeil
      es: Sueño
      it: Sonno
    children:
      - id: symptom-sleep-insomnia
        name:
          en: Insomnia
          fr: Insomnie
          es: Insomnio
          it: Insonnia
  - id: symptom-general
    name:
      en: General
      fr: Général
      es: General
      it: Generale
    children:
      - id: symptom-general-fatigue
        name: { en: Fatigue, fr: Fatigue, es: Fatiga, it: Stanchezza }
  - id: symptom-neurological
    name:
      en: Neurological
      fr: Neurologique
      es: Neurológico
      it: Neurologico
    children:
      - id: symptom-neurological-dizziness
        name: { en: Dizziness, fr: Vertiges, es: Mareos, it: Capogiri }
  - id: symptom-metabolic
    name:
      en: Metabolic
      fr: Métabolique
      es: Metabólico
      it: Metabolico
    children:
      - id: symptom-metabolic-water-retention
        name:
          en: Water Retention
          fr: Rétention d'eau
          es: Retención de líquidos
          it: Ritenzione idrica
  - id: symptom-dermatological
    name:
      en: Dermatological
      fr: Dermatologique
      es: Dermatológico
      it: Dermatologico
    children:
      - id: symptom-dermatological-hair-growth
        name:
          en: Excess Hair Growth
          fr: Pilosité excessive
          es: Exceso de vello
          it: Peluria eccessiva
      - id: symptom-dermatological-hair-loss
        name:
          en: Hair Loss
          fr: Perte de cheveux
          es: Caída del cabello
          it: Perdita di capelli
`,Si=`# wellbeing stream overlay for Cycle Intelligence
#
# Mirror of healthdatasafe/data-model/definitions/streams/wellbeing.yaml.

id: wellbeing
name:
  en: Wellbeing
  fr: Bien-être
  es: Bienestar
  it: Benessere
parentId: null
children:
  - id: wellbeing-mood
    name:
      en: Mood
      fr: Humeur
      es: Estado de ánimo
      it: Umore
  - id: wellbeing-sex-drive
    name:
      en: Sex Drive
      fr: Libido
      es: Libido
      it: Libido
  - id: wellbeing-energy-high
    name:
      en: High energy
      fr: Haute énergie
      es: Alta energía
      it: Alta energia
  - id: wellbeing-mental-distress-anxiety
    name:
      en: Anxiety severity
      fr: Intensité de l'anxiété
      es: Intensidad de la ansiedad
      it: Intensità dell'ansia
  - id: wellbeing-mental-distress-stress
    name:
      en: Stress severity
      fr: Intensité du stress
      es: Intensidad del estrés
      it: Intensità dello stress
`;function Ci(e){return e==null}function wi(e){return typeof e==`object`&&!!e}function Ti(e){return Array.isArray(e)?e:Ci(e)?[]:[e]}function Ei(e,t){var n,r,i,a;if(t)for(a=Object.keys(t),n=0,r=a.length;n<r;n+=1)i=a[n],e[i]=t[i];return e}function Di(e,t){var n=``,r;for(r=0;r<t;r+=1)n+=e;return n}function Oi(e){return e===0&&1/e==-1/0}var L={isNothing:Ci,isObject:wi,toArray:Ti,repeat:Di,isNegativeZero:Oi,extend:Ei};function ki(e,t){var n=``,r=e.reason||`(unknown reason)`;return e.mark?(e.mark.name&&(n+=`in "`+e.mark.name+`" `),n+=`(`+(e.mark.line+1)+`:`+(e.mark.column+1)+`)`,!t&&e.mark.snippet&&(n+=`

`+e.mark.snippet),r+` `+n):r}function Ai(e,t){Error.call(this),this.name=`YAMLException`,this.reason=e,this.mark=t,this.message=ki(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=Error().stack||``}Ai.prototype=Object.create(Error.prototype),Ai.prototype.constructor=Ai,Ai.prototype.toString=function(e){return this.name+`: `+ki(this,e)};var R=Ai;function ji(e,t,n,r,i){var a=``,o=``,s=Math.floor(i/2)-1;return r-t>s&&(a=` ... `,t=r-s+a.length),n-r>s&&(o=` ...`,n=r+s-o.length),{str:a+e.slice(t,n).replace(/\t/g,`→`)+o,pos:r-t+a.length}}function Mi(e,t){return L.repeat(` `,t-e.length)+e}function Ni(e,t){if(t=Object.create(t||null),!e.buffer)return null;t.maxLength||=79,typeof t.indent!=`number`&&(t.indent=1),typeof t.linesBefore!=`number`&&(t.linesBefore=3),typeof t.linesAfter!=`number`&&(t.linesAfter=2);for(var n=/\r?\n|\r|\0/g,r=[0],i=[],a,o=-1;a=n.exec(e.buffer);)i.push(a.index),r.push(a.index+a[0].length),e.position<=a.index&&o<0&&(o=r.length-2);o<0&&(o=r.length-1);var s=``,c,l,u=Math.min(e.line+t.linesAfter,i.length).toString().length,d=t.maxLength-(t.indent+u+3);for(c=1;c<=t.linesBefore&&!(o-c<0);c++)l=ji(e.buffer,r[o-c],i[o-c],e.position-(r[o]-r[o-c]),d),s=L.repeat(` `,t.indent)+Mi((e.line-c+1).toString(),u)+` | `+l.str+`
`+s;for(l=ji(e.buffer,r[o],i[o],e.position,d),s+=L.repeat(` `,t.indent)+Mi((e.line+1).toString(),u)+` | `+l.str+`
`,s+=L.repeat(`-`,t.indent+u+3+l.pos)+`^
`,c=1;c<=t.linesAfter&&!(o+c>=i.length);c++)l=ji(e.buffer,r[o+c],i[o+c],e.position-(r[o]-r[o+c]),d),s+=L.repeat(` `,t.indent)+Mi((e.line+c+1).toString(),u)+` | `+l.str+`
`;return s.replace(/\n$/,``)}var Pi=Ni,Fi=[`kind`,`multi`,`resolve`,`construct`,`instanceOf`,`predicate`,`represent`,`representName`,`defaultStyle`,`styleAliases`],Ii=[`scalar`,`sequence`,`mapping`];function Li(e){var t={};return e!==null&&Object.keys(e).forEach(function(n){e[n].forEach(function(e){t[String(e)]=n})}),t}function Ri(e,t){if(t||={},Object.keys(t).forEach(function(t){if(Fi.indexOf(t)===-1)throw new R(`Unknown option "`+t+`" is met in definition of "`+e+`" YAML type.`)}),this.options=t,this.tag=e,this.kind=t.kind||null,this.resolve=t.resolve||function(){return!0},this.construct=t.construct||function(e){return e},this.instanceOf=t.instanceOf||null,this.predicate=t.predicate||null,this.represent=t.represent||null,this.representName=t.representName||null,this.defaultStyle=t.defaultStyle||null,this.multi=t.multi||!1,this.styleAliases=Li(t.styleAliases||null),Ii.indexOf(this.kind)===-1)throw new R(`Unknown kind "`+this.kind+`" is specified for "`+e+`" YAML type.`)}var z=Ri;function zi(e,t){var n=[];return e[t].forEach(function(e){var t=n.length;n.forEach(function(n,r){n.tag===e.tag&&n.kind===e.kind&&n.multi===e.multi&&(t=r)}),n[t]=e}),n}function Bi(){var e={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},t,n;function r(t){t.multi?(e.multi[t.kind].push(t),e.multi.fallback.push(t)):e[t.kind][t.tag]=e.fallback[t.tag]=t}for(t=0,n=arguments.length;t<n;t+=1)arguments[t].forEach(r);return e}function Vi(e){return this.extend(e)}Vi.prototype.extend=function(e){var t=[],n=[];if(e instanceof z)n.push(e);else if(Array.isArray(e))n=n.concat(e);else if(e&&(Array.isArray(e.implicit)||Array.isArray(e.explicit)))e.implicit&&(t=t.concat(e.implicit)),e.explicit&&(n=n.concat(e.explicit));else throw new R(`Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })`);t.forEach(function(e){if(!(e instanceof z))throw new R(`Specified list of YAML types (or a single Type object) contains a non-Type object.`);if(e.loadKind&&e.loadKind!==`scalar`)throw new R(`There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.`);if(e.multi)throw new R(`There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.`)}),n.forEach(function(e){if(!(e instanceof z))throw new R(`Specified list of YAML types (or a single Type object) contains a non-Type object.`)});var r=Object.create(Vi.prototype);return r.implicit=(this.implicit||[]).concat(t),r.explicit=(this.explicit||[]).concat(n),r.compiledImplicit=zi(r,`implicit`),r.compiledExplicit=zi(r,`explicit`),r.compiledTypeMap=Bi(r.compiledImplicit,r.compiledExplicit),r};var Hi=Vi,Ui=new z(`tag:yaml.org,2002:str`,{kind:`scalar`,construct:function(e){return e===null?``:e}}),Wi=new z(`tag:yaml.org,2002:seq`,{kind:`sequence`,construct:function(e){return e===null?[]:e}}),Gi=new z(`tag:yaml.org,2002:map`,{kind:`mapping`,construct:function(e){return e===null?{}:e}}),Ki=new Hi({explicit:[Ui,Wi,Gi]});function qi(e){if(e===null)return!0;var t=e.length;return t===1&&e===`~`||t===4&&(e===`null`||e===`Null`||e===`NULL`)}function Ji(){return null}function Yi(e){return e===null}var Xi=new z(`tag:yaml.org,2002:null`,{kind:`scalar`,resolve:qi,construct:Ji,predicate:Yi,represent:{canonical:function(){return`~`},lowercase:function(){return`null`},uppercase:function(){return`NULL`},camelcase:function(){return`Null`},empty:function(){return``}},defaultStyle:`lowercase`});function Zi(e){if(e===null)return!1;var t=e.length;return t===4&&(e===`true`||e===`True`||e===`TRUE`)||t===5&&(e===`false`||e===`False`||e===`FALSE`)}function Qi(e){return e===`true`||e===`True`||e===`TRUE`}function $i(e){return Object.prototype.toString.call(e)===`[object Boolean]`}var ea=new z(`tag:yaml.org,2002:bool`,{kind:`scalar`,resolve:Zi,construct:Qi,predicate:$i,represent:{lowercase:function(e){return e?`true`:`false`},uppercase:function(e){return e?`TRUE`:`FALSE`},camelcase:function(e){return e?`True`:`False`}},defaultStyle:`lowercase`});function ta(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function na(e){return 48<=e&&e<=55}function ra(e){return 48<=e&&e<=57}function ia(e){if(e===null)return!1;var t=e.length,n=0,r=!1,i;if(!t)return!1;if(i=e[n],(i===`-`||i===`+`)&&(i=e[++n]),i===`0`){if(n+1===t)return!0;if(i=e[++n],i===`b`){for(n++;n<t;n++)if(i=e[n],i!==`_`){if(i!==`0`&&i!==`1`)return!1;r=!0}return r&&i!==`_`}if(i===`x`){for(n++;n<t;n++)if(i=e[n],i!==`_`){if(!ta(e.charCodeAt(n)))return!1;r=!0}return r&&i!==`_`}if(i===`o`){for(n++;n<t;n++)if(i=e[n],i!==`_`){if(!na(e.charCodeAt(n)))return!1;r=!0}return r&&i!==`_`}}if(i===`_`)return!1;for(;n<t;n++)if(i=e[n],i!==`_`){if(!ra(e.charCodeAt(n)))return!1;r=!0}return!(!r||i===`_`)}function aa(e){var t=e,n=1,r;if(t.indexOf(`_`)!==-1&&(t=t.replace(/_/g,``)),r=t[0],(r===`-`||r===`+`)&&(r===`-`&&(n=-1),t=t.slice(1),r=t[0]),t===`0`)return 0;if(r===`0`){if(t[1]===`b`)return n*parseInt(t.slice(2),2);if(t[1]===`x`)return n*parseInt(t.slice(2),16);if(t[1]===`o`)return n*parseInt(t.slice(2),8)}return n*parseInt(t,10)}function oa(e){return Object.prototype.toString.call(e)===`[object Number]`&&e%1==0&&!L.isNegativeZero(e)}var sa=new z(`tag:yaml.org,2002:int`,{kind:`scalar`,resolve:ia,construct:aa,predicate:oa,represent:{binary:function(e){return e>=0?`0b`+e.toString(2):`-0b`+e.toString(2).slice(1)},octal:function(e){return e>=0?`0o`+e.toString(8):`-0o`+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?`0x`+e.toString(16).toUpperCase():`-0x`+e.toString(16).toUpperCase().slice(1)}},defaultStyle:`decimal`,styleAliases:{binary:[2,`bin`],octal:[8,`oct`],decimal:[10,`dec`],hexadecimal:[16,`hex`]}}),ca=RegExp(`^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`);function la(e){return!(e===null||!ca.test(e)||e[e.length-1]===`_`)}function ua(e){var t=e.replace(/_/g,``).toLowerCase(),n=t[0]===`-`?-1:1;return`+-`.indexOf(t[0])>=0&&(t=t.slice(1)),t===`.inf`?n===1?1/0:-1/0:t===`.nan`?NaN:n*parseFloat(t,10)}var da=/^[-+]?[0-9]+e/;function fa(e,t){var n;if(isNaN(e))switch(t){case`lowercase`:return`.nan`;case`uppercase`:return`.NAN`;case`camelcase`:return`.NaN`}else if(e===1/0)switch(t){case`lowercase`:return`.inf`;case`uppercase`:return`.INF`;case`camelcase`:return`.Inf`}else if(e===-1/0)switch(t){case`lowercase`:return`-.inf`;case`uppercase`:return`-.INF`;case`camelcase`:return`-.Inf`}else if(L.isNegativeZero(e))return`-0.0`;return n=e.toString(10),da.test(n)?n.replace(`e`,`.e`):n}function pa(e){return Object.prototype.toString.call(e)===`[object Number]`&&(e%1!=0||L.isNegativeZero(e))}var ma=new z(`tag:yaml.org,2002:float`,{kind:`scalar`,resolve:la,construct:ua,predicate:pa,represent:fa,defaultStyle:`lowercase`}),ha=Ki.extend({implicit:[Xi,ea,sa,ma]}),ga=ha,_a=RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$`),va=RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$`);function ya(e){return e===null?!1:_a.exec(e)!==null||va.exec(e)!==null}function ba(e){var t,n,r,i,a,o,s,c=0,l=null,u,d,f;if(t=_a.exec(e),t===null&&(t=va.exec(e)),t===null)throw Error(`Date resolve error`);if(n=+t[1],r=t[2]-1,i=+t[3],!t[4])return new Date(Date.UTC(n,r,i));if(a=+t[4],o=+t[5],s=+t[6],t[7]){for(c=t[7].slice(0,3);c.length<3;)c+=`0`;c=+c}return t[9]&&(u=+t[10],d=+(t[11]||0),l=(u*60+d)*6e4,t[9]===`-`&&(l=-l)),f=new Date(Date.UTC(n,r,i,a,o,s,c)),l&&f.setTime(f.getTime()-l),f}function xa(e){return e.toISOString()}var Sa=new z(`tag:yaml.org,2002:timestamp`,{kind:`scalar`,resolve:ya,construct:ba,instanceOf:Date,represent:xa});function Ca(e){return e===`<<`||e===null}var wa=new z(`tag:yaml.org,2002:merge`,{kind:`scalar`,resolve:Ca}),Ta=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function Ea(e){if(e===null)return!1;var t,n,r=0,i=e.length,a=Ta;for(n=0;n<i;n++)if(t=a.indexOf(e.charAt(n)),!(t>64)){if(t<0)return!1;r+=6}return r%8==0}function Da(e){var t,n,r=e.replace(/[\r\n=]/g,``),i=r.length,a=Ta,o=0,s=[];for(t=0;t<i;t++)t%4==0&&t&&(s.push(o>>16&255),s.push(o>>8&255),s.push(o&255)),o=o<<6|a.indexOf(r.charAt(t));return n=i%4*6,n===0?(s.push(o>>16&255),s.push(o>>8&255),s.push(o&255)):n===18?(s.push(o>>10&255),s.push(o>>2&255)):n===12&&s.push(o>>4&255),new Uint8Array(s)}function Oa(e){var t=``,n=0,r,i,a=e.length,o=Ta;for(r=0;r<a;r++)r%3==0&&r&&(t+=o[n>>18&63],t+=o[n>>12&63],t+=o[n>>6&63],t+=o[n&63]),n=(n<<8)+e[r];return i=a%3,i===0?(t+=o[n>>18&63],t+=o[n>>12&63],t+=o[n>>6&63],t+=o[n&63]):i===2?(t+=o[n>>10&63],t+=o[n>>4&63],t+=o[n<<2&63],t+=o[64]):i===1&&(t+=o[n>>2&63],t+=o[n<<4&63],t+=o[64],t+=o[64]),t}function ka(e){return Object.prototype.toString.call(e)===`[object Uint8Array]`}var Aa=new z(`tag:yaml.org,2002:binary`,{kind:`scalar`,resolve:Ea,construct:Da,predicate:ka,represent:Oa}),ja=Object.prototype.hasOwnProperty,Ma=Object.prototype.toString;function Na(e){if(e===null)return!0;var t=[],n,r,i,a,o,s=e;for(n=0,r=s.length;n<r;n+=1){if(i=s[n],o=!1,Ma.call(i)!==`[object Object]`)return!1;for(a in i)if(ja.call(i,a))if(!o)o=!0;else return!1;if(!o)return!1;if(t.indexOf(a)===-1)t.push(a);else return!1}return!0}function Pa(e){return e===null?[]:e}var Fa=new z(`tag:yaml.org,2002:omap`,{kind:`sequence`,resolve:Na,construct:Pa}),Ia=Object.prototype.toString;function La(e){if(e===null)return!0;var t,n,r,i,a,o=e;for(a=Array(o.length),t=0,n=o.length;t<n;t+=1){if(r=o[t],Ia.call(r)!==`[object Object]`||(i=Object.keys(r),i.length!==1))return!1;a[t]=[i[0],r[i[0]]]}return!0}function Ra(e){if(e===null)return[];var t,n,r,i,a,o=e;for(a=Array(o.length),t=0,n=o.length;t<n;t+=1)r=o[t],i=Object.keys(r),a[t]=[i[0],r[i[0]]];return a}var za=new z(`tag:yaml.org,2002:pairs`,{kind:`sequence`,resolve:La,construct:Ra}),Ba=Object.prototype.hasOwnProperty;function Va(e){if(e===null)return!0;var t,n=e;for(t in n)if(Ba.call(n,t)&&n[t]!==null)return!1;return!0}function Ha(e){return e===null?{}:e}var Ua=new z(`tag:yaml.org,2002:set`,{kind:`mapping`,resolve:Va,construct:Ha}),Wa=ga.extend({implicit:[Sa,wa],explicit:[Aa,Fa,za,Ua]}),B=Object.prototype.hasOwnProperty,Ga=1,Ka=2,qa=3,Ja=4,Ya=1,Xa=2,Za=3,Qa=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,$a=/[\x85\u2028\u2029]/,eo=/[,\[\]\{\}]/,to=/^(?:!|!!|![a-z\-]+!)$/i,no=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function ro(e){return Object.prototype.toString.call(e)}function V(e){return e===10||e===13}function H(e){return e===9||e===32}function U(e){return e===9||e===32||e===10||e===13}function W(e){return e===44||e===91||e===93||e===123||e===125}function io(e){var t;return 48<=e&&e<=57?e-48:(t=e|32,97<=t&&t<=102?t-97+10:-1)}function ao(e){return e===120?2:e===117?4:e===85?8:0}function oo(e){return 48<=e&&e<=57?e-48:-1}function so(e){return e===48?`\0`:e===97?`\x07`:e===98?`\b`:e===116||e===9?`	`:e===110?`
`:e===118?`\v`:e===102?`\f`:e===114?`\r`:e===101?`\x1B`:e===32?` `:e===34?`"`:e===47?`/`:e===92?`\\`:e===78?``:e===95?`\xA0`:e===76?`\u2028`:e===80?`\u2029`:``}function co(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function lo(e,t,n){t===`__proto__`?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,writable:!0,value:n}):e[t]=n}for(var uo=Array(256),fo=Array(256),G=0;G<256;G++)uo[G]=so(G)?1:0,fo[G]=so(G);function po(e,t){this.input=e,this.filename=t.filename||null,this.schema=t.schema||Wa,this.onWarning=t.onWarning||null,this.legacy=t.legacy||!1,this.json=t.json||!1,this.listener=t.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function mo(e,t){var n={name:e.filename,buffer:e.input.slice(0,-1),position:e.position,line:e.line,column:e.position-e.lineStart};return n.snippet=Pi(n),new R(t,n)}function K(e,t){throw mo(e,t)}function ho(e,t){e.onWarning&&e.onWarning.call(null,mo(e,t))}var go={YAML:function(e,t,n){var r,i,a;e.version!==null&&K(e,`duplication of %YAML directive`),n.length!==1&&K(e,`YAML directive accepts exactly one argument`),r=/^([0-9]+)\.([0-9]+)$/.exec(n[0]),r===null&&K(e,`ill-formed argument of the YAML directive`),i=parseInt(r[1],10),a=parseInt(r[2],10),i!==1&&K(e,`unacceptable YAML version of the document`),e.version=n[0],e.checkLineBreaks=a<2,a!==1&&a!==2&&ho(e,`unsupported YAML version of the document`)},TAG:function(e,t,n){var r,i;n.length!==2&&K(e,`TAG directive accepts exactly two arguments`),r=n[0],i=n[1],to.test(r)||K(e,`ill-formed tag handle (first argument) of the TAG directive`),B.call(e.tagMap,r)&&K(e,`there is a previously declared suffix for "`+r+`" tag handle`),no.test(i)||K(e,`ill-formed tag prefix (second argument) of the TAG directive`);try{i=decodeURIComponent(i)}catch{K(e,`tag prefix is malformed: `+i)}e.tagMap[r]=i}};function q(e,t,n,r){var i,a,o,s;if(t<n){if(s=e.input.slice(t,n),r)for(i=0,a=s.length;i<a;i+=1)o=s.charCodeAt(i),o===9||32<=o&&o<=1114111||K(e,`expected valid JSON character`);else Qa.test(s)&&K(e,`the stream contains non-printable characters`);e.result+=s}}function _o(e,t,n,r){var i,a,o,s;for(L.isObject(n)||K(e,`cannot merge mappings; the provided source object is unacceptable`),i=Object.keys(n),o=0,s=i.length;o<s;o+=1)a=i[o],B.call(t,a)||(lo(t,a,n[a]),r[a]=!0)}function J(e,t,n,r,i,a,o,s,c){var l,u;if(Array.isArray(i))for(i=Array.prototype.slice.call(i),l=0,u=i.length;l<u;l+=1)Array.isArray(i[l])&&K(e,`nested arrays are not supported inside keys`),typeof i==`object`&&ro(i[l])===`[object Object]`&&(i[l]=`[object Object]`);if(typeof i==`object`&&ro(i)===`[object Object]`&&(i=`[object Object]`),i=String(i),t===null&&(t={}),r===`tag:yaml.org,2002:merge`)if(Array.isArray(a))for(l=0,u=a.length;l<u;l+=1)_o(e,t,a[l],n);else _o(e,t,a,n);else !e.json&&!B.call(n,i)&&B.call(t,i)&&(e.line=o||e.line,e.lineStart=s||e.lineStart,e.position=c||e.position,K(e,`duplicated mapping key`)),lo(t,i,a),delete n[i];return t}function vo(e){var t=e.input.charCodeAt(e.position);t===10?e.position++:t===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):K(e,`a line break is expected`),e.line+=1,e.lineStart=e.position,e.firstTabInLine=-1}function Y(e,t,n){for(var r=0,i=e.input.charCodeAt(e.position);i!==0;){for(;H(i);)i===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),i=e.input.charCodeAt(++e.position);if(t&&i===35)do i=e.input.charCodeAt(++e.position);while(i!==10&&i!==13&&i!==0);if(V(i))for(vo(e),i=e.input.charCodeAt(e.position),r++,e.lineIndent=0;i===32;)e.lineIndent++,i=e.input.charCodeAt(++e.position);else break}return n!==-1&&r!==0&&e.lineIndent<n&&ho(e,`deficient indentation`),r}function yo(e){var t=e.position,n=e.input.charCodeAt(t);return!!((n===45||n===46)&&n===e.input.charCodeAt(t+1)&&n===e.input.charCodeAt(t+2)&&(t+=3,n=e.input.charCodeAt(t),n===0||U(n)))}function bo(e,t){t===1?e.result+=` `:t>1&&(e.result+=L.repeat(`
`,t-1))}function xo(e,t,n){var r,i,a,o,s,c,l,u,d=e.kind,f=e.result,p=e.input.charCodeAt(e.position);if(U(p)||W(p)||p===35||p===38||p===42||p===33||p===124||p===62||p===39||p===34||p===37||p===64||p===96||(p===63||p===45)&&(i=e.input.charCodeAt(e.position+1),U(i)||n&&W(i)))return!1;for(e.kind=`scalar`,e.result=``,a=o=e.position,s=!1;p!==0;){if(p===58){if(i=e.input.charCodeAt(e.position+1),U(i)||n&&W(i))break}else if(p===35){if(r=e.input.charCodeAt(e.position-1),U(r))break}else if(e.position===e.lineStart&&yo(e)||n&&W(p))break;else if(V(p))if(c=e.line,l=e.lineStart,u=e.lineIndent,Y(e,!1,-1),e.lineIndent>=t){s=!0,p=e.input.charCodeAt(e.position);continue}else{e.position=o,e.line=c,e.lineStart=l,e.lineIndent=u;break}s&&=(q(e,a,o,!1),bo(e,e.line-c),a=o=e.position,!1),H(p)||(o=e.position+1),p=e.input.charCodeAt(++e.position)}return q(e,a,o,!1),e.result?!0:(e.kind=d,e.result=f,!1)}function So(e,t){var n=e.input.charCodeAt(e.position),r,i;if(n!==39)return!1;for(e.kind=`scalar`,e.result=``,e.position++,r=i=e.position;(n=e.input.charCodeAt(e.position))!==0;)if(n===39)if(q(e,r,e.position,!0),n=e.input.charCodeAt(++e.position),n===39)r=e.position,e.position++,i=e.position;else return!0;else V(n)?(q(e,r,i,!0),bo(e,Y(e,!1,t)),r=i=e.position):e.position===e.lineStart&&yo(e)?K(e,`unexpected end of the document within a single quoted scalar`):(e.position++,i=e.position);K(e,`unexpected end of the stream within a single quoted scalar`)}function Co(e,t){var n,r,i,a,o,s=e.input.charCodeAt(e.position);if(s!==34)return!1;for(e.kind=`scalar`,e.result=``,e.position++,n=r=e.position;(s=e.input.charCodeAt(e.position))!==0;)if(s===34)return q(e,n,e.position,!0),e.position++,!0;else if(s===92){if(q(e,n,e.position,!0),s=e.input.charCodeAt(++e.position),V(s))Y(e,!1,t);else if(s<256&&uo[s])e.result+=fo[s],e.position++;else if((o=ao(s))>0){for(i=o,a=0;i>0;i--)s=e.input.charCodeAt(++e.position),(o=io(s))>=0?a=(a<<4)+o:K(e,`expected hexadecimal character`);e.result+=co(a),e.position++}else K(e,`unknown escape sequence`);n=r=e.position}else V(s)?(q(e,n,r,!0),bo(e,Y(e,!1,t)),n=r=e.position):e.position===e.lineStart&&yo(e)?K(e,`unexpected end of the document within a double quoted scalar`):(e.position++,r=e.position);K(e,`unexpected end of the stream within a double quoted scalar`)}function wo(e,t){var n=!0,r,i,a,o=e.tag,s,c=e.anchor,l,u,d,f,p,m=Object.create(null),h,g,_,v=e.input.charCodeAt(e.position);if(v===91)u=93,p=!1,s=[];else if(v===123)u=125,p=!0,s={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=s),v=e.input.charCodeAt(++e.position);v!==0;){if(Y(e,!0,t),v=e.input.charCodeAt(e.position),v===u)return e.position++,e.tag=o,e.anchor=c,e.kind=p?`mapping`:`sequence`,e.result=s,!0;n?v===44&&K(e,`expected the node content, but found ','`):K(e,`missed comma between flow collection entries`),g=h=_=null,d=f=!1,v===63&&(l=e.input.charCodeAt(e.position+1),U(l)&&(d=f=!0,e.position++,Y(e,!0,t))),r=e.line,i=e.lineStart,a=e.position,X(e,t,Ga,!1,!0),g=e.tag,h=e.result,Y(e,!0,t),v=e.input.charCodeAt(e.position),(f||e.line===r)&&v===58&&(d=!0,v=e.input.charCodeAt(++e.position),Y(e,!0,t),X(e,t,Ga,!1,!0),_=e.result),p?J(e,s,m,g,h,_,r,i,a):d?s.push(J(e,null,m,g,h,_,r,i,a)):s.push(h),Y(e,!0,t),v=e.input.charCodeAt(e.position),v===44?(n=!0,v=e.input.charCodeAt(++e.position)):n=!1}K(e,`unexpected end of the stream within a flow collection`)}function To(e,t){var n,r,i=Ya,a=!1,o=!1,s=t,c=0,l=!1,u,d=e.input.charCodeAt(e.position);if(d===124)r=!1;else if(d===62)r=!0;else return!1;for(e.kind=`scalar`,e.result=``;d!==0;)if(d=e.input.charCodeAt(++e.position),d===43||d===45)Ya===i?i=d===43?Za:Xa:K(e,`repeat of a chomping mode identifier`);else if((u=oo(d))>=0)u===0?K(e,`bad explicit indentation width of a block scalar; it cannot be less than one`):o?K(e,`repeat of an indentation width identifier`):(s=t+u-1,o=!0);else break;if(H(d)){do d=e.input.charCodeAt(++e.position);while(H(d));if(d===35)do d=e.input.charCodeAt(++e.position);while(!V(d)&&d!==0)}for(;d!==0;){for(vo(e),e.lineIndent=0,d=e.input.charCodeAt(e.position);(!o||e.lineIndent<s)&&d===32;)e.lineIndent++,d=e.input.charCodeAt(++e.position);if(!o&&e.lineIndent>s&&(s=e.lineIndent),V(d)){c++;continue}if(e.lineIndent<s){i===Za?e.result+=L.repeat(`
`,a?1+c:c):i===Ya&&a&&(e.result+=`
`);break}for(r?H(d)?(l=!0,e.result+=L.repeat(`
`,a?1+c:c)):l?(l=!1,e.result+=L.repeat(`
`,c+1)):c===0?a&&(e.result+=` `):e.result+=L.repeat(`
`,c):e.result+=L.repeat(`
`,a?1+c:c),a=!0,o=!0,c=0,n=e.position;!V(d)&&d!==0;)d=e.input.charCodeAt(++e.position);q(e,n,e.position,!1)}return!0}function Eo(e,t){var n,r=e.tag,i=e.anchor,a=[],o,s=!1,c;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=a),c=e.input.charCodeAt(e.position);c!==0&&(e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,K(e,`tab characters must not be used in indentation`)),!(c!==45||(o=e.input.charCodeAt(e.position+1),!U(o))));){if(s=!0,e.position++,Y(e,!0,-1)&&e.lineIndent<=t){a.push(null),c=e.input.charCodeAt(e.position);continue}if(n=e.line,X(e,t,qa,!1,!0),a.push(e.result),Y(e,!0,-1),c=e.input.charCodeAt(e.position),(e.line===n||e.lineIndent>t)&&c!==0)K(e,`bad indentation of a sequence entry`);else if(e.lineIndent<t)break}return s?(e.tag=r,e.anchor=i,e.kind=`sequence`,e.result=a,!0):!1}function Do(e,t,n){var r,i,a,o,s,c,l=e.tag,u=e.anchor,d={},f=Object.create(null),p=null,m=null,h=null,g=!1,_=!1,v;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=d),v=e.input.charCodeAt(e.position);v!==0;){if(!g&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,K(e,`tab characters must not be used in indentation`)),r=e.input.charCodeAt(e.position+1),a=e.line,(v===63||v===58)&&U(r))v===63?(g&&(J(e,d,f,p,m,null,o,s,c),p=m=h=null),_=!0,g=!0,i=!0):g?(g=!1,i=!0):K(e,`incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line`),e.position+=1,v=r;else{if(o=e.line,s=e.lineStart,c=e.position,!X(e,n,Ka,!1,!0))break;if(e.line===a){for(v=e.input.charCodeAt(e.position);H(v);)v=e.input.charCodeAt(++e.position);if(v===58)v=e.input.charCodeAt(++e.position),U(v)||K(e,`a whitespace character is expected after the key-value separator within a block mapping`),g&&(J(e,d,f,p,m,null,o,s,c),p=m=h=null),_=!0,g=!1,i=!1,p=e.tag,m=e.result;else if(_)K(e,`can not read an implicit mapping pair; a colon is missed`);else return e.tag=l,e.anchor=u,!0}else if(_)K(e,`can not read a block mapping entry; a multiline key may not be an implicit key`);else return e.tag=l,e.anchor=u,!0}if((e.line===a||e.lineIndent>t)&&(g&&(o=e.line,s=e.lineStart,c=e.position),X(e,t,Ja,!0,i)&&(g?m=e.result:h=e.result),g||(J(e,d,f,p,m,h,o,s,c),p=m=h=null),Y(e,!0,-1),v=e.input.charCodeAt(e.position)),(e.line===a||e.lineIndent>t)&&v!==0)K(e,`bad indentation of a mapping entry`);else if(e.lineIndent<t)break}return g&&J(e,d,f,p,m,null,o,s,c),_&&(e.tag=l,e.anchor=u,e.kind=`mapping`,e.result=d),_}function Oo(e){var t,n=!1,r=!1,i,a,o=e.input.charCodeAt(e.position);if(o!==33)return!1;if(e.tag!==null&&K(e,`duplication of a tag property`),o=e.input.charCodeAt(++e.position),o===60?(n=!0,o=e.input.charCodeAt(++e.position)):o===33?(r=!0,i=`!!`,o=e.input.charCodeAt(++e.position)):i=`!`,t=e.position,n){do o=e.input.charCodeAt(++e.position);while(o!==0&&o!==62);e.position<e.length?(a=e.input.slice(t,e.position),o=e.input.charCodeAt(++e.position)):K(e,`unexpected end of the stream within a verbatim tag`)}else{for(;o!==0&&!U(o);)o===33&&(r?K(e,`tag suffix cannot contain exclamation marks`):(i=e.input.slice(t-1,e.position+1),to.test(i)||K(e,`named tag handle cannot contain such characters`),r=!0,t=e.position+1)),o=e.input.charCodeAt(++e.position);a=e.input.slice(t,e.position),eo.test(a)&&K(e,`tag suffix cannot contain flow indicator characters`)}a&&!no.test(a)&&K(e,`tag name cannot contain such characters: `+a);try{a=decodeURIComponent(a)}catch{K(e,`tag name is malformed: `+a)}return n?e.tag=a:B.call(e.tagMap,i)?e.tag=e.tagMap[i]+a:i===`!`?e.tag=`!`+a:i===`!!`?e.tag=`tag:yaml.org,2002:`+a:K(e,`undeclared tag handle "`+i+`"`),!0}function ko(e){var t,n=e.input.charCodeAt(e.position);if(n!==38)return!1;for(e.anchor!==null&&K(e,`duplication of an anchor property`),n=e.input.charCodeAt(++e.position),t=e.position;n!==0&&!U(n)&&!W(n);)n=e.input.charCodeAt(++e.position);return e.position===t&&K(e,`name of an anchor node must contain at least one character`),e.anchor=e.input.slice(t,e.position),!0}function Ao(e){var t,n,r=e.input.charCodeAt(e.position);if(r!==42)return!1;for(r=e.input.charCodeAt(++e.position),t=e.position;r!==0&&!U(r)&&!W(r);)r=e.input.charCodeAt(++e.position);return e.position===t&&K(e,`name of an alias node must contain at least one character`),n=e.input.slice(t,e.position),B.call(e.anchorMap,n)||K(e,`unidentified alias "`+n+`"`),e.result=e.anchorMap[n],Y(e,!0,-1),!0}function X(e,t,n,r,i){var a,o,s,c=1,l=!1,u=!1,d,f,p,m,h,g;if(e.listener!==null&&e.listener(`open`,e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,a=o=s=Ja===n||qa===n,r&&Y(e,!0,-1)&&(l=!0,e.lineIndent>t?c=1:e.lineIndent===t?c=0:e.lineIndent<t&&(c=-1)),c===1)for(;Oo(e)||ko(e);)Y(e,!0,-1)?(l=!0,s=a,e.lineIndent>t?c=1:e.lineIndent===t?c=0:e.lineIndent<t&&(c=-1)):s=!1;if(s&&=l||i,(c===1||Ja===n)&&(h=Ga===n||Ka===n?t:t+1,g=e.position-e.lineStart,c===1?s&&(Eo(e,g)||Do(e,g,h))||wo(e,h)?u=!0:(o&&To(e,h)||So(e,h)||Co(e,h)?u=!0:Ao(e)?(u=!0,(e.tag!==null||e.anchor!==null)&&K(e,`alias node should not have any properties`)):xo(e,h,Ga===n)&&(u=!0,e.tag===null&&(e.tag=`?`)),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):c===0&&(u=s&&Eo(e,g))),e.tag===null)e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);else if(e.tag===`?`){for(e.result!==null&&e.kind!==`scalar`&&K(e,`unacceptable node kind for !<?> tag; it should be "scalar", not "`+e.kind+`"`),d=0,f=e.implicitTypes.length;d<f;d+=1)if(m=e.implicitTypes[d],m.resolve(e.result)){e.result=m.construct(e.result),e.tag=m.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else if(e.tag!==`!`){if(B.call(e.typeMap[e.kind||`fallback`],e.tag))m=e.typeMap[e.kind||`fallback`][e.tag];else for(m=null,p=e.typeMap.multi[e.kind||`fallback`],d=0,f=p.length;d<f;d+=1)if(e.tag.slice(0,p[d].tag.length)===p[d].tag){m=p[d];break}m||K(e,`unknown tag !<`+e.tag+`>`),e.result!==null&&m.kind!==e.kind&&K(e,`unacceptable node kind for !<`+e.tag+`> tag; it should be "`+m.kind+`", not "`+e.kind+`"`),m.resolve(e.result,e.tag)?(e.result=m.construct(e.result,e.tag),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):K(e,`cannot resolve a node with !<`+e.tag+`> explicit tag`)}return e.listener!==null&&e.listener(`close`,e),e.tag!==null||e.anchor!==null||u}function jo(e){var t=e.position,n,r,i,a=!1,o;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap=Object.create(null),e.anchorMap=Object.create(null);(o=e.input.charCodeAt(e.position))!==0&&(Y(e,!0,-1),o=e.input.charCodeAt(e.position),!(e.lineIndent>0||o!==37));){for(a=!0,o=e.input.charCodeAt(++e.position),n=e.position;o!==0&&!U(o);)o=e.input.charCodeAt(++e.position);for(r=e.input.slice(n,e.position),i=[],r.length<1&&K(e,`directive name must not be less than one character in length`);o!==0;){for(;H(o);)o=e.input.charCodeAt(++e.position);if(o===35){do o=e.input.charCodeAt(++e.position);while(o!==0&&!V(o));break}if(V(o))break;for(n=e.position;o!==0&&!U(o);)o=e.input.charCodeAt(++e.position);i.push(e.input.slice(n,e.position))}o!==0&&vo(e),B.call(go,r)?go[r](e,r,i):ho(e,`unknown document directive "`+r+`"`)}if(Y(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,Y(e,!0,-1)):a&&K(e,`directives end mark is expected`),X(e,e.lineIndent-1,Ja,!1,!0),Y(e,!0,-1),e.checkLineBreaks&&$a.test(e.input.slice(t,e.position))&&ho(e,`non-ASCII line breaks are interpreted as content`),e.documents.push(e.result),e.position===e.lineStart&&yo(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,Y(e,!0,-1));return}if(e.position<e.length-1)K(e,`end of the stream or a document separator is expected`);else return}function Mo(e,t){e=String(e),t||={},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var n=new po(e,t),r=e.indexOf(`\0`);for(r!==-1&&(n.position=r,K(n,`null byte is not allowed in input`)),n.input+=`\0`;n.input.charCodeAt(n.position)===32;)n.lineIndent+=1,n.position+=1;for(;n.position<n.length-1;)jo(n);return n.documents}function No(e,t,n){typeof t==`object`&&t&&n===void 0&&(n=t,t=null);var r=Mo(e,n);if(typeof t!=`function`)return r;for(var i=0,a=r.length;i<a;i+=1)t(r[i])}function Po(e,t){var n=Mo(e,t);if(n.length!==0){if(n.length===1)return n[0];throw new R(`expected a single document in the stream, but found more`)}}var Fo={loadAll:No,load:Po},Io=Object.prototype.toString,Lo=Object.prototype.hasOwnProperty,Ro=65279,zo=9,Bo=10,Vo=13,Ho=32,Uo=33,Wo=34,Go=35,Ko=37,qo=38,Jo=39,Yo=42,Xo=44,Zo=45,Qo=58,$o=61,es=62,ts=63,ns=64,rs=91,is=93,as=96,os=123,ss=124,cs=125,Z={};Z[0]=`\\0`,Z[7]=`\\a`,Z[8]=`\\b`,Z[9]=`\\t`,Z[10]=`\\n`,Z[11]=`\\v`,Z[12]=`\\f`,Z[13]=`\\r`,Z[27]=`\\e`,Z[34]=`\\"`,Z[92]=`\\\\`,Z[133]=`\\N`,Z[160]=`\\_`,Z[8232]=`\\L`,Z[8233]=`\\P`;var ls=[`y`,`Y`,`yes`,`Yes`,`YES`,`on`,`On`,`ON`,`n`,`N`,`no`,`No`,`NO`,`off`,`Off`,`OFF`],us=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function ds(e,t){var n,r,i,a,o,s,c;if(t===null)return{};for(n={},r=Object.keys(t),i=0,a=r.length;i<a;i+=1)o=r[i],s=String(t[o]),o.slice(0,2)===`!!`&&(o=`tag:yaml.org,2002:`+o.slice(2)),c=e.compiledTypeMap.fallback[o],c&&Lo.call(c.styleAliases,s)&&(s=c.styleAliases[s]),n[o]=s;return n}function fs(e){var t=e.toString(16).toUpperCase(),n,r;if(e<=255)n=`x`,r=2;else if(e<=65535)n=`u`,r=4;else if(e<=4294967295)n=`U`,r=8;else throw new R(`code point within a string may not be greater than 0xFFFFFFFF`);return`\\`+n+L.repeat(`0`,r-t.length)+t}var ps=1,ms=2;function hs(e){this.schema=e.schema||Wa,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=L.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=ds(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.quotingType=e.quotingType===`"`?ms:ps,this.forceQuotes=e.forceQuotes||!1,this.replacer=typeof e.replacer==`function`?e.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result=``,this.duplicates=[],this.usedDuplicates=null}function gs(e,t){for(var n=L.repeat(` `,t),r=0,i=-1,a=``,o,s=e.length;r<s;)i=e.indexOf(`
`,r),i===-1?(o=e.slice(r),r=s):(o=e.slice(r,i+1),r=i+1),o.length&&o!==`
`&&(a+=n),a+=o;return a}function _s(e,t){return`
`+L.repeat(` `,e.indent*t)}function vs(e,t){var n,r,i;for(n=0,r=e.implicitTypes.length;n<r;n+=1)if(i=e.implicitTypes[n],i.resolve(t))return!0;return!1}function ys(e){return e===Ho||e===zo}function bs(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==Ro||65536<=e&&e<=1114111}function xs(e){return bs(e)&&e!==Ro&&e!==Vo&&e!==Bo}function Ss(e,t,n){var r=xs(e),i=r&&!ys(e);return(n?r:r&&e!==Xo&&e!==rs&&e!==is&&e!==os&&e!==cs)&&e!==Go&&!(t===Qo&&!i)||xs(t)&&!ys(t)&&e===Go||t===Qo&&i}function Cs(e){return bs(e)&&e!==Ro&&!ys(e)&&e!==Zo&&e!==ts&&e!==Qo&&e!==Xo&&e!==rs&&e!==is&&e!==os&&e!==cs&&e!==Go&&e!==qo&&e!==Yo&&e!==Uo&&e!==ss&&e!==$o&&e!==es&&e!==Jo&&e!==Wo&&e!==Ko&&e!==ns&&e!==as}function ws(e){return!ys(e)&&e!==Qo}function Ts(e,t){var n=e.charCodeAt(t),r;return n>=55296&&n<=56319&&t+1<e.length&&(r=e.charCodeAt(t+1),r>=56320&&r<=57343)?(n-55296)*1024+r-56320+65536:n}function Es(e){return/^\n* /.test(e)}var Ds=1,Os=2,ks=3,As=4,Q=5;function js(e,t,n,r,i,a,o,s){var c,l=0,u=null,d=!1,f=!1,p=r!==-1,m=-1,h=Cs(Ts(e,0))&&ws(Ts(e,e.length-1));if(t||o)for(c=0;c<e.length;l>=65536?c+=2:c++){if(l=Ts(e,c),!bs(l))return Q;h&&=Ss(l,u,s),u=l}else{for(c=0;c<e.length;l>=65536?c+=2:c++){if(l=Ts(e,c),l===Bo)d=!0,p&&(f||=c-m-1>r&&e[m+1]!==` `,m=c);else if(!bs(l))return Q;h&&=Ss(l,u,s),u=l}f||=p&&c-m-1>r&&e[m+1]!==` `}return!d&&!f?h&&!o&&!i(e)?Ds:a===ms?Q:Os:n>9&&Es(e)?Q:o?a===ms?Q:Os:f?As:ks}function Ms(e,t,n,r,i){e.dump=function(){if(t.length===0)return e.quotingType===ms?`""`:`''`;if(!e.noCompatMode&&(ls.indexOf(t)!==-1||us.test(t)))return e.quotingType===ms?`"`+t+`"`:`'`+t+`'`;var a=e.indent*Math.max(1,n),o=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-a),s=r||e.flowLevel>-1&&n>=e.flowLevel;function c(t){return vs(e,t)}switch(js(t,s,e.indent,o,c,e.quotingType,e.forceQuotes&&!r,i)){case Ds:return t;case Os:return`'`+t.replace(/'/g,`''`)+`'`;case ks:return`|`+Ns(t,e.indent)+Ps(gs(t,a));case As:return`>`+Ns(t,e.indent)+Ps(gs(Fs(t,o),a));case Q:return`"`+Ls(t)+`"`;default:throw new R(`impossible error: invalid scalar style`)}}()}function Ns(e,t){var n=Es(e)?String(t):``,r=e[e.length-1]===`
`;return n+(r&&(e[e.length-2]===`
`||e===`
`)?`+`:r?``:`-`)+`
`}function Ps(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function Fs(e,t){for(var n=/(\n+)([^\n]*)/g,r=function(){var r=e.indexOf(`
`);return r=r===-1?e.length:r,n.lastIndex=r,Is(e.slice(0,r),t)}(),i=e[0]===`
`||e[0]===` `,a,o;o=n.exec(e);){var s=o[1],c=o[2];a=c[0]===` `,r+=s+(!i&&!a&&c!==``?`
`:``)+Is(c,t),i=a}return r}function Is(e,t){if(e===``||e[0]===` `)return e;for(var n=/ [^ ]/g,r,i=0,a,o=0,s=0,c=``;r=n.exec(e);)s=r.index,s-i>t&&(a=o>i?o:s,c+=`
`+e.slice(i,a),i=a+1),o=s;return c+=`
`,e.length-i>t&&o>i?c+=e.slice(i,o)+`
`+e.slice(o+1):c+=e.slice(i),c.slice(1)}function Ls(e){for(var t=``,n=0,r,i=0;i<e.length;n>=65536?i+=2:i++)n=Ts(e,i),r=Z[n],!r&&bs(n)?(t+=e[i],n>=65536&&(t+=e[i+1])):t+=r||fs(n);return t}function Rs(e,t,n){var r=``,i=e.tag,a,o,s;for(a=0,o=n.length;a<o;a+=1)s=n[a],e.replacer&&(s=e.replacer.call(n,String(a),s)),($(e,t,s,!1,!1)||s===void 0&&$(e,t,null,!1,!1))&&(r!==``&&(r+=`,`+(e.condenseFlow?``:` `)),r+=e.dump);e.tag=i,e.dump=`[`+r+`]`}function zs(e,t,n,r){var i=``,a=e.tag,o,s,c;for(o=0,s=n.length;o<s;o+=1)c=n[o],e.replacer&&(c=e.replacer.call(n,String(o),c)),($(e,t+1,c,!0,!0,!1,!0)||c===void 0&&$(e,t+1,null,!0,!0,!1,!0))&&((!r||i!==``)&&(i+=_s(e,t)),e.dump&&Bo===e.dump.charCodeAt(0)?i+=`-`:i+=`- `,i+=e.dump);e.tag=a,e.dump=i||`[]`}function Bs(e,t,n){var r=``,i=e.tag,a=Object.keys(n),o,s,c,l,u;for(o=0,s=a.length;o<s;o+=1)u=``,r!==``&&(u+=`, `),e.condenseFlow&&(u+=`"`),c=a[o],l=n[c],e.replacer&&(l=e.replacer.call(n,c,l)),$(e,t,c,!1,!1)&&(e.dump.length>1024&&(u+=`? `),u+=e.dump+(e.condenseFlow?`"`:``)+`:`+(e.condenseFlow?``:` `),$(e,t,l,!1,!1)&&(u+=e.dump,r+=u));e.tag=i,e.dump=`{`+r+`}`}function Vs(e,t,n,r){var i=``,a=e.tag,o=Object.keys(n),s,c,l,u,d,f;if(e.sortKeys===!0)o.sort();else if(typeof e.sortKeys==`function`)o.sort(e.sortKeys);else if(e.sortKeys)throw new R(`sortKeys must be a boolean or a function`);for(s=0,c=o.length;s<c;s+=1)f=``,(!r||i!==``)&&(f+=_s(e,t)),l=o[s],u=n[l],e.replacer&&(u=e.replacer.call(n,l,u)),$(e,t+1,l,!0,!0,!0)&&(d=e.tag!==null&&e.tag!==`?`||e.dump&&e.dump.length>1024,d&&(e.dump&&Bo===e.dump.charCodeAt(0)?f+=`?`:f+=`? `),f+=e.dump,d&&(f+=_s(e,t)),$(e,t+1,u,!0,d)&&(e.dump&&Bo===e.dump.charCodeAt(0)?f+=`:`:f+=`: `,f+=e.dump,i+=f));e.tag=a,e.dump=i||`{}`}function Hs(e,t,n){var r,i=n?e.explicitTypes:e.implicitTypes,a,o,s,c;for(a=0,o=i.length;a<o;a+=1)if(s=i[a],(s.instanceOf||s.predicate)&&(!s.instanceOf||typeof t==`object`&&t instanceof s.instanceOf)&&(!s.predicate||s.predicate(t))){if(n?s.multi&&s.representName?e.tag=s.representName(t):e.tag=s.tag:e.tag=`?`,s.represent){if(c=e.styleMap[s.tag]||s.defaultStyle,Io.call(s.represent)===`[object Function]`)r=s.represent(t,c);else if(Lo.call(s.represent,c))r=s.represent[c](t,c);else throw new R(`!<`+s.tag+`> tag resolver accepts not "`+c+`" style`);e.dump=r}return!0}return!1}function $(e,t,n,r,i,a,o){e.tag=null,e.dump=n,Hs(e,n,!1)||Hs(e,n,!0);var s=Io.call(e.dump),c=r,l;r&&=e.flowLevel<0||e.flowLevel>t;var u=s===`[object Object]`||s===`[object Array]`,d,f;if(u&&(d=e.duplicates.indexOf(n),f=d!==-1),(e.tag!==null&&e.tag!==`?`||f||e.indent!==2&&t>0)&&(i=!1),f&&e.usedDuplicates[d])e.dump=`*ref_`+d;else{if(u&&f&&!e.usedDuplicates[d]&&(e.usedDuplicates[d]=!0),s===`[object Object]`)r&&Object.keys(e.dump).length!==0?(Vs(e,t,e.dump,i),f&&(e.dump=`&ref_`+d+e.dump)):(Bs(e,t,e.dump),f&&(e.dump=`&ref_`+d+` `+e.dump));else if(s===`[object Array]`)r&&e.dump.length!==0?(e.noArrayIndent&&!o&&t>0?zs(e,t-1,e.dump,i):zs(e,t,e.dump,i),f&&(e.dump=`&ref_`+d+e.dump)):(Rs(e,t,e.dump),f&&(e.dump=`&ref_`+d+` `+e.dump));else if(s===`[object String]`)e.tag!==`?`&&Ms(e,e.dump,t,a,c);else if(s===`[object Undefined]`)return!1;else{if(e.skipInvalid)return!1;throw new R(`unacceptable kind of an object to dump `+s)}e.tag!==null&&e.tag!==`?`&&(l=encodeURI(e.tag[0]===`!`?e.tag.slice(1):e.tag).replace(/!/g,`%21`),l=e.tag[0]===`!`?`!`+l:l.slice(0,18)===`tag:yaml.org,2002:`?`!!`+l.slice(18):`!<`+l+`>`,e.dump=l+` `+e.dump)}return!0}function Us(e,t){var n=[],r=[],i,a;for(Ws(e,n,r),i=0,a=r.length;i<a;i+=1)t.duplicates.push(n[r[i]]);t.usedDuplicates=Array(a)}function Ws(e,t,n){var r,i,a;if(typeof e==`object`&&e)if(i=t.indexOf(e),i!==-1)n.indexOf(i)===-1&&n.push(i);else if(t.push(e),Array.isArray(e))for(i=0,a=e.length;i<a;i+=1)Ws(e[i],t,n);else for(r=Object.keys(e),i=0,a=r.length;i<a;i+=1)Ws(e[r[i]],t,n)}function Gs(e,t){t||={};var n=new hs(t);n.noRefs||Us(e,n);var r=e;return n.replacer&&(r=n.replacer.call({"":r},``,r)),$(n,0,r,!0,!0)?n.dump+`
`:``}var Ks={dump:Gs};function qs(e,t){return function(){throw Error(`Function yaml.`+e+` is removed in js-yaml 4. Use yaml.`+t+` instead, which is now safe by default.`)}}var Js={Type:z,Schema:Hi,FAILSAFE_SCHEMA:Ki,JSON_SCHEMA:ha,CORE_SCHEMA:ga,DEFAULT_SCHEMA:Wa,load:Fo.load,loadAll:Fo.loadAll,dump:Ks.dump,YAMLException:R,types:{binary:Aa,float:ma,map:Gi,null:Xi,pairs:za,set:Ua,timestamp:Sa,bool:ea,int:sa,merge:wa,omap:Fa,seq:Wi,str:Ui},safeLoad:qs(`safeLoad`,`load`),safeLoadAll:qs(`safeLoadAll`,`loadAll`),safeDump:qs(`safeDump`,`dump`)},Ys=Object.assign({"./items/body-skin.yaml":ui,"./items/body-vulva.yaml":di,"./items/body.yaml":fi,"./items/fertility.yaml":pi,"./items/symptom.yaml":mi,"./items/wellbeing.yaml":hi}),Xs=Object.assign({"./streams/activity.yaml":gi,"./streams/body.yaml":_i,"./streams/fertility.yaml":vi,"./streams/medication.yaml":yi,"./streams/nutrition.yaml":bi,"./streams/symptom.yaml":xi,"./streams/wellbeing.yaml":Si}),Zs=new Set([`label`,`description`,`reminder`,`repeatable`]),Qs=new Set(`body-skin-acne.body-vulva-mucus-inspect.body-vulva-mucus-stretch.body-vulva-wetness-feeling.body-vulva-wetness-wiping.body-vulva-bleeding.body-vulva-bleeding-browndark.body-vulva-bleeding-clots.body-urine-hormones-e3g.body-urine-hormones-lh.body-urine-hormones-pdg.body-urine-hormones-fsh.body-urine-hormones-hcg.fertility-cycles-start.fertility-cycles-period-end.fertility-cycles-peak-day.fertility-cycles-ovulation.fertility-cycles-fertile-window.fertility-sexual-activity.symptom-gastrointestinal-nausea.symptom-gastrointestinal-cramps.symptom-gastrointestinal-bloating.symptom-gastrointestinal-gas.symptom-gastrointestinal-cravings.symptom-gastrointestinal-diarrhea.symptom-gastrointestinal-constipation.symptom-pain-headache.symptom-pain-migraine.symptom-pain-sore-breasts.symptom-pain-backache.symptom-sleep-insomnia.symptom-general-fatigue.wellbeing-mood.wellbeing-sex-drive`.split(`.`));function $s(){let e={};for(let[t,n]of Object.entries(Ys))try{let t=Js.load(n);t&&typeof t==`object`&&Object.assign(e,t)}catch(e){console.warn(`[extra-hds-data-model] failed to parse ${t}`,e)}return e}function ec(){let e=[];for(let[t,n]of Object.entries(Xs))try{let t=Js.load(n);t&&e.push(t)}catch(e){console.warn(`[extra-hds-data-model] failed to parse ${t}`,e)}return e}function tc(){let e=$s(),t={};for(let[n,r]of Object.entries(e))if(Qs.has(n)){let e={};for(let t of Zs)t in r&&(e[t]=r[t]);Object.keys(e).length>0&&(t[n]=e)}else{let{unit:e,min:i,max:a,step:o,...s}=r;t[n]=s}return{items:t,streams:ec()}}var nc=null,rc=gn;async function ic(){let e=tc(),t;try{t=await y.initHDSModel({overload:e})}catch(e){let n=e;console.warn(`HDS overload failed validation — loading without overlay:`,n.message),n.errors&&console.warn(`Validation errors:`,n.errors),t=await y.initHDSModel()}try{nc=await t.converters.ensureEngine(`cervical-fluid`)}catch(e){console.warn(`cervical-fluid engine unavailable — mucus will not project:`,e)}En({getPreferredNfpMethod:()=>rc,getCervicalFluidEngine:()=>nc})}var ac=`(prefers-color-scheme: dark)`;function oc(e=window.location.search){let t=new URLSearchParams(e).get(`theme`);return t===`dark`||t===`light`?t:null}function sc(e,t){return e===`system`?t?`dark`:`light`:e}function cc(){return typeof window.matchMedia==`function`&&window.matchMedia(ac).matches}function lc(e){let t=oc()??sc(e,cc());return document.documentElement.dataset.theme=t,t}function uc(e){if(typeof window.matchMedia!=`function`)return()=>{};let t=window.matchMedia(ac),n=()=>{lc(e())};return t.addEventListener(`change`,n),()=>t.removeEventListener(`change`,n)}lc(`system`),uc(()=>`system`),O().then(()=>ic()).catch(e=>console.warn(`monitor bootstrap failed:`,e)).finally(()=>{(0,x.createRoot)(document.getElementById(`root`)).render((0,j.jsx)(b.StrictMode,{children:(0,j.jsx)(li,{})}))});
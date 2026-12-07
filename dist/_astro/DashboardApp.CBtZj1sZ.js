import{n as e}from"./rolldown-runtime.WkwZ5CU-.js";import{t}from"./react.CmU_e8vp.js";import{t as n}from"./jsx-runtime.D3mHhbkX.js";var r=e(t(),1),i=[{code:`MC510`,name:`Mecánica de Fluidos I`,modality:`VIRTUAL`,type:`T`,section:`C/D`,professor:`Ing. Pérez`,room:`Virtual`,color:`#0071e3`},{code:`MC520`,name:`Termodinámica Aplicada`,modality:`VIRTUAL`,type:`T`,section:`C/D`,professor:`Ing. García`,room:`Virtual`,color:`#bf5af2`},{code:`MC500`,name:`Mecánica de Sólidos II`,modality:`VIRTUAL`,type:`T`,section:`C/D`,professor:`Ing. López`,room:`Virtual`,color:`#30d158`}],a=[`07-08`,`08-09`,`09-10`,`10-11`,`11-12`,`12-13`,`13-14`,`14-15`,`15-16`,`16-17`,`17-18`,`18-19`,`19-20`,`20-21`,`21-22`,`22-23`],o=[`Lunes`,`Martes`,`Miércoles`,`Jueves`,`Viernes`,`Sábado`,`Domingo`];function s(e=0){let t=new Date,n=t.getDay()===0?7:t.getDay(),r=new Date(t);r.setDate(t.getDate()-n+1+e*7),r.setHours(0,0,0,0);let i=Array.from({length:7},(e,t)=>{let n=new Date(r);return n.setDate(r.getDate()+t),n}),a=new Date(i[6]);return a.setHours(23,59,59,999),{weekOffset:e,startDate:r,endDate:a,days:i,isCurrentWeek:e===0}}function c(e){if(!e||!e.trim())return null;let t=e.match(/^(\w+)-([\w/]+)\s\/\s(\w+)\((\w)\)$/);if(!t)return null;let[,n,r,a,o]=t,s=i.find(e=>e.code===n);return{code:n,name:s?.name||n,modality:a,type:o,section:r,professor:s?.professor,room:s?.room,color:s?.color||`#86868b`}}function l(e){return`${e.code}-${e.section} / ${e.modality}(${e.type})`}function u(){return{semana:0,slots:[[`07-08`,``,``,``,``,``,``,``],[`08-09`,``,`MC510-C/D / VIRTUAL(T)`,`MC520-C/D / VIRTUAL(T)`,``,`MC500-C/D / VIRTUAL(T)`,``,``],[`09-10`,``,``,`MC510-C/D / VIRTUAL(T)`,``,``,``,``],[`10-11`,``,`MC510-C/D / VIRTUAL(T)`,``,``,``,``,``],[`11-12`,``,``,``,``,``,``,``],[`12-13`,``,``,``,``,``,``,``],[`13-14`,``,``,``,``,``,``,``],[`14-15`,``,``,``,``,`MC520-C/D / VIRTUAL(T)`,``,``],[`15-16`,``,``,``,``,``,``,``],[`16-17`,``,``,``,``,``,``,``],[`17-18`,``,``,`MC520-C/D / VIRTUAL(T)`,``,``,``,``],[`18-19`,``,``,``,``,``,``,``],[`19-20`,``,``,``,``,``,``,``],[`20-21`,``,``,``,``,``,``,``],[`21-22`,``,``,``,``,``,``,``],[`22-23`,``,``,``,``,``,``,``]].flatMap((e,t)=>{let[n]=e[0].split(`-`),r=String(parseInt(n)+1).padStart(2,`0`);return e.slice(1).map((e,t)=>({day:t+1,startTime:`${n}:00`,endTime:`${r}:00`,course:e?c(e):null}))}),updatedAt:new Date().toISOString()}}var d=`uni_horario_data`,f=`uni_horario_week_offset`,p=`uni_horario_filter`,m=`uni_meeting_links`;function h(){if(typeof window<`u`){let e=localStorage.getItem(m);if(e)try{return JSON.parse(e)}catch{}}return{}}function g(e){try{let t=new URL(e.trim());return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}function _(){if(typeof window<`u`){let e=localStorage.getItem(d);if(e)try{return JSON.parse(e)}catch{}}return u()}function v(e){return e.toISOString().replace(/[-:]/g,``).split(`.`)[0]+`Z`}function y(e,t=0){let n=s(t),r=[];return e.slots.forEach(e=>{if(!e.course)return;let t=n.days[e.day-1],[i]=e.startTime.split(`:`).map(Number),[a]=e.endTime.split(`:`).map(Number),o=new Date(t);o.setHours(i,0,0,0);let s=new Date(t);s.setHours(a,0,0,0);let c=e.course,l=`${c.code} - ${c.name}`,u=[`Curso: ${c.name} (${c.code})`,`Sección: ${c.section}`,`Modalidad: ${c.modality}`,`Tipo: ${c.type===`T`?`Teórico`:c.type===`P`?`Práctico`:`Laboratorio`}`,c.professor?`Docente: ${c.professor}`:``,c.room?`Sala: ${c.room}`:``,`Facultad de Ingeniería Mecánica - UNI`].filter(Boolean).join(`\\n`),d=c.modality===`VIRTUAL`?`Virtual - UNI FIM`:c.room||`FIM UNI`,f=`${c.code}-${c.section}-${v(o)}@uni.edu.pe`;r.push([`BEGIN:VEVENT`,`UID:${f}`,`DTSTAMP:${v(new Date)}`,`DTSTART:${v(o)}`,`DTEND:${v(s)}`,`SUMMARY:${l}`,`DESCRIPTION:${u}`,`LOCATION:${d}`,`STATUS:CONFIRMED`,`SEQUENCE:0`,`TRANSP:OPAQUE`,`END:VEVENT`].join(`\r
`))}),[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//UNI FIM//Horario Academico//ES`,`CALSCALE:GREGORIAN`,`METHOD:PUBLISH`,`X-WR-CALNAME:Horario UNI FIM`,`X-WR-TIMEZONE:America/Lima`,...r,`END:VCALENDAR`].join(`\r
`)}function b(e,t=0,n){let r=y(e,t),i=new Blob([r],{type:`text/calendar;charset=utf-8`}),a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=n||`horario-uni-fim-semana-${t>=0?`+`+t:t}.ics`,document.body.appendChild(o),o.click(),document.body.removeChild(o),URL.revokeObjectURL(a)}function x(e,t=0,n,r){let i=n?e.slots.find(e=>e.course?.code===n):e.slots.find(e=>e.course!==null);if(!i?.course)return`https://calendar.google.com/calendar/render`;let a=s(t).days[i.day-1],[o]=i.startTime.split(`:`).map(Number),[c]=i.endTime.split(`:`).map(Number),l=new Date(a);l.setHours(o,0,0,0);let u=new Date(a);u.setHours(c,0,0,0);let d=i.course,f=[`Curso: ${d.name} (${d.code})`,`Sección: ${d.section}`,`Modalidad: ${d.modality}`,`Tipo: ${d.type===`T`?`Teórico`:d.type===`P`?`Práctico`:`Laboratorio`}`,d.professor?`Docente: ${d.professor}`:``,r?`Enlace de reunión: ${r}`:``,`Facultad de Ingeniería Mecánica - UNI`].filter(Boolean).join(`
`);return`https://calendar.google.com/calendar/render?${new URLSearchParams({action:`TEMPLATE`,text:`${d.code} - ${d.name}`,dates:`${v(l)}/${v(u)}`,details:f,location:r||(d.modality===`VIRTUAL`?`Virtual - UNI FIM`:d.room||`FIM UNI`)}).toString()}`}var S=n();function C({role:e=`usuario`}){let[t,n]=(0,r.useState)(()=>_()),[c,u]=(0,r.useState)(()=>{if(typeof window<`u`){let e=localStorage.getItem(f);if(e)return parseInt(e,10)}return 0}),[v,y]=(0,r.useState)(`week`),[C,w]=(0,r.useState)(()=>typeof window<`u`&&localStorage.getItem(`uni_horario_filter`)||`Todos`),[T,E]=(0,r.useState)(null),[D,O]=(0,r.useState)(-1),[k,A]=(0,r.useState)(``),[j,M]=(0,r.useState)(null),[N,P]=(0,r.useState)(!1),[F,I]=(0,r.useState)(()=>h()),[L,R]=(0,r.useState)(``),[z,B]=(0,r.useState)(``),V=(0,r.useRef)(null),ee=e===`usuario`||e===`administrador`,H=(0,r.useMemo)(()=>s(c),[c]);(0,r.useEffect)(()=>{localStorage.setItem(d,JSON.stringify(t))},[t]),(0,r.useEffect)(()=>{localStorage.setItem(f,String(c))},[c]),(0,r.useEffect)(()=>{localStorage.setItem(p,C)},[C]),(0,r.useEffect)(()=>{localStorage.setItem(m,JSON.stringify(F))},[F]),(0,r.useEffect)(()=>{if(!T){R(``),B(``);return}let e=T.split(` `)[0];R(F[e]||``),B(``)},[T,F]),(0,r.useEffect)(()=>{let e=()=>{let e=new Date,n=e.getDay(),r=n===0?7:n;O(r);let i=e.getHours(),a=e=>e.toString().padStart(2,`0`),o=`${a(i)}-${a(i+1)}`;if(A(o),c===0){let e=t.slots.find(e=>e.startTime===`${a(i)}:00`&&e.day===r&&e.course);M(e?.course?l(e.course):null)}else M(null)};e();let n=setInterval(e,6e4);return()=>clearInterval(n)},[c,t.slots]),(0,r.useEffect)(()=>{if(!N)return;let e=e=>{V.current&&!V.current.contains(e.target)&&P(!1)},t=e=>{e.key===`Escape`&&P(!1)};return document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t)}},[N]);let U=(0,r.useCallback)(e=>{u(e)},[]),te=(0,r.useCallback)(()=>{u(0)},[]),W=(0,r.useCallback)(e=>e.includes(`MC510`)?{bg:`rgba(0, 113, 227, 0.15)`,border:`rgba(0, 113, 227, 0.35)`,text:`#2997ff`,dot:`#2997ff`}:e.includes(`MC520`)?{bg:`rgba(175, 82, 222, 0.15)`,border:`rgba(175, 82, 222, 0.35)`,text:`#bf5af2`,dot:`#bf5af2`}:e.includes(`MC500`)?{bg:`rgba(48, 209, 88, 0.15)`,border:`rgba(48, 209, 88, 0.35)`,text:`#30d158`,dot:`#30d158`}:{bg:`rgba(255, 255, 255, 0.08)`,border:`rgba(255, 255, 255, 0.12)`,text:`#f5f5f7`,dot:`#86868b`},[]),ne=(0,r.useCallback)(e=>({bg:`${e.color}22`,border:`${e.color}59`,text:e.color,dot:e.color}),[]),re=(0,r.useMemo)(()=>{let e=new Set;return t.slots.forEach(t=>{t.course&&e.add(t.course.code)}),[`Todos`,...Array.from(e).sort()]},[t.slots]),G=(0,r.useMemo)(()=>t.slots.filter(e=>e.course).length,[t.slots]),K=e=>{let t=L.trim();t?g(t)?(I(n=>({...n,[e]:t})),B(``)):B(`Ingresa una URL válida que empiece con https:// o http://`):(I(t=>{let n={...t};return delete n[e],n}),B(``))},q=(0,r.useMemo)(()=>a.map(e=>{let[n]=e.split(`-`),r=t.slots.filter(e=>e.startTime===`${n}:00`),i=[e];return o.forEach((e,t)=>{let n=r.find(e=>e.day===t+1);i.push(n?.course?l(n.course):null)}),i}),[t.slots]),J=(0,r.useMemo)(()=>t.slots.filter(e=>e.course&&(C===`Todos`||e.course.code===C)).sort((e,t)=>e.day-t.day||e.startTime.localeCompare(t.startTime)).map(e=>({day:o[e.day-1],time:`${e.startTime.slice(0,5)} - ${e.endTime.slice(0,5)}`,course:e.course,isToday:c===0&&e.day===D,isCurrent:c===0&&e.startTime===`${k.split(`-`)[0]}:00`&&e.day===D})),[t.slots,c,D,k]),Y=()=>{b(t,c),P(!1)},ie=()=>{window.open(x(t,c),`_blank`),P(!1)};return v===`agenda`?(0,S.jsxs)(`div`,{className:`apple-schedule-container`,children:[X(),Z(),T&&Q(),(0,S.jsx)(`div`,{className:`agenda-view`,children:ae()}),$()]}):(0,S.jsxs)(`div`,{className:`apple-schedule-container`,children:[X(),Z(),T&&Q(),(0,S.jsx)(`div`,{className:`table-wrapper-apple`,children:(0,S.jsxs)(`table`,{className:`apple-schedule-table`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{className:`th-hour`,children:`Hora`}),o.map((e,t)=>(0,S.jsxs)(`th`,{className:t+1===D&&c===0?`th-today`:``,children:[e,t+1===D&&c===0&&(0,S.jsx)(`span`,{className:`today-badge`,children:`Hoy`})]},t))]})}),(0,S.jsx)(`tbody`,{children:q.map((e,t)=>{let n=e[0],r=n===k&&c===0,i=e.slice(1),a=i.some(Boolean);return(0,S.jsxs)(`tr`,{className:`${r?`tr-current-hour`:``} ${a?``:`tr-empty-row`}`,children:[(0,S.jsx)(`td`,{className:`td-hour ${r?`td-hour-current`:``}`,children:n}),i.map((e,t)=>{let n=t+1===D&&c===0;if(!e)return(0,S.jsx)(`td`,{className:`td-empty ${n?`td-today-col`:``}`},t);let r=C!==`Todos`&&!e.includes(C),i=W(e);return(0,S.jsx)(`td`,{"data-day":o[t],className:`td-cell ${n?`td-today-col`:``}`,children:(0,S.jsxs)(`div`,{className:`apple-course-chip ${r?`dimmed`:``}`,style:{backgroundColor:i.bg,borderColor:i.border,color:i.text},onClick:()=>E(e),children:[(0,S.jsx)(`span`,{className:`chip-dot`,style:{backgroundColor:i.dot}}),(0,S.jsx)(`span`,{className:`chip-text`,children:e})]})},t)})]},t)})})]})}),$()]});function X(){let e=H.isCurrentWeek?`Esta semana`:`${H.startDate.toLocaleDateString(`es-PE`,{day:`numeric`,month:`short`})} - ${H.endDate.toLocaleDateString(`es-PE`,{day:`numeric`,month:`short`,year:`numeric`})}`;return(0,S.jsxs)(`div`,{className:`schedule-headline-block`,children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`span`,{className:`apple-category`,children:`Planificación Académica 2026`}),(0,S.jsx)(`h1`,{className:`schedule-main-title`,children:`Horario Oficial de Asignaturas`}),(0,S.jsx)(`p`,{className:`schedule-desc`,children:`Facultad de Ingeniería Mecánica · Ciclo 2024-II / Definitivo`})]}),(0,S.jsxs)(`div`,{className:`apple-header-actions`,children:[(0,S.jsxs)(`div`,{className:`week-navigator`,children:[(0,S.jsx)(`button`,{className:`nav-btn`,onClick:()=>U(c-1),"aria-label":`Semana anterior`,children:(0,S.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,S.jsx)(`polyline`,{points:`15 18 9 12 15 6`})})}),(0,S.jsx)(`span`,{className:`week-label`,children:e}),(0,S.jsx)(`button`,{className:`nav-btn`,onClick:()=>U(c+1),"aria-label":`Semana siguiente`,children:(0,S.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,S.jsx)(`polyline`,{points:`9 18 15 12 9 6`})})})]}),!H.isCurrentWeek&&(0,S.jsxs)(`button`,{className:`today-btn`,onClick:te,children:[(0,S.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`18`,rx:`2`,ry:`2`}),(0,S.jsx)(`line`,{x1:`16`,y1:`2`,x2:`16`,y2:`6`}),(0,S.jsx)(`line`,{x1:`8`,y1:`2`,x2:`8`,y2:`6`}),(0,S.jsx)(`line`,{x1:`3`,y1:`10`,x2:`21`,y2:`10`})]}),`Hoy`]}),(0,S.jsxs)(`div`,{className:`view-selector`,children:[(0,S.jsx)(`button`,{className:`view-btn ${v===`week`?`active`:``}`,onClick:()=>y(`week`),"aria-label":`Vista semana`,children:(0,S.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`18`,rx:`2`,ry:`2`}),(0,S.jsx)(`line`,{x1:`16`,y1:`2`,x2:`16`,y2:`6`}),(0,S.jsx)(`line`,{x1:`8`,y1:`2`,x2:`8`,y2:`6`}),(0,S.jsx)(`line`,{x1:`3`,y1:`10`,x2:`21`,y2:`10`})]})}),(0,S.jsx)(`button`,{className:`view-btn ${v===`agenda`?`active`:``}`,onClick:()=>y(`agenda`),"aria-label":`Vista agenda`,children:(0,S.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`line`,{x1:`9`,y1:`18`,x2:`9`,y2:`6`}),(0,S.jsx)(`line`,{x1:`15`,y1:`18`,x2:`15`,y2:`6`}),(0,S.jsx)(`line`,{x1:`21`,y1:`18`,x2:`21`,y2:`6`}),(0,S.jsx)(`line`,{x1:`3`,y1:`18`,x2:`3`,y2:`6`})]})})]}),(0,S.jsxs)(`div`,{className:`export-menu`,ref:V,children:[(0,S.jsx)(`button`,{className:`export-btn`,onClick:()=>P(!N),"aria-label":`Exportar horario`,children:(0,S.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}),(0,S.jsx)(`polyline`,{points:`17 8 12 3 7 8`}),(0,S.jsx)(`line`,{x1:`12`,y1:`3`,x2:`12`,y2:`15`})]})}),N&&(0,S.jsxs)(`div`,{className:`export-dropdown`,children:[(0,S.jsxs)(`button`,{className:`export-item`,onClick:Y,children:[(0,S.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z`}),(0,S.jsx)(`polyline`,{points:`14 2 14 8 20 8`}),(0,S.jsx)(`line`,{x1:`16`,y1:`13`,x2:`8`,y2:`13`}),(0,S.jsx)(`line`,{x1:`16`,y1:`17`,x2:`8`,y2:`17`}),(0,S.jsx)(`polyline`,{points:`10 9 9 9 8 9`})]}),`Descargar .ics (Apple Calendar, Outlook)`]}),(0,S.jsxs)(`button`,{className:`export-item`,onClick:ie,children:[(0,S.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`18`,rx:`2`,ry:`2`}),(0,S.jsx)(`line`,{x1:`16`,y1:`2`,x2:`16`,y2:`6`}),(0,S.jsx)(`line`,{x1:`8`,y1:`2`,x2:`8`,y2:`6`}),(0,S.jsx)(`line`,{x1:`3`,y1:`10`,x2:`21`,y2:`10`})]}),`Abrir en Google Calendar`]})]})]}),(0,S.jsxs)(`div`,{className:`apple-badges-row`,children:[j?(0,S.jsxs)(`span`,{className:`apple-status-pill live-pill`,children:[(0,S.jsx)(`span`,{className:`live-dot`}),` EN CURSO AHORA: `,j.split(` `)[0]]}):(0,S.jsx)(`span`,{className:`apple-status-pill neutral`,children:`Sin clase en este momento`}),(0,S.jsx)(`span`,{className:`apple-status-pill green`,children:`● Definitivo`}),(0,S.jsxs)(`span`,{className:`apple-status-pill neutral`,children:[G,` hrs / sem`]})]})]})]})}function Z(){return(0,S.jsxs)(`div`,{className:`filter-bar`,children:[(0,S.jsx)(`span`,{className:`filter-label`,children:`Filtrar asignatura:`}),(0,S.jsx)(`div`,{className:`filter-pills`,children:re.map(e=>(0,S.jsx)(`button`,{className:`filter-btn ${C===e?`active`:``}`,onClick:()=>w(e),children:e},e))})]})}function Q(){if(!T)return null;let e=T.split(` `)[0],n=i.find(t=>t.code===e),r=n?ne(n):W(T),a=F[e]||n?.meetingUrl;return(0,S.jsxs)(`div`,{className:`course-detail-callout`,children:[(0,S.jsxs)(`div`,{className:`detail-main-row`,children:[(0,S.jsxs)(`div`,{className:`detail-left`,children:[(0,S.jsx)(`span`,{className:`detail-pill`,style:{color:r.text,borderColor:r.border,background:r.bg},children:e}),(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`h4`,{className:`detail-title`,children:T}),(0,S.jsxs)(`p`,{className:`detail-meta`,children:[n?`${n.modality} ${n.type===`T`?`Teórico`:n.type===`P`?`Práctico`:`Laboratorio`}`:`Modalidad Virtual Teórico`,` · FIM UNI`,n?.professor&&` · ${n.professor}`]})]})]}),(0,S.jsxs)(`div`,{className:`detail-actions`,children:[a&&g(a)?(0,S.jsx)(`a`,{href:a,target:`_blank`,rel:`noopener noreferrer`,className:`apple-primary-mini-btn`,children:`Ir a la reunión`}):(0,S.jsx)(`span`,{className:`no-link-hint`,children:`Sin enlace de reunión`}),(0,S.jsx)(`a`,{href:x(t,c,e,a),target:`_blank`,rel:`noopener noreferrer`,className:`apple-secondary-mini-btn`,children:`Agregar a Google Calendar`}),(0,S.jsx)(`button`,{className:`apple-close-btn`,onClick:()=>E(null),"aria-label":`Cerrar`,children:`Cerrar`})]})]}),ee&&(0,S.jsxs)(`div`,{className:`meeting-link-editor`,children:[(0,S.jsx)(`input`,{type:`url`,className:`meeting-link-input`,value:L,onChange:e=>{R(e.target.value),z&&B(``)},placeholder:`Pegar enlace de reunión (Zoom, Meet, Teams)...`,"aria-label":`Enlace de reunión`}),(0,S.jsx)(`button`,{type:`button`,className:`apple-secondary-mini-btn`,onClick:()=>K(e),children:L.trim()?`Guardar enlace`:`Quitar enlace`}),z&&(0,S.jsx)(`span`,{className:`link-error-text`,children:z})]})]})}function ae(){if(J.length===0)return(0,S.jsxs)(`div`,{className:`agenda-empty`,children:[(0,S.jsxs)(`svg`,{width:`48`,height:`48`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`18`,rx:`2`,ry:`2`}),(0,S.jsx)(`line`,{x1:`16`,y1:`2`,x2:`16`,y2:`6`}),(0,S.jsx)(`line`,{x1:`8`,y1:`2`,x2:`8`,y2:`6`}),(0,S.jsx)(`line`,{x1:`3`,y1:`10`,x2:`21`,y2:`10`})]}),(0,S.jsx)(`p`,{children:`No hay clases programadas para esta semana`})]});let e=J.reduce((e,t)=>(e[t.day]||(e[t.day]=[]),e[t.day].push(t),e),{});return(0,S.jsx)(`div`,{className:`agenda-list`,children:o.map(t=>{let n=e[t];return!n||n.length===0?null:(0,S.jsxs)(`div`,{className:`agenda-day-group`,children:[(0,S.jsxs)(`div`,{className:`agenda-day-header`,children:[(0,S.jsx)(`span`,{className:`agenda-day-name`,children:t}),(0,S.jsxs)(`span`,{className:`agenda-day-count`,children:[n.length,` clase`,n.length>1?`s`:``]})]}),(0,S.jsx)(`div`,{className:`agenda-items`,children:n.map((e,n)=>(0,S.jsxs)(`div`,{className:`agenda-item ${e.isCurrent?`current`:``} ${e.isToday?`today`:``}`,style:{cursor:`pointer`},onClick:()=>E(l(e.course)),children:[(0,S.jsxs)(`div`,{className:`agenda-time`,children:[(0,S.jsx)(`time`,{children:e.time}),e.isCurrent&&(0,S.jsx)(`span`,{className:`live-indicator`,"aria-label":`En curso ahora`,children:`EN VIVO`})]}),(0,S.jsxs)(`div`,{className:`agenda-course`,style:{borderColor:e.course.color},children:[(0,S.jsx)(`span`,{className:`course-code`,children:e.course.code}),(0,S.jsx)(`span`,{className:`course-name`,children:e.course.name}),(0,S.jsxs)(`span`,{className:`course-meta`,children:[e.course.modality,` · `,e.course.type===`T`?`Teórico`:e.course.type===`P`?`Práctico`:`Lab`,e.course.professor&&` · ${e.course.professor}`]})]})]},`${t}-${n}`))})]},t)})})}function $(){return(0,S.jsx)(`style`,{children:`
        .apple-schedule-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          animation: appleFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes appleFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Header Actions */
        .schedule-headline-block {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          flex-wrap: wrap;
          gap: 16px;
        }

        .apple-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .apple-category {
          font-size: 12px;
          font-weight: 600;
          color: #2997ff;
          letter-spacing: -0.01em;
          text-transform: uppercase;
        }

        .schedule-main-title {
          font-size: 32px;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: #f5f5f7;
          margin: 6px 0 4px;
        }

        .schedule-desc {
          font-size: 13.5px;
          color: #86868b;
        }

        /* Week Navigator */
        .week-navigator {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(22, 22, 23, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 980px;
          padding: 6px 10px;
        }

        .nav-btn {
          background: none;
          border: none;
          color: #86868b;
          cursor: pointer;
          padding: 6px 8px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .nav-btn:hover {
          color: #f5f5f7;
          background: rgba(255, 255, 255, 0.1);
        }

        .nav-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .week-label {
          font-size: 13px;
          font-weight: 500;
          color: #f5f5f7;
          white-space: nowrap;
          min-width: 180px;
          text-align: center;
        }

        .today-btn {
          background: rgba(0, 113, 227, 0.15);
          border: 1px solid rgba(0, 113, 227, 0.3);
          color: #2997ff;
          font-size: 12px;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 980px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .today-btn:hover {
          background: rgba(0, 113, 227, 0.25);
        }

        /* View Selector */
        .view-selector {
          display: flex;
          background: rgba(22, 22, 23, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 980px;
          padding: 4px;
        }

        .view-btn {
          background: none;
          border: none;
          color: #86868b;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: 980px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .view-btn:hover {
          color: #f5f5f7;
        }

        .view-btn.active {
          background: #0071e3;
          color: #fff;
        }

        /* Export Menu */
        .export-menu {
          position: relative;
        }

        .export-btn {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #86868b;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: 980px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .export-btn:hover {
          color: #f5f5f7;
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .export-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: rgba(22, 22, 23, 0.95);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
          padding: 6px;
          min-width: 260px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
          z-index: 100;
          animation: dropdownIn 0.15s ease;
        }

        @keyframes dropdownIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .export-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: none;
          border: none;
          color: #f5f5f7;
          font-size: 13px;
          text-align: left;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.15s;
        }

        .export-item:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        /* Badges Row */
        .apple-badges-row {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        }

        .apple-status-pill {
          font-size: 12px;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 980px;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .apple-status-pill.green {
          background: rgba(48, 209, 88, 0.14);
          color: #30d158;
          border: 1px solid rgba(48, 209, 88, 0.3);
        }

        .apple-status-pill.neutral {
          background: rgba(255, 255, 255, 0.08);
          color: #d1d1d6;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .live-pill {
          background: rgba(0, 113, 227, 0.2);
          border: 1px solid #0071e3;
          color: #2997ff;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .live-dot {
          width: 7px;
          height: 7px;
          background: #30d158;
          border-radius: 50%;
          box-shadow: 0 0 10px #30d158;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }

        /* Filter Pills */
        .filter-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .filter-label {
          font-size: 12px;
          color: #86868b;
          font-weight: 500;
        }

        .filter-pills {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .filter-btn {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #86868b;
          font-size: 12px;
          padding: 5px 14px;
          border-radius: 980px;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .filter-btn:hover {
          color: #f5f5f7;
          background: rgba(255, 255, 255, 0.12);
        }

        .filter-btn.active {
          background: #0071e3;
          color: #ffffff;
          border-color: #0071e3;
          font-weight: 500;
        }

        /* Detail Callout */
        .course-detail-callout {
          background: rgba(22, 22, 23, 0.85);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 18px;
          padding: 16px 22px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5);
          animation: slideDown 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .detail-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .apple-primary-mini-btn,
        .apple-secondary-mini-btn {
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 980px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-secondary-mini-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #f5f5f7;
          padding: 7px 14px;
        }

        .apple-secondary-mini-btn:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .no-link-hint {
          font-size: 12px;
          color: #86868b;
          padding: 0 4px;
        }

        .meeting-link-editor {
          display: flex;
          align-items: center;
          gap: 10px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          flex-wrap: wrap;
        }

        .meeting-link-input {
          flex: 1;
          min-width: 220px;
          height: 36px;
          background: rgba(0, 0, 0, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 980px;
          padding: 0 14px;
          color: #f5f5f7;
          font-size: 12.5px;
          font-family: inherit;
        }

        .meeting-link-input:focus {
          border-color: #0071e3;
          outline: none;
          box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.25);
        }

        .link-error-text {
          width: 100%;
          font-size: 11.5px;
          color: #ff453a;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .detail-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .detail-pill {
          padding: 6px 12px;
          border-radius: 980px;
          font-size: 13px;
          font-weight: 600;
        }

        .detail-title {
          font-size: 15px;
          font-weight: 600;
          color: #f5f5f7;
        }

        .detail-meta {
          font-size: 12px;
          color: #86868b;
          margin-top: 2px;
        }

        .detail-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .apple-primary-mini-btn {
          background: #0071e3;
          color: #fff;
          border: none;
          padding: 7px 16px;
          border-radius: 980px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-primary-mini-btn:hover {
          background: #0077ed;
          box-shadow: 0 4px 14px rgba(0, 113, 227, 0.35);
        }

        .apple-close-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #d1d1d6;
          border-radius: 980px;
          padding: 6px 14px;
          font-size: 12px;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-close-btn:hover {
          background: rgba(255, 255, 255, 0.18);
          color: #fff;
        }

        /* Table - Vista Semana */
        .table-wrapper-apple {
          background: rgba(22, 22, 23, 0.65);
          backdrop-filter: blur(30px) saturate(180%);
          -webkit-backdrop-filter: blur(30px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          overflow-x: auto;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        .apple-schedule-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12.5px;
        }

        .apple-schedule-table th {
          background: rgba(30, 30, 32, 0.7);
          padding: 14px 12px;
          font-weight: 600;
          color: #a1a1a6;
          text-align: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          border-right: 1px solid rgba(255, 255, 255, 0.04);
        }

        .th-today {
          background: rgba(0, 113, 227, 0.14) !important;
          color: #2997ff !important;
        }

        .today-badge {
          display: block;
          font-size: 10px;
          font-weight: 500;
          color: #2997ff;
          margin-top: 2px;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .th-hour {
          width: 90px;
        }

        .apple-schedule-table td {
          padding: 8px 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          border-right: 1px solid rgba(255, 255, 255, 0.04);
          height: 48px;
        }

        .td-today-col {
          background: rgba(0, 113, 227, 0.03);
        }

        .tr-current-hour {
          background: rgba(255, 255, 255, 0.02);
        }

        .td-hour {
          font-weight: 500;
          color: #86868b;
          text-align: center;
          background: rgba(0, 0, 0, 0.2);
          font-variant-numeric: tabular-nums;
        }

        .td-hour-current {
          color: #2997ff;
          font-weight: 600;
          background: rgba(0, 113, 227, 0.12);
        }

        .td-empty {
          background: transparent;
        }

        .apple-course-chip {
          border: 1px solid transparent;
          border-radius: 10px;
          padding: 8px 10px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: filter 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-course-chip:hover {
          filter: brightness(1.16);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
        }

        .apple-course-chip:active {
          transform: scale(0.98);
        }

        .apple-course-chip.dimmed {
          opacity: 0.15;
          filter: grayscale(80%);
        }

        .chip-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .chip-text {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* ===== VISTA AGENDA ===== */
        .agenda-view {
          background: rgba(22, 22, 23, 0.65);
          backdrop-filter: blur(30px) saturate(180%);
          -webkit-backdrop-filter: blur(30px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        .agenda-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          text-align: center;
          color: #86868b;
        }

        .agenda-empty svg {
          margin-bottom: 16px;
          opacity: 0.5;
        }

        .agenda-empty p {
          font-size: 15px;
        }

        .agenda-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .agenda-day-group {
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          padding-bottom: 20px;
        }

        .agenda-day-group:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .agenda-day-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }

        .agenda-day-name {
          font-size: 14px;
          font-weight: 600;
          color: #f5f5f7;
          text-transform: capitalize;
        }

        .agenda-day-count {
          font-size: 12px;
          color: #86868b;
          background: rgba(255, 255, 255, 0.06);
          padding: 2px 8px;
          border-radius: 980px;
        }

        .agenda-items {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .agenda-item {
          display: flex;
          gap: 16px;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 14px;
          transition: all 0.2s;
        }

        .agenda-item:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.12);
        }

        .agenda-item.today {
          border-color: rgba(0, 113, 227, 0.3);
          background: rgba(0, 113, 227, 0.04);
        }

        .agenda-item.current {
          border-color: #30d158;
          background: rgba(48, 209, 88, 0.06);
          box-shadow: 0 0 20px rgba(48, 209, 88, 0.15);
        }

        .agenda-time {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
          min-width: 100px;
        }

        .agenda-time time {
          font-size: 13px;
          font-weight: 500;
          color: #f5f5f7;
          font-variant-numeric: tabular-nums;
        }

        .live-indicator {
          font-size: 9px;
          font-weight: 600;
          color: #30d158;
          background: rgba(48, 209, 88, 0.15);
          padding: 1px 6px;
          border-radius: 980px;
          animation: pulse 1.5s infinite;
        }

        .agenda-course {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding-left: 12px;
          border-left: 3px solid transparent;
        }

        .course-code {
          font-size: 12px;
          font-weight: 600;
          color: #2997ff;
        }

        .course-name {
          font-size: 14px;
          font-weight: 500;
          color: #f5f5f7;
        }

        .course-meta {
          font-size: 11px;
          color: #86868b;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .schedule-main-title { font-size: 28px; }
          .week-label { min-width: 140px; font-size: 12px; }
        }

        @media (max-width: 768px) {
          .apple-schedule-container { gap: 16px; }

          .schedule-headline-block {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
            padding-bottom: 16px;
          }

          .apple-header-actions {
            width: 100%;
            justify-content: space-between;
          }

          .week-navigator {
            order: -1;
            width: 100%;
            justify-content: space-between;
          }

          .week-label { min-width: auto; flex: 1; }

          .view-selector, .export-menu { flex-shrink: 0; }

          .apple-badges-row {
            width: 100%;
            justify-content: flex-start;
          }

          /* Tabla responsive - convertir a cards */
          .table-wrapper-apple {
            border-radius: 16px;
          }

          .apple-schedule-table thead {
            display: none;
          }

          .apple-schedule-table tbody {
            display: block;
          }

          .apple-schedule-table tr {
            display: block;
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 12px;
            margin-bottom: 12px;
            padding: 12px 16px;
          }

          .tr-current-hour {
            border-color: rgba(0, 113, 227, 0.3);
            background: rgba(0, 113, 227, 0.04);
          }

          .apple-schedule-table td {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 0;
            border: none;
            border-bottom: 1px solid rgba(255, 255, 255, 0.04);
            height: auto;
          }

          .apple-schedule-table td:last-child {
            border-bottom: none;
          }

          .td-hour {
            background: none;
            font-size: 13px;
            font-weight: 600;
            color: #a1a1a6;
            padding-right: 12px;
          }

          .td-hour-current {
            color: #2997ff;
            background: none;
          }

          .tr-empty-row {
            display: none !important;
          }

          .td-cell {
            flex: 1;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
          }

          .td-cell::before {
            content: attr(data-day);
            font-size: 11.5px;
            font-weight: 600;
            color: #86868b;
            min-width: 74px;
            flex-shrink: 0;
          }

          .course-detail-callout {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
            padding: 14px 16px;
          }

          .td-empty {
            display: none;
          }

          .td-today-col {
            background: none;
          }

          .apple-course-chip {
            width: 100%;
            justify-content: flex-start;
            padding: 10px 12px;
          }

          .chip-text {
            font-size: 12px;
          }

          /* Filtro pills scroll horizontal */
          .filter-pills {
            overflow-x: auto;
            padding-bottom: 4px;
            -webkit-overflow-scrolling: touch;
          }

          .filter-pills::-webkit-scrollbar {
            height: 4px;
          }

          /* Agenda mobile */
          .agenda-view {
            padding: 16px;
            border-radius: 16px;
          }

          .agenda-item {
            flex-direction: column;
            gap: 8px;
            padding: 12px;
          }

          .agenda-time {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            min-width: auto;
          }

          .agenda-course {
            padding-left: 0;
            border-left: none;
            border-top: 2px solid;
            padding-top: 8px;
          }

          .course-meta { display: none; }

          .export-dropdown {
            left: 0;
            right: auto;
            min-width: 220px;
            max-width: calc(100vw - 48px);
          }
        }

        @media (max-width: 480px) {
          .schedule-main-title { font-size: 24px; }
          .filter-btn { padding: 4px 10px; font-size: 11px; }
          .apple-status-pill { padding: 4px 10px; font-size: 11px; }
          .detail-actions { flex-direction: column; width: 100%; }
          .apple-primary-mini-btn, .apple-close-btn { width: 100%; }
          .week-navigator { padding: 4px 8px; }
          .nav-btn { padding: 4px 6px; }
        }
      `})}}function w({initialRole:e=`usuario`,initialSection:t=`home`}){let[n,i]=(0,r.useState)(e),[a,o]=(0,r.useState)(`Obregón Ramos, Máximo`),[s,c]=(0,r.useState)(!0),[l,u]=(0,r.useState)(!1),[d,f]=(0,r.useState)(t),[p,m]=(0,r.useState)(7),h=`/`.endsWith(`/`)?`/`:`//`;(0,r.useEffect)(()=>{if(typeof window<`u`){m(_().slots.filter(e=>e.course).length);let t=localStorage.getItem(`uni_session`);if(t)try{let e=JSON.parse(t);e.nombre&&o(e.nombre),e.rol&&i(e.rol)}catch(e){console.error(e)}else e===`administrador`&&o(`Administrador FIM`)}},[e]);let g=()=>{typeof window<`u`&&window.innerWidth<=768?u(e=>!e):c(e=>!e)},v=e=>{f(e),u(!1)};return(0,S.jsxs)(`div`,{className:`apple-dashboard`,children:[(0,S.jsxs)(`header`,{className:`apple-menubar`,children:[(0,S.jsxs)(`div`,{className:`menubar-left`,children:[(0,S.jsx)(`button`,{className:`sidebar-toggle`,onClick:g,title:`Alternar barra lateral`,"aria-label":`Alternar barra lateral`,children:(0,S.jsxs)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,ry:`2`}),(0,S.jsx)(`line`,{x1:`9`,y1:`3`,x2:`9`,y2:`21`})]})}),(0,S.jsx)(`img`,{src:`${h}assets/img/UNI.png`,alt:`UNI`,className:`menubar-logo`}),(0,S.jsx)(`span`,{className:`menubar-title`,children:`UNI · EARPFIM`}),(0,S.jsx)(`span`,{className:`menubar-badge`,children:n===`administrador`?`ADMIN`:`DOCENTE`})]}),(0,S.jsxs)(`div`,{className:`menubar-right`,children:[(0,S.jsxs)(`div`,{className:`user-profile-chip`,children:[(0,S.jsx)(`span`,{className:`user-avatar`,children:a.charAt(0)}),(0,S.jsx)(`span`,{className:`user-name-text`,children:a})]}),(0,S.jsx)(`button`,{onClick:()=>{typeof window<`u`&&(localStorage.removeItem(`uni_session`),window.location.href=h)},className:`apple-logout-btn`,children:`Cerrar sesión`})]})]}),(0,S.jsxs)(`div`,{className:`dashboard-body`,children:[(0,S.jsx)(`div`,{className:`sidebar-backdrop ${l?`visible`:``}`,onClick:()=>u(!1),"aria-hidden":`true`}),(0,S.jsx)(`aside`,{className:`apple-sidebar ${s?`open`:`collapsed`} ${l?`mobile-open`:``}`,children:(0,S.jsxs)(`div`,{className:`sidebar-inner`,children:[(0,S.jsx)(`div`,{className:`sidebar-section-title`,children:`PORTAL ACADÉMICO`}),(0,S.jsxs)(`nav`,{className:`sidebar-nav-list`,children:[(0,S.jsxs)(`button`,{className:`apple-nav-item ${d===`home`?`active`:``}`,onClick:()=>v(`home`),children:[(0,S.jsxs)(`svg`,{width:`17`,height:`17`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}),(0,S.jsx)(`polyline`,{points:`9 22 9 12 15 12 15 22`})]}),(0,S.jsx)(`span`,{children:`Panel Principal`})]}),(0,S.jsxs)(`button`,{className:`apple-nav-item ${d===`horario`?`active`:``}`,onClick:()=>v(`horario`),children:[(0,S.jsxs)(`svg`,{width:`17`,height:`17`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`18`,rx:`2`,ry:`2`}),(0,S.jsx)(`line`,{x1:`16`,y1:`2`,x2:`16`,y2:`6`}),(0,S.jsx)(`line`,{x1:`8`,y1:`2`,x2:`8`,y2:`6`}),(0,S.jsx)(`line`,{x1:`3`,y1:`10`,x2:`21`,y2:`10`})]}),(0,S.jsx)(`span`,{children:`Horario Académico`})]})]}),(0,S.jsx)(`div`,{className:`sidebar-footer`,children:(0,S.jsxs)(`div`,{className:`system-pill`,children:[(0,S.jsx)(`span`,{className:`pulse-dot`}),(0,S.jsx)(`span`,{children:`Sistema activo 2026-I`})]})})]})}),(0,S.jsxs)(`main`,{className:`apple-main-stage`,children:[(0,S.jsxs)(`div`,{className:`mobile-section-tabs`,children:[(0,S.jsx)(`button`,{className:`mobile-tab-btn ${d===`home`?`active`:``}`,onClick:()=>f(`home`),children:`Panel Principal`}),(0,S.jsx)(`button`,{className:`mobile-tab-btn ${d===`horario`?`active`:``}`,onClick:()=>f(`horario`),children:`Horario Académico`})]}),d===`home`?(0,S.jsxs)(`div`,{className:`apple-home-view`,children:[(0,S.jsxs)(`div`,{className:`apple-hero-card`,children:[(0,S.jsx)(`span`,{className:`hero-eyebrow`,children:`Facultad de Ingeniería Mecánica`}),(0,S.jsxs)(`h1`,{className:`hero-heading`,children:[`Bienvenido, `,a.split(`,`)[0]]}),(0,S.jsx)(`p`,{className:`hero-subheading`,children:`Sistema de Planificación y Gestión Académica de la Universidad Nacional de Ingeniería.`}),(0,S.jsx)(`div`,{className:`hero-action-row`,children:(0,S.jsx)(`button`,{className:`apple-primary-pill`,onClick:()=>f(`horario`),children:`Ver mi horario de clases →`})})]}),(0,S.jsxs)(`div`,{className:`apple-grid-cards`,children:[(0,S.jsxs)(`div`,{className:`apple-feature-card`,children:[(0,S.jsx)(`div`,{className:`feature-icon-wrapper blue`,children:(0,S.jsxs)(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,S.jsx)(`polyline`,{points:`12 6 12 12 16 14`})]})}),(0,S.jsx)(`h3`,{children:`Carga Lectiva`}),(0,S.jsxs)(`p`,{children:[p,` horas lectivas registradas y confirmadas para el ciclo actual.`]}),(0,S.jsx)(`button`,{type:`button`,className:`card-link`,onClick:()=>f(`horario`),children:`Revisar distribución ›`})]}),(0,S.jsxs)(`div`,{className:`apple-feature-card`,children:[(0,S.jsx)(`div`,{className:`feature-icon-wrapper purple`,children:(0,S.jsxs)(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M4 19.5A2.5 2.5 0 0 1 6.5 17H20`}),(0,S.jsx)(`path`,{d:`M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z`})]})}),(0,S.jsx)(`h3`,{children:`Asignaturas FIM`}),(0,S.jsx)(`p`,{children:`Acceso a cursos MC510, MC520 y MC500 con registros virtuales integrados.`}),(0,S.jsx)(`button`,{type:`button`,className:`card-link`,onClick:()=>f(`horario`),children:`Ver catálogo ›`})]}),(0,S.jsxs)(`div`,{className:`apple-feature-card`,children:[(0,S.jsx)(`div`,{className:`feature-icon-wrapper green`,children:(0,S.jsxs)(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M22 11.08V12a10 10 0 1 1-5.93-9.14`}),(0,S.jsx)(`polyline`,{points:`22 4 12 14.01 9 11.01`})]})}),(0,S.jsx)(`h3`,{children:`Estado Académico`}),(0,S.jsx)(`p`,{children:`Planificación validada por el comité de departamento de Ingeniería Mecánica.`}),(0,S.jsx)(`button`,{type:`button`,className:`card-link`,onClick:()=>b(_(),0),children:`Descargar calendario (.ics) ›`})]})]})]}):(0,S.jsx)(`div`,{className:`apple-schedule-view`,children:(0,S.jsx)(C,{role:n})})]})]}),(0,S.jsx)(`style`,{children:`
        .apple-dashboard {
          min-height: 100vh;
          background: #000000;
          color: #f5f5f7;
          display: flex;
          flex-direction: column;
        }

        /* Top Menu Bar */
        .apple-menubar {
          height: 48px;
          background: rgba(22, 22, 23, 0.85);
          backdrop-filter: blur(25px) saturate(190%);
          -webkit-backdrop-filter: blur(25px) saturate(190%);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 18px;
          position: sticky;
          top: 0;
          z-index: 200;
        }

        .menubar-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sidebar-toggle {
          background: none;
          border: none;
          color: #86868b;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 4px;
          border-radius: 6px;
          transition: color 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .sidebar-toggle:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.1);
        }

        .menubar-logo {
          width: 22px;
          height: auto;
        }

        .menubar-title {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #f5f5f7;
        }

        .menubar-badge {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 980px;
          font-size: 10px;
          font-weight: 500;
          color: #86868b;
          padding: 2px 8px;
        }

        .menubar-right {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .user-profile-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.06);
          padding: 3px 10px 3px 4px;
          border-radius: 980px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .user-avatar {
          width: 24px;
          height: 24px;
          background: #0071e3;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
          color: #fff;
        }

        .user-name-text {
          font-size: 12px;
          color: #d1d1d6;
        }

        .apple-logout-btn {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #86868b;
          font-size: 11px;
          padding: 5px 12px;
          border-radius: 980px;
          cursor: pointer;
          transition: color 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-logout-btn:hover {
          color: #ff453a;
          border-color: rgba(255, 69, 58, 0.4);
          background: rgba(255, 69, 58, 0.08);
        }

        /* Layout Body */
        .dashboard-body {
          display: flex;
          flex: 1;
        }

        /* Apple Sidebar */
        .apple-sidebar {
          width: 250px;
          flex-shrink: 0;
          overflow: hidden;
          background: rgba(18, 18, 19, 0.7);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border-right: 1px solid rgba(255, 255, 255, 0.08);
          transition: width 0.38s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.38s ease, background-color 0.38s ease;
          will-change: width;
        }

        .sidebar-inner {
          width: 250px;
          height: 100%;
          padding: 24px 14px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          opacity: 1;
          transform: translateX(0);
          transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1), transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-sidebar.collapsed {
          width: 0;
          border-right-color: transparent;
          pointer-events: none;
        }

        .apple-sidebar.collapsed .sidebar-inner {
          opacity: 0;
          transform: translateX(-18px);
        }

        .mobile-section-tabs {
          display: none;
        }

        .sidebar-section-title {
          font-size: 11px;
          font-weight: 600;
          color: #6e6e73;
          letter-spacing: 0.04em;
          padding-left: 10px;
        }

        .sidebar-nav-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .apple-nav-item {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 10px 12px;
          background: transparent;
          border: none;
          border-radius: 10px;
          color: #86868b;
          font-size: 13px;
          font-weight: 400;
          cursor: pointer;
          transition: color 0.28s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.28s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
          text-align: left;
        }

        .apple-nav-item:hover {
          color: #f5f5f7;
          background: rgba(255, 255, 255, 0.06);
        }

        .apple-nav-item.active {
          color: #ffffff;
          background: rgba(0, 113, 227, 0.18);
          font-weight: 500;
        }

        .apple-nav-item.active svg {
          stroke: #2997ff;
        }

        .sidebar-footer {
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .system-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: #86868b;
          padding: 6px 10px;
        }

        .pulse-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #30d158;
          box-shadow: 0 0 8px rgba(48, 209, 88, 0.8);
        }

        /* Stage */
        .apple-main-stage {
          flex: 1;
          padding: 36px 40px;
          max-width: 1300px;
          margin: 0 auto;
          width: 100%;
        }

        /* Hero Apple Card */
        .apple-hero-card {
          background: radial-gradient(ellipse 90% 70% at 50% 0%, rgba(0, 113, 227, 0.18), transparent 75%),
                      rgba(22, 22, 23, 0.65);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          padding: 48px 44px;
          margin-bottom: 32px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        .hero-eyebrow {
          font-size: 13px;
          font-weight: 600;
          color: #2997ff;
          letter-spacing: -0.01em;
          text-transform: uppercase;
        }

        .hero-heading {
          font-size: 38px;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: #f5f5f7;
          margin: 10px 0 12px;
        }

        .hero-subheading {
          font-size: 16px;
          color: #86868b;
          max-width: 650px;
          line-height: 1.5;
          margin-bottom: 28px;
        }

        .apple-primary-pill {
          background: #0071e3;
          color: #ffffff;
          border: none;
          border-radius: 980px;
          padding: 12px 26px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-primary-pill:hover {
          background: #0077ed;
          box-shadow: 0 6px 20px rgba(0, 113, 227, 0.38);
        }

        /* Apple Grid */
        .apple-grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .apple-feature-card {
          background: rgba(22, 22, 23, 0.65);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 30px 26px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .apple-feature-card:hover {
          background: rgba(30, 30, 32, 0.85);
          border-color: rgba(255, 255, 255, 0.18);
          transform: translateY(-2px);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
        }

        .feature-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 6px;
        }

        .feature-icon-wrapper.blue {
          background: rgba(0, 113, 227, 0.16);
          color: #2997ff;
        }

        .feature-icon-wrapper.purple {
          background: rgba(175, 82, 222, 0.16);
          color: #bf5af2;
        }

        .feature-icon-wrapper.green {
          background: rgba(48, 209, 88, 0.16);
          color: #30d158;
        }

        .apple-feature-card h3 {
          font-size: 18px;
          font-weight: 600;
          letter-spacing: -0.015em;
          color: #f5f5f7;
        }

        .apple-feature-card p {
          font-size: 13.5px;
          color: #86868b;
          line-height: 1.45;
          flex: 1;
        }

        .card-link {
          background: none;
          border: none;
          padding: 0;
          text-align: left;
          font-family: inherit;
          font-size: 13px;
          color: #2997ff;
          font-weight: 500;
          cursor: pointer;
          display: inline-block;
          margin-top: 8px;
          transition: color 0.15s;
        }

        .card-link:hover {
          text-decoration: underline;
        }

        .sidebar-backdrop {
          display: none;
        }

        @media (max-width: 768px) {
          .sidebar-backdrop {
            display: block;
            position: fixed;
            inset: 48px 0 0 0;
            background: rgba(0, 0, 0, 0.55);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1);
            z-index: 140;
          }
          .sidebar-backdrop.visible {
            opacity: 1;
            pointer-events: auto;
          }
          .apple-sidebar {
            position: fixed;
            top: 48px;
            bottom: 0;
            left: 0;
            width: 250px !important;
            background: rgba(18, 18, 19, 0.92);
            border-right: 1px solid rgba(255, 255, 255, 0.12);
            transform: translateX(-100%);
            pointer-events: none;
            transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
            will-change: transform;
            z-index: 150;
          }
          .apple-sidebar .sidebar-inner {
            opacity: 1 !important;
            transform: none !important;
          }
          .apple-sidebar.mobile-open {
            transform: translateX(0);
            pointer-events: auto;
            box-shadow: 16px 0 40px rgba(0, 0, 0, 0.6);
          }
          .mobile-section-tabs {
            display: flex;
            gap: 8px;
            margin-bottom: 16px;
            background: rgba(22, 22, 23, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 980px;
            padding: 4px;
          }
          .mobile-tab-btn {
            flex: 1;
            border: none;
            background: transparent;
            color: #86868b;
            font-size: 12.5px;
            font-weight: 500;
            padding: 8px 12px;
            border-radius: 980px;
            cursor: pointer;
            transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .mobile-tab-btn.active {
            background: #0071e3;
            color: #ffffff;
          }
          .apple-main-stage {
            padding: 18px 16px;
          }
          .apple-hero-card {
            padding: 28px 20px;
            margin-bottom: 20px;
          }
          .hero-heading {
            font-size: 26px;
          }
          .hero-subheading {
            font-size: 14px;
            margin-bottom: 20px;
          }
          .apple-grid-cards {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .apple-menubar {
            padding: 0 12px;
          }
          .menubar-badge,
          .user-name-text {
            display: none;
          }
          .user-profile-chip {
            padding: 3px;
          }
          .menubar-right {
            gap: 8px;
          }
        }
      `})]})}export{w as default};
import{n as e}from"./rolldown-runtime.WkwZ5CU-.js";import{t}from"./react.CmU_e8vp.js";import{t as n}from"./jsx-runtime.D3mHhbkX.js";var r=e(t(),1);function i(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(n=i(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function a(){for(var e,t,n=0,r=``,a=arguments.length;n<a;n++)(e=arguments[n])&&(t=i(e))&&(r&&(r+=` `),r+=t);return r}var o=n(),s=(0,r.forwardRef)(({children:e,className:t,dot:n=!1,tone:r=`neutral`,...i},s)=>(0,o.jsxs)(`span`,{ref:s,"data-tone":r,className:a(`lg-badge`,t),...i,children:[n&&(0,o.jsx)(`span`,{"aria-hidden":!0,className:`lg-badge-dot`}),e]}));s.displayName=`GlassBadge`;var c={primary:`lg-button--primary`,prominent:`lg-button--prominent`,ghost:`lg-button--ghost`,soft:`lg-button--soft`},l={sm:`lg-button--sm`,md:`lg-button--md`,lg:`lg-button--lg`},u=(0,r.forwardRef)(({className:e,variant:t=`primary`,size:n=`md`,type:r=`button`,children:i,...s},u)=>(0,o.jsxs)(`button`,{ref:u,type:r,className:a(`lg-button`,c[t],l[n],e),...s,children:[(0,o.jsxs)(`span`,{className:`lg-button__layers`,"aria-hidden":`true`,children:[(0,o.jsx)(`span`,{className:`lg-button__light`}),(0,o.jsx)(`span`,{className:`lg-button__distortion`}),(0,o.jsx)(`span`,{className:`lg-button__tint`}),(0,o.jsx)(`span`,{className:`lg-button__shine`}),(0,o.jsx)(`span`,{className:`lg-button__rim`})]}),(0,o.jsx)(`span`,{className:`lg-button__label`,children:i})]}));u.displayName=`GlassButton`;var d=(0,r.forwardRef)(({className:e,id:t,label:n,hint:i,type:s=`text`,...c},l)=>{let u=(0,r.useId)(),d=t??`lg-input-${u}`;return(0,o.jsxs)(`div`,{className:`glass-input-wrapper`,children:[n&&(0,o.jsx)(`label`,{htmlFor:d,className:`glass-input-label`,children:n}),(0,o.jsx)(`input`,{...c,id:d,ref:l,type:s,"data-lg-refraction":`none`,className:a(`lg-input`,e)}),i&&(0,o.jsx)(`span`,{className:`glass-input-hint`,children:i})]})});d.displayName=`GlassInput`;var f={panel:`lg-panel--panel`,card:`lg-panel--card`,pill:`lg-panel--pill`},p=(0,r.forwardRef)(({className:e,variant:t=`card`,interactive:n=!1,children:r,...i},s)=>(0,o.jsx)(`div`,{ref:s,"data-lg-interactive":n?`true`:void 0,className:a(`lg-glass-surface`,f[t],e),...i,children:r}));p.displayName=`GlassPanel`;function m(){let[e,t]=(0,r.useState)(``),[n,i]=(0,r.useState)(``),[a,s]=(0,r.useState)(!1),[c,l]=(0,r.useState)(``),[u,d]=(0,r.useState)(!1),f=`/`.endsWith(`/`)?`/`:`//`,p=t=>{t.preventDefault(),l(``),!e.trim()||!n.trim()?l(`Por favor complete todos los campos`):(d(!0),setTimeout(()=>{d(!1);let t=e.trim().toLowerCase(),n=`usuario`,r=e.trim();if(t.includes(`admin`)?(n=`administrador`,r=`Administrador FIM`):r=`Obregón Ramos, Máximo`,typeof window<`u`){localStorage.setItem(`uni_session`,JSON.stringify({usuario:e.trim(),nombre:r,rol:n,timestamp:Date.now()}));let t=n===`administrador`?`administrador`:`usuario`;window.location.href=`${f}${t}`}},500))},m=e=>{e===`admin`?(t(`admin.fim`),i(`admin123`)):(t(`docente.obregon`),i(`docente123`)),l(``)};return(0,o.jsxs)(`div`,{className:`apple-login-container`,children:[(0,o.jsx)(`header`,{className:`apple-global-nav`,children:(0,o.jsxs)(`div`,{className:`nav-content`,children:[(0,o.jsxs)(`div`,{className:`nav-brand`,children:[(0,o.jsx)(`img`,{src:`${f}assets/img/UNI.png`,alt:`UNI`,className:`brand-icon`}),(0,o.jsx)(`span`,{className:`brand-text`,children:`Universidad Nacional de Ingeniería`})]}),(0,o.jsx)(`span`,{className:`nav-tag`,children:`FIM · EARPFIM`})]})}),(0,o.jsxs)(`div`,{className:`login-card-container`,children:[(0,o.jsxs)(`div`,{className:`apple-card`,children:[(0,o.jsxs)(`div`,{className:`card-top`,children:[(0,o.jsx)(`img`,{src:`${f}assets/img/logo2.png`,alt:`FIM Logo`,className:`hero-logo`,onError:e=>{e.currentTarget.src=`${f}assets/img/UNI.png`}}),(0,o.jsx)(`h1`,{className:`hero-title`,children:`Iniciar sesión`}),(0,o.jsx)(`p`,{className:`hero-subtitle`,children:`Intranet EARPFIM · Facultad de Ingeniería Mecánica`})]}),(0,o.jsxs)(`form`,{onSubmit:p,className:`apple-form`,children:[(0,o.jsxs)(`div`,{className:`input-block`,children:[(0,o.jsx)(`label`,{className:`field-label`,htmlFor:`usuario`,children:`ID de usuario`}),(0,o.jsx)(`input`,{id:`usuario`,type:`text`,className:`apple-input`,value:e,onChange:e=>t(e.target.value),placeholder:`usuario@uni.pe`,autoComplete:`username`,disabled:u})]}),(0,o.jsxs)(`div`,{className:`input-block`,children:[(0,o.jsxs)(`div`,{className:`label-with-action`,children:[(0,o.jsx)(`label`,{className:`field-label`,htmlFor:`password`,children:`Contraseña`}),(0,o.jsx)(`button`,{type:`button`,className:`link-subtle`,onClick:()=>s(!a),tabIndex:-1,children:a?`Ocultar`:`Mostrar`})]}),(0,o.jsx)(`input`,{id:`password`,type:a?`text`:`password`,className:`apple-input`,value:n,onChange:e=>i(e.target.value),placeholder:`Contraseña`,autoComplete:`current-password`,disabled:u})]}),c&&(0,o.jsxs)(`div`,{className:`apple-error-callout`,children:[(0,o.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,o.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,o.jsx)(`line`,{x1:`12`,y1:`8`,x2:`12`,y2:`12`}),(0,o.jsx)(`line`,{x1:`12`,y1:`16`,x2:`12.01`,y2:`16`})]}),(0,o.jsx)(`span`,{children:c})]}),(0,o.jsx)(`button`,{type:`submit`,className:`apple-button-primary`,disabled:u,children:u?`Iniciando sesión…`:`Continuar`})]}),(0,o.jsxs)(`div`,{className:`quick-access-box`,children:[(0,o.jsx)(`span`,{className:`quick-title`,children:`Cuentas demo de prueba`}),(0,o.jsxs)(`div`,{className:`pill-group`,children:[(0,o.jsx)(`button`,{type:`button`,className:`apple-pill-btn`,onClick:()=>m(`usuario`),children:`Docente`}),(0,o.jsx)(`button`,{type:`button`,className:`apple-pill-btn`,onClick:()=>m(`admin`),children:`Administrador`})]})]})]}),(0,o.jsxs)(`footer`,{className:`apple-footer`,children:[(0,o.jsx)(`p`,{children:`Copyright © 2026 Universidad Nacional de Ingeniería. Todos los derechos reservados.`}),(0,o.jsxs)(`div`,{className:`footer-links`,children:[(0,o.jsx)(`span`,{children:`Privacidad`}),(0,o.jsx)(`span`,{children:`Términos de uso`}),(0,o.jsx)(`span`,{children:`Soporte UNI`})]})]})]}),(0,o.jsx)(`style`,{children:`
        .apple-login-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #000000;
          color: #f5f5f7;
          position: relative;
        }

        .apple-global-nav {
          height: 44px;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          padding: 0 24px;
        }

        .nav-content {
          max-width: 1024px;
          margin: 0 auto;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .brand-icon {
          width: 20px;
          height: auto;
          opacity: 0.9;
        }

        .brand-text {
          font-size: 12px;
          font-weight: 500;
          color: #d1d1d6;
          letter-spacing: -0.01em;
        }

        .nav-tag {
          font-size: 11px;
          color: #86868b;
          font-weight: 400;
        }

        .login-card-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 48px 20px 24px;
        }

        .apple-card {
          width: 100%;
          max-width: 440px;
          background: rgba(22, 22, 23, 0.75);
          backdrop-filter: blur(30px) saturate(190%);
          -webkit-backdrop-filter: blur(30px) saturate(190%);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          padding: 44px 38px 36px;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.7);
          animation: appleFadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes appleFadeIn {
          from {
            opacity: 0;
            transform: scale(0.985) translateY(12px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .card-top {
          text-align: center;
          margin-bottom: 32px;
        }

        .hero-logo {
          width: 58px;
          height: auto;
          margin-bottom: 18px;
          filter: drop-shadow(0 4px 16px rgba(0, 113, 227, 0.25));
        }

        .hero-title {
          font-size: 26px;
          font-weight: 600;
          letter-spacing: -0.025em;
          color: #f5f5f7;
          margin-bottom: 6px;
        }

        .hero-subtitle {
          font-size: 13px;
          color: #86868b;
          letter-spacing: -0.01em;
        }

        .apple-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-block {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .field-label {
          font-size: 12px;
          font-weight: 500;
          color: #a1a1a6;
          letter-spacing: -0.01em;
        }

        .label-with-action {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .link-subtle {
          background: none;
          border: none;
          color: #2997ff;
          font-size: 12px;
          cursor: pointer;
          padding: 0;
        }

        .link-subtle:hover {
          text-decoration: underline;
        }

        .apple-input {
          width: 100%;
          height: 48px;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
          padding: 0 16px;
          color: #f5f5f7;
          font-size: 15px;
          font-family: inherit;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .apple-input:focus {
          border-color: #0071e3;
          box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.25);
          outline: none;
        }

        .apple-input::placeholder {
          color: #55555a;
        }

        .apple-error-callout {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 69, 58, 0.12);
          border: 1px solid rgba(255, 69, 58, 0.3);
          border-radius: 12px;
          padding: 12px 14px;
          color: #ff453a;
          font-size: 13px;
        }

        .apple-button-primary {
          width: 100%;
          height: 48px;
          background: #0071e3;
          color: #ffffff;
          border: none;
          border-radius: 980px;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: -0.015em;
          cursor: pointer;
          transition: background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
          margin-top: 4px;
        }

        .apple-button-primary:hover:not(:disabled) {
          background: #0077ed;
          box-shadow: 0 4px 16px rgba(0, 113, 227, 0.36);
        }

        .apple-button-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .quick-access-box {
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .quick-title {
          font-size: 12px;
          color: #86868b;
        }

        .pill-group {
          display: flex;
          gap: 10px;
        }

        .apple-pill-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #d1d1d6;
          border-radius: 980px;
          padding: 7px 18px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-pill-btn:hover {
          background: rgba(255, 255, 255, 0.16);
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.24);
        }

        .apple-footer {
          margin-top: 36px;
          text-align: center;
          font-size: 11px;
          color: #6e6e73;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 16px;
        }

        .footer-links span {
          cursor: pointer;
          transition: color 0.15s;
        }

        .footer-links span:hover {
          color: #a1a1a6;
        }

        @media (max-width: 480px) {
          .apple-global-nav {
            padding: 0 16px;
          }
          .nav-tag {
            display: none;
          }
          .login-card-container {
            padding: 24px 16px;
          }
          .apple-card {
            padding: 32px 22px 28px;
            border-radius: 20px;
          }
          .hero-title {
            font-size: 22px;
          }
        }
      `})]})}export{m as default};
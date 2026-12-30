import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,a as n,i as r,o as i,on as a}from"./iframe-DOKdghws.js";import{n as o,t as s}from"./Bell-Buo9FUNs.js";import{n as c,t as l}from"./useInbox-ZterZO74.js";import{n as u,t as d}from"./DialogContact-B6YnjoYW.js";import{a as f,c as p,i as ee,l as te,o as ne,r as re,s as ie,u as ae}from"./footer-D-9sJ1Is.js";import{n as oe,t as m}from"./Typography-C2iqQGsh.js";import{n as se,t as h}from"./Heading-CnKffSVk.js";import{n as ce,t as le}from"./Alert-4E1Z5K47.js";import{n as ue,t as g}from"./DialogList-DQ8v57sX.js";import{n as de,t as fe}from"./SeenByLog-5EesST1b.js";import{n as pe,t as _}from"./Layout-DPJ_nd9F.js";import{n as me,t as he}from"./List-DkJtv32b.js";import{n as ge,t as _e}from"./NotificationItemIcon-ZB2Mv27f.js";import{n as ve,t as v}from"./Toolbar-BkKOjE8C.js";import{n as ye,t as y}from"./PageBase-BeiHCcS9.js";import{n as be,t as b}from"./Section-CtdSFv9d.js";import{n as xe,t as x}from"./ActivityLogItem-DPoDucAH.js";import{a as Se,i as Ce,n as we,o as Te,r as Ee,t as S}from"./ModalBody-818SoV6Q.js";import{n as C,t as De}from"./useActivityLogToolbar-Be30lRcN.js";var w,T,Oe;function ke(){return(ke=e((()=>{w=t(),ae(),ne(),T=()=>te,Oe=()=>{let e=(0,w.useSyncExternalStore)(f.subscribe,f.getSnapshot,T);return{status:e,consent:(0,w.useMemo)(()=>Object.fromEntries(p.map(t=>[t,e[t]===`granted`])),[e]),isAnswered:(0,w.useMemo)(()=>p.every(t=>e[t]!==`unknown`),[e]),setConsent:(0,w.useCallback)(e=>f.set(e),[]),acceptAll:(0,w.useCallback)(()=>re(),[]),rejectAll:(0,w.useCallback)(()=>ie(),[]),clear:(0,w.useCallback)(()=>ee(),[])}}})))()}var E,Ae,D;function je(){return(je=e((()=>{E=`skyra-survey-sdk`,Ae=(e,{org:t,src:n,integrity:r})=>{e.SKYRA_CONFIG={org:t,consent:!0};let i=e.document.createElement(`script`);i.id=E,i.src=n,i.integrity=r,i.crossOrigin=`anonymous`,i.onerror=()=>console.error(`[Skyra] Failed to load survey script`),e.document.head.appendChild(i)},D=(e,t,n)=>{let r=e.skyra;r?t?(r.controller||r.start?.(),r.setConsent(!0)):r.controller&&(r.setConsent(!1),r.stop?.()):t&&!e.document.getElementById(E)&&Ae(e,n)}})))()}var O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{O=t(),n(),je(),k={org:`digitaliseringsdirektoratet`,src:`https://cdn.jsdelivr.net/gh/altinn/altinn-components@main/vendor/skyra/releases/2026-12-01/skyra-survey.js`,integrity:`sha384-AARFO+QyKfvpm/km/ZAr5YyulcAq68ZhZKVrTSEywiG4I4xvoB+bPh/1vB4aGOfw`},A={nb:`no`,nn:`nn`,en:`en`},j=(e,t)=>{e.skyra&&(e.skyra._debugEnabled=t,t&&e.skyra.debugInfo?.())},M=e=>{let t=e.skyra?.controller?.getSnapshot().context;return t?[t.popupCapture,...Object.values(t.inlineCaptures??{}),...Object.values(t.headlessCaptures??{})].filter(e=>typeof e?.send==`function`):[]},N=(e,t)=>{let n=t&&A[t];if(n&&e.skyra){e.skyra.setLanguage(n);for(let t of M(e))t.send({type:`setLanguage`,language:n})}},F=({consent:e,debug:t=!1})=>{let n=(0,O.useRef)(e),r=(0,O.useRef)(t),{languageCode:a}=i();return(0,O.useEffect)(()=>{let e=window;e.skyraStart=()=>{j(e,r.current),D(e,n.current,k);let t=()=>N(e,P);e.skyra?.on?.(`ready`,t),e.skyra?.on?.(`surveyStarted`,t)}},[]),(0,O.useEffect)(()=>{n.current=e,D(window,e,k)},[e]),(0,O.useEffect)(()=>{r.current=t,j(window,t)},[t]),(0,O.useEffect)(()=>{P=a,N(window,a)},[a]),null}})))()}var L,R,Me,z,B,V,Ne,Pe,Fe,Ie,Le,H,U,W,G,K,q,J,Y,X,Z,Q,Re;function $(){return($=e((()=>{o(),L=t(),De(),l(),xe(),ce(),u(),ue(),se(),pe(),me(),Te(),we(),Ce(),ge(),ye(),n(),be(),de(),I(),ve(),oe(),ke(),R=a(),Me={title:`Demo/Inbox`,parameters:{layout:`fullscreen`},args:{}},z=()=>{let{layout:e,toolbar:t,results:n,dialog:r,modal:i,closeModal:a}=c({}),o=C();return(0,R.jsxs)(_,{...e,children:[r?(0,R.jsx)(d,{...r}):(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Innboks`}),(0,R.jsx)(v,{...t}),n&&(0,R.jsx)(g,{items:n.items,groups:n?.groups})]}),i&&(0,R.jsxs)(Se,{"aria-label":i?.title,open:!0,onClose:a,variant:`content`,children:[(0,R.jsx)(Ee,{title:i?.title,onClose:a}),(0,R.jsx)(S,{children:i?.type===`seen-by-log`?(0,R.jsx)(fe,{...i?.seenByLog,title:void 0,collapsible:!1}):o&&(0,R.jsx)(x,{...o})})]})]})},B=()=>{let{layout:e,toolbar:t,results:n,dialog:r,modal:i,closeModal:a}=c({}),o=C();return(0,R.jsxs)(_,{...e,children:[r?(0,R.jsx)(d,{...r}):(0,R.jsxs)(y,{children:[(0,R.jsx)(le,{variant:`warning`,heading:`I dag tester vi deaktivering av Altinn-rollene`,children:(0,R.jsx)(m,{children:(0,R.jsxs)(`p`,{children:[`Det kan føre til at du mangler tilgang til meldinger, skjema eller tjenester. Hvis du mangler tilgang, må du be om nye fullmakter.`,` `,(0,R.jsx)(`a`,{href:`https://info.altinn.no/hjelp/tilgang-og-fullmakt/`,children:`Les hvordan du ber om fullmakt til tilgangspakker eller enkelttjenester`})]})})}),(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Innboks`}),(0,R.jsx)(v,{...t}),n&&(0,R.jsx)(g,{items:n.items,groups:n?.groups})]}),i&&(0,R.jsxs)(Se,{"aria-label":i?.title,open:!0,onClose:a,variant:`content`,children:[(0,R.jsx)(Ee,{title:i?.title,onClose:a}),(0,R.jsx)(S,{children:i?.type===`seen-by-log`?(0,R.jsx)(fe,{...i?.seenByLog,title:void 0,collapsible:!1}):o&&(0,R.jsx)(x,{...o})})]})]})},V=()=>(0,R.jsx)(`p`,{children:(0,R.jsx)(`a`,{href:`?id=demo-inbox--about-inbox-page`,children:`Hvor finner jeg de gamle meldingene mine?`})}),Ne=()=>(0,R.jsxs)(b,{spacing:3,margin:`section`,children:[(0,R.jsx)(h,{size:`lg`,children:`Innboksen er tom`}),(0,R.jsxs)(m,{size:`sm`,children:[(0,R.jsxs)(`p`,{children:[(0,R.jsx)(`strong`,{children:`Vi jobber med å flytte meldinger.`}),` Etterhvert vil du kunne se flere elementer i din nye innboks.`]}),(0,R.jsx)(V,{})]})]}),Pe=()=>(0,R.jsxs)(b,{spacing:3,margin:`section`,children:[(0,R.jsx)(h,{size:`lg`,children:`Du har ingen utkast`}),(0,R.jsxs)(m,{size:`sm`,children:[(0,R.jsxs)(`p`,{children:[`Her finner du dialoger `,(0,R.jsx)(`strong`,{children:`som inneholder utkast`}),`, for eksempel skjemaer du jobber med.`]}),(0,R.jsx)(V,{})]})]}),Fe=()=>(0,R.jsxs)(b,{spacing:3,margin:`section`,children:[(0,R.jsx)(h,{size:`lg`,children:`Du har ikke sendt noe fra deg`}),(0,R.jsxs)(m,{size:`sm`,children:[(0,R.jsxs)(`p`,{children:[`Her finner du dialoger som inneholder ting du har `,(0,R.jsx)(`strong`,{children:`sendt fra deg`}),`.`]}),(0,R.jsx)(V,{})]})]}),Ie=()=>(0,R.jsxs)(b,{spacing:3,margin:`section`,children:[(0,R.jsx)(h,{size:`lg`,children:`Arkivet er tomt`}),(0,R.jsxs)(m,{size:`sm`,children:[(0,R.jsxs)(`p`,{children:[(0,R.jsx)(`strong`,{children:`Her finner du dialoger du har valgt å arkivere.`}),` Dette er ikke et journal- og arkivsystem. Om dialogen blir oppdatert vil du finne den igjen i innboksen.`]}),(0,R.jsx)(V,{})]})]}),Le=()=>(0,R.jsxs)(b,{spacing:3,margin:`section`,children:[(0,R.jsx)(h,{size:`lg`,children:`Papirkurven er tom`}),(0,R.jsxs)(m,{size:`sm`,children:[(0,R.jsxs)(`p`,{children:[(0,R.jsx)(`strong`,{children:`Her finner du dialoger du har lagt i papirkurven.`}),` Om dialogen blir oppdatert vil du finne den igjen i innboksen.`]}),(0,R.jsx)(V,{})]})]}),H=()=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`p`,{children:[(0,R.jsx)(`strong`,{children:`Vi jobber med å gjøre søket bedre.`}),` Inntil videre kan du prøve følgende:`]}),(0,R.jsxs)(`ul`,{children:[(0,R.jsxs)(`li`,{children:[`I fritekst kan du søke på `,(0,R.jsx)(`strong`,{children:`ett søkeord`}),` eller `,(0,R.jsx)(`strong`,{children:`hele setninger`}),`.`]}),(0,R.jsx)(`li`,{children:`Bruk filter for å begrense trefflisten.`}),(0,R.jsxs)(`li`,{children:[`Du kan filtere på `,(0,R.jsx)(`strong`,{children:`tjenesteeier`}),`, `,(0,R.jsx)(`strong`,{children:`status`}),` og `,(0,R.jsx)(`strong`,{children:`oppdatert dato`}),`.`]})]}),(0,R.jsx)(V,{})]}),U=({query:e})=>(0,R.jsxs)(b,{spacing:3,margin:`section`,children:[(0,R.jsx)(h,{size:`lg`,children:`Ingen treff`}),(0,R.jsxs)(m,{size:`sm`,children:[(0,R.jsxs)(`p`,{children:[`Søk etter «`,e?.q,`» ga ingen treff.`]}),(0,R.jsx)(H,{})]})]}),W=()=>{let{layout:e,toolbar:t}=c({});return(0,R.jsx)(_,{...e,children:(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Innboks`}),(0,R.jsx)(v,{...t}),(0,R.jsx)(Ne,{})]})})},G=()=>{let e=new URL(document.location.toString()).searchParams.get(`q`)||`regnskap`,{layout:t,toolbar:n,results:r,dialog:i}=c({query:{q:e}});if(i)return(0,R.jsx)(_,{...t,children:(0,R.jsx)(d,{...i})});let a=r?.items?.length||0,o=(0,R.jsxs)(`span`,{children:[a,` treff`]}),s=(0,R.jsxs)(`span`,{children:[`Søk etter «`,e,`» ga `,a,` treff.`]}),[l,u]=(0,L.useState)(!1),f=e=>{e.preventDefault(),u(!l)},p=l?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`p`,{children:[s,` `,(0,R.jsx)(`a`,{href:`#1`,onClick:f,children:`Skjul søketips ↑`})]}),(0,R.jsx)(H,{})]}):(0,R.jsxs)(`p`,{children:[s,` `,(0,R.jsx)(`a`,{href:`#2`,onClick:f,children:`Vis søketips ↓`})]});return a?(0,R.jsx)(_,{...t,children:(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Innboks`}),(0,R.jsx)(v,{...n}),r?.items?.length?(0,R.jsx)(g,{items:r.items?.map(e=>({...e,groupId:`q`})),groups:{q:{title:o,description:p}},highlightWords:[e]}):(0,R.jsx)(U,{query:{q:e}})]})}):(0,R.jsx)(_,{...t,children:(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Innboks`}),(0,R.jsx)(v,{...n}),(0,R.jsx)(U,{query:{q:e}})]})})},K=()=>{let e=new URL(document.location.toString()).searchParams.get(`q`)||`bergen`,{layout:t,toolbar:n}=c({query:{q:e}});return(0,R.jsx)(_,{...t,children:(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Innboks`}),(0,R.jsx)(v,{...n}),(0,R.jsx)(U,{query:{q:e}})]})})},q=()=>{let{layout:e,toolbar:t}=c({pageId:`drafts`});return(0,R.jsx)(_,{...e,children:(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Utkast`}),(0,R.jsx)(v,{...t}),(0,R.jsx)(Pe,{})]})})},J=()=>{let{layout:e,toolbar:t}=c({pageId:`sent`});return(0,R.jsx)(_,{...e,children:(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Sendt`}),(0,R.jsx)(v,{...t}),(0,R.jsx)(Fe,{})]})})},Y=()=>{let{layout:e,toolbar:t}=c({pageId:`archive`});return(0,R.jsx)(_,{...e,children:(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Arkiv`}),(0,R.jsx)(v,{...t}),(0,R.jsx)(Ie,{})]})})},X=()=>{let{layout:e,toolbar:t}=c({pageId:`trash`});return(0,R.jsx)(_,{...e,children:(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Papirkurv`}),(0,R.jsx)(v,{...t}),(0,R.jsx)(Le,{})]})})},Z=()=>{let{layout:e,toolbar:t,results:n}=c({}),{isAnswered:i,acceptAll:a,rejectAll:o,consent:s}=Oe(),[l,u]=(0,L.useState)(`nb`);return(0,R.jsxs)(r,{languageCode:l,children:[(0,R.jsxs)(_,{...e,cookieBanner:i?void 0:{onAccept:a,onReject:o},children:[(0,R.jsx)(F,{consent:s.statistics}),(0,R.jsxs)(y,{children:[(0,R.jsx)(h,{size:`xl`,as:`h1`,children:`Innboks`}),(0,R.jsx)(v,{...t}),n&&(0,R.jsx)(g,{items:n.items,groups:n?.groups})]})]}),[`en`,`nn`,`nb`].map(e=>(0,R.jsx)(`button`,{type:`button`,onClick:()=>u(e),children:e},e)),(0,R.jsx)(`p`,{children:l})]})},Q=()=>{let{layout:e,toolbar:t,results:n}=c({});return(0,R.jsx)(_,{...e,children:(0,R.jsxs)(y,{margin:`page`,children:[(0,R.jsx)(v,{...t}),(0,R.jsx)(he,{children:(0,R.jsx)(_e,{id:`alert`,as:`a`,href:`//vg.no`,icon:s,iconBadge:{label:`Nytt innhold`},dismissable:!0,title:`Du har meldinger i gammel innboks`,description:`2 dager siden`,variant:`tinted`})}),n&&(0,R.jsx)(g,{items:n.items,groups:n?.groups})]})})},z.__docgenInfo={description:``,methods:[],displayName:`InboxPage`},B.__docgenInfo={description:``,methods:[],displayName:`InboxServiceAlert`},W.__docgenInfo={description:``,methods:[],displayName:`InboxEmptyPage`},G.__docgenInfo={description:``,methods:[],displayName:`SearchPage`},K.__docgenInfo={description:``,methods:[],displayName:`SearchEmptyPage`},q.__docgenInfo={description:``,methods:[],displayName:`DraftsEmptyPage`},J.__docgenInfo={description:``,methods:[],displayName:`SentEmptyPage`},Y.__docgenInfo={description:``,methods:[],displayName:`ArchiveEmptyPage`},X.__docgenInfo={description:``,methods:[],displayName:`TrashEmptyPage`},Z.__docgenInfo={description:``,methods:[],displayName:`InboxCookieBanner`},Q.__docgenInfo={description:``,methods:[],displayName:`InboxNotification`},Re=[`InboxPage`,`InboxServiceAlert`,`InboxEmptyPage`,`SearchPage`,`SearchEmptyPage`,`DraftsEmptyPage`,`SentEmptyPage`,`ArchiveEmptyPage`,`TrashEmptyPage`,`InboxCookieBanner`,`InboxNotification`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar,
    results,
    dialog,
    modal,
    closeModal
  } = useInbox({});
  const activityLog = useActivityLog();
  return <Layout {...layout}>
      {dialog ? <Dialog {...dialog} /> : <PageBase>
          <Heading size="xl" as="h1">
            Innboks
          </Heading>
          <Toolbar {...toolbar} />
          {results && <DialogList items={results.items} groups={results?.groups} />}
        </PageBase>}

      {modal && <ModalBase aria-label={modal?.title} open={true} onClose={closeModal!} variant="content">
          <ModalHeader title={modal?.title} onClose={closeModal} />
          <ModalBody>
            {modal?.type === 'seen-by-log' ? <SeenByLog {...modal?.seenByLog as SeenByLogProps} title={undefined} collapsible={false} /> : activityLog && <ActivityLog {...activityLog} />}
          </ModalBody>
        </ModalBase>}
    </Layout>;
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar,
    results,
    dialog,
    modal,
    closeModal
  } = useInbox({});
  const activityLog = useActivityLog();
  return <Layout {...layout}>
      {dialog ? <Dialog {...dialog} /> : <PageBase>
          <Alert variant="warning" heading="I dag tester vi deaktivering av Altinn-rollene">
            <Typography>
              <p>
                Det kan føre til at du mangler tilgang til meldinger, skjema eller tjenester. Hvis du mangler tilgang,
                må du be om nye fullmakter.{' '}
                <a href="https://info.altinn.no/hjelp/tilgang-og-fullmakt/">
                  Les hvordan du ber om fullmakt til tilgangspakker eller enkelttjenester
                </a>
              </p>
            </Typography>
          </Alert>
          <Heading size="xl" as="h1">
            Innboks
          </Heading>
          <Toolbar {...toolbar} />
          {results && <DialogList items={results.items} groups={results?.groups} />}
        </PageBase>}

      {modal && <ModalBase aria-label={modal?.title} open={true} onClose={closeModal!} variant="content">
          <ModalHeader title={modal?.title} onClose={closeModal} />
          <ModalBody>
            {modal?.type === 'seen-by-log' ? <SeenByLog {...modal?.seenByLog as SeenByLogProps} title={undefined} collapsible={false} /> : activityLog && <ActivityLog {...activityLog} />}
          </ModalBody>
        </ModalBase>}
    </Layout>;
}`,...B.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar
  } = useInbox({});
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Innboks
        </Heading>
        <Toolbar {...toolbar} />
        <EmptySection />
      </PageBase>
    </Layout>;
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`() => {
  const params = new URL(document.location.toString()).searchParams;
  const q = params.get('q') || 'regnskap';
  const {
    layout,
    toolbar,
    results,
    dialog
  } = useInbox({
    query: {
      q
    }
  });
  if (dialog) {
    return <Layout {...layout}>
        <Dialog {...dialog} />
      </Layout>;
  }
  const hits = results?.items?.length || 0;
  const title = <span>{hits} treff</span>;
  const description = <span>
      Søk etter «{q}» ga {hits} treff.
    </span>;
  const [expanded, setExpanded] = useState(false);
  const onToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    setExpanded(!expanded);
  };
  const descriptionTips = expanded ? <>
      <p>
        {description} {/* biome-ignore lint/a11y/useValidAnchor: <explanation> */}
        <a href="#1" onClick={onToggle}>
          Skjul søketips ↑
        </a>
      </p>
      <SearchTips />
    </> : <p>
      {description} {/* biome-ignore lint/a11y/useValidAnchor: <explanation> */}
      <a href="#2" onClick={onToggle}>
        Vis søketips ↓
      </a>
    </p>;
  if (!hits) {
    return <Layout {...layout}>
        <PageBase>
          <Heading size="xl" as="h1">
            Innboks
          </Heading>
          <Toolbar {...toolbar} />
          <NoHitsSection query={{
          q
        }} />
        </PageBase>
      </Layout>;
  }
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Innboks
        </Heading>
        <Toolbar {...toolbar} />
        {results?.items?.length ? <DialogList items={results.items?.map(item => {
        return {
          ...item,
          groupId: 'q'
        };
      })} groups={{
        q: {
          title: title,
          description: descriptionTips
        }
      }} highlightWords={[q]} /> : <NoHitsSection query={{
        q
      }} />}
      </PageBase>
    </Layout>;
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`() => {
  const params = new URL(document.location.toString()).searchParams;
  const q = params.get('q') || 'bergen';
  const {
    layout,
    toolbar
  } = useInbox({
    query: {
      q
    }
  });
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Innboks
        </Heading>
        <Toolbar {...toolbar} />
        <NoHitsSection query={{
        q
      }} />
      </PageBase>
    </Layout>;
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar
  } = useInbox({
    pageId: 'drafts'
  });
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Utkast
        </Heading>
        <Toolbar {...toolbar} />
        <EmptyDraftsSection />
      </PageBase>
    </Layout>;
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar
  } = useInbox({
    pageId: 'sent'
  });
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Sendt
        </Heading>
        <Toolbar {...toolbar} />
        <EmptySentSection />
      </PageBase>
    </Layout>;
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar
  } = useInbox({
    pageId: 'archive'
  });
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Arkiv
        </Heading>
        <Toolbar {...toolbar} />
        <EmptyArchiveSection />
      </PageBase>
    </Layout>;
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar
  } = useInbox({
    pageId: 'trash'
  });
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Papirkurv
        </Heading>
        <Toolbar {...toolbar} />
        <EmptyTrashSection />
      </PageBase>
    </Layout>;
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar,
    results
  } = useInbox({});
  const {
    isAnswered,
    acceptAll,
    rejectAll,
    consent
  } = useConsent();
  const [language, setLanguage] = useState<'nb' | 'en' | 'nn'>('nb');
  return <RootProvider languageCode={language}>
      <Layout {...layout} cookieBanner={isAnswered ? undefined : {
      onAccept: acceptAll,
      onReject: rejectAll
    }}>
        <SkyraSurvey consent={consent.statistics} />
        <PageBase>
          <Heading size="xl" as="h1">
            Innboks
          </Heading>
          <Toolbar {...toolbar} />
          {results && <DialogList items={results.items} groups={results?.groups} />}
        </PageBase>
      </Layout>
      {(['en', 'nn', 'nb'] as const).map(lang => <button type="button" key={lang} onClick={() => setLanguage(lang)}>
          {lang}
        </button>)}
      <p>{language}</p>
    </RootProvider>;
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`() => {
  const {
    layout,
    toolbar,
    results
  } = useInbox({});
  return <Layout {...layout}>
      <PageBase margin="page">
        <Toolbar {...toolbar} />
        <List>
          <NotificationItem id="alert" as="a" href="//vg.no" icon={BellIcon} iconBadge={{
          label: 'Nytt innhold'
        }} dismissable title="Du har meldinger i gammel innboks" description="2 dager siden" variant="tinted" />
        </List>
        {results && <DialogList items={results.items} groups={results?.groups} />}
      </PageBase>
    </Layout>;
}`,...Q.parameters?.docs?.source}}}})))()}$();export{Y as ArchiveEmptyPage,q as DraftsEmptyPage,Z as InboxCookieBanner,W as InboxEmptyPage,Q as InboxNotification,z as InboxPage,B as InboxServiceAlert,K as SearchEmptyPage,G as SearchPage,J as SentEmptyPage,X as TrashEmptyPage,Re as __namedExportsOrder,Me as default};
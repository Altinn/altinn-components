import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,on as r}from"./iframe-DOKdghws.js";import{n as i,t as a}from"./DialogBody-Btd3oFkc.js";import{n as o,t as s}from"./DialogActions-FE30v10Q.js";import{n as c,t as l}from"./DialogAttachments-QZ54dlBn.js";import{n as u,t as d}from"./SeenByLog-5EesST1b.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./ModalBody-818SoV6Q.js";import{n as v,t as y}from"./dialogBody-BBr0Rl-z.js";var b,x;function S(){return(S=e((()=>{h(),m(),p(),u(),b=r(),x=({title:e,items:t,endUserLabel:n,open:r,onClose:i})=>(0,b.jsxs)(f,{open:r,onClose:i,variant:`content`,"aria-label":e,children:[(0,b.jsx)(g,{title:e,onClose:i}),(0,b.jsx)(_,{children:(0,b.jsx)(d,{items:t,size:`md`,endUserLabel:n})})]}),x.__docgenInfo={description:``,methods:[],displayName:`DialogSeenByLog`,props:{title:{required:!0,tsType:{name:`string`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},items:{required:!0,tsType:{name:`Array`,elements:[{name:`SeenByLogItemProps`}],raw:`SeenByLogItemProps[]`},description:``},size:{required:!1,tsType:{name:`union`,raw:`'sm' | 'md'`,elements:[{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`}]},description:``},endUserLabel:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called when the seen-by trigger is clicked. Used by DialogBody to open a modal instead of expanding inline.`},open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var C=t({Default:()=>D,ExtendedContent:()=>A,Loading:()=>O,Summary:()=>k,WithActions:()=>N,WithAttachments:()=>j,WithAttachmentsMetadata:()=>M,WithInfoRow:()=>P,__namedExportsOrder:()=>F,default:()=>E}),w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{w=n(),o(),c(),i(),S(),v(),T=r(),E={title:`Inbox/Dialog/DialogBody`,component:a,args:{sender:{type:`company`,name:`Skatteetaten`,imageUrl:`https://cdn.sanity.io/images/z3it2oa7/production/e16a4f384d1d5ed959e1d74f0626259711d67509-88x88.png?w=96`},recipientLabel:`til`,recipient:{type:`person`,name:`Recipient name`},children:(0,T.jsx)(`p`,{children:`Dialog summary.`}),seenByLog:{collapsible:!0,title:`Sett av deg+3`,items:[{id:`1`,type:`person`,name:`Felix Horn Myhre`,seenAt:`2025-01-01 08:30`,seenAtLabel:`1. januar kl 08.30`},{id:`2`,type:`person`,name:`Mathias Dyngeland`,isEndUser:!0,seenAt:`2025-02-03 08:45`,seenAtLabel:`6. januar kl 08.45`},{id:`3`,type:`person`,name:`Aune Heggebø`,seenAt:`2025-04-15 11:22`,seenAtLabel:`15. april kl 11.22`}]}}},D={args:{children:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Dialog summary.`}),(0,T.jsx)(l,{title:`1 attachment`,items:[{href:`#`,label:`Document.pdf`}]}),(0,T.jsx)(s,{items:[{id:`1`,priority:`primary`,label:`Primary`},{id:`2`,priority:`secondary`,label:`Secondary`}]})]})}},O={args:{loading:!0},tags:[`skip-test`]},k={args:{children:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Sander Svendsen`}),` er sykmeldt i 4 dager fra 2. juli–5. juli 2024. Du må oppgi nærmeste leder.`]}),(0,T.jsx)(`h6`,{children:`Ansvarlig lege`}),(0,T.jsx)(`p`,{children:`Mark Medisin + 47 23369090`}),(0,T.jsx)(`h6`,{children:`Nærmeste leder`}),(0,T.jsx)(`p`,{children:`Ikke oppgitt.`})]})}},A={args:{children:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Dialog summary.`}),(0,T.jsx)(`h6`,{children:`Header 6`}),(0,T.jsx)(`p`,{children:`Mark Medisin + 47 23369090`}),(0,T.jsx)(`h6`,{children:`Header 6`}),(0,T.jsx)(`p`,{children:`Ikke oppgitt.`})]})}},j={args:{children:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Dialog summary.`}),(0,T.jsx)(l,{title:`2 attachments`,items:[{href:`#`,label:`Document 1.pdf`},{href:`#`,label:`Document 2.pdf`}]})]})}},M={args:{children:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Dialog summary.`}),(0,T.jsx)(l,{title:`4 attachments`,items:[{href:`#`,label:`Short document.pdf`,metadata:`PDF, 2.3 MB`,badge:{variant:`outline`,label:`Utløper om 2 uker`}},{href:`#`,label:`A long document title that it will wrap mulitple lines.pdf`,metadata:`PDF, 2.3 MB`,badge:{variant:`outline`,label:`Utløper om 2 uker`,color:`neutral`}},{href:`#`,metadata:`PDF, 1.5 MB`,label:`Another document with a ridicoulous title that should wrap multiple lines.pdf`},{disabled:!0,href:`#`,metadata:`PDF, 1.5 MB`,label:`Disabled document.pdf`,badge:{variant:`tinted`,label:`Utløpt`,color:`neutral`}}]})]})}},N={args:{children:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Dialog summary.`}),(0,T.jsx)(s,{items:[{id:`1`,priority:`primary`,label:`Primary CTA`},{id:`2`,priority:`secondary`,label:`Secondary`}]})]})}},P=()=>{let[e,t]=(0,w.useState)(!1);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(a,{...y,seenByLog:{title:y.seenByLog?.title,items:y.seenByLog?.items??[],onClick:()=>t(!0)},activityLog:{label:`Aktivitetslogg`,onClick:()=>console.log(`Aktivitetslogg clicked`)},accessInfo:{label:`Om fullmakt og tjeneste`,onClick:()=>console.log(`Om fullmakt og tjeneste clicked`)},children:[(0,T.jsx)(`p`,{children:`Dialog summary.`}),(0,T.jsx)(s,{items:[{id:`1`,priority:`primary`,label:`Primary`},{id:`2`,priority:`secondary`,label:`Secondary`}]})]}),(0,T.jsx)(x,{title:`Hvem har sett dialogen?`,items:y.seenByLog?.items??[],open:e,onClose:()=>t(!1)})]})},P.__docgenInfo={description:``,methods:[],displayName:`WithInfoRow`},F=[`Default`,`Loading`,`Summary`,`ExtendedContent`,`WithAttachments`,`WithAttachmentsMetadata`,`WithActions`,`WithInfoRow`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <p>Dialog summary.</p>
        <DialogAttachments title="1 attachment" items={[{
        href: '#',
        label: 'Document.pdf'
      }]} />
        <DialogActions items={[{
        id: '1',
        priority: 'primary',
        label: 'Primary'
      }, {
        id: '2',
        priority: 'secondary',
        label: 'Secondary'
      }]} />
      </>
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  },
  tags: ['skip-test']
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <p>
          <strong>Sander Svendsen</strong> er sykmeldt i 4 dager fra 2. juli–5. juli 2024. Du må oppgi nærmeste leder.
        </p>
        <h6>Ansvarlig lege</h6>
        <p>Mark Medisin + 47 23369090</p>
        <h6>Nærmeste leder</h6>
        <p>Ikke oppgitt.</p>
      </>
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <p>Dialog summary.</p>
        <h6>Header 6</h6>
        <p>Mark Medisin + 47 23369090</p>
        <h6>Header 6</h6>
        <p>Ikke oppgitt.</p>
      </>
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <p>Dialog summary.</p>
        <DialogAttachments title="2 attachments" items={[{
        href: '#',
        label: 'Document 1.pdf'
      }, {
        href: '#',
        label: 'Document 2.pdf'
      }]} />
      </>
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <p>Dialog summary.</p>
        <DialogAttachments title="4 attachments" items={[{
        href: '#',
        label: 'Short document.pdf',
        metadata: 'PDF, 2.3 MB',
        badge: {
          variant: 'outline',
          label: 'Utløper om 2 uker'
        }
      }, {
        href: '#',
        label: 'A long document title that it will wrap mulitple lines.pdf',
        metadata: 'PDF, 2.3 MB',
        badge: {
          variant: 'outline',
          label: 'Utløper om 2 uker',
          color: 'neutral'
        }
      }, {
        href: '#',
        metadata: 'PDF, 1.5 MB',
        label: 'Another document with a ridicoulous title that should wrap multiple lines.pdf'
      }, {
        disabled: true,
        href: '#',
        metadata: 'PDF, 1.5 MB',
        label: 'Disabled document.pdf',
        badge: {
          variant: 'tinted',
          label: 'Utløpt',
          color: 'neutral'
        }
      }]} />
      </>
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <p>Dialog summary.</p>
        <DialogActions items={[{
        id: '1',
        priority: 'primary',
        label: 'Primary CTA'
      }, {
        id: '2',
        priority: 'secondary',
        label: 'Secondary'
      }]} />
      </>
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => {
  const [seenByLogOpen, setSeenByLogOpen] = useState(false);
  return <>
      <DialogBody {...dialogBody} seenByLog={{
      title: dialogBody.seenByLog?.title,
      items: dialogBody.seenByLog?.items ?? [],
      onClick: () => setSeenByLogOpen(true)
    }} activityLog={{
      label: 'Aktivitetslogg',
      onClick: () => console.log('Aktivitetslogg clicked')
    }} accessInfo={{
      label: 'Om fullmakt og tjeneste',
      onClick: () => console.log('Om fullmakt og tjeneste clicked')
    }}>
        <p>Dialog summary.</p>
        <DialogActions items={[{
        id: '1',
        priority: 'primary',
        label: 'Primary'
      }, {
        id: '2',
        priority: 'secondary',
        label: 'Secondary'
      }]} />
      </DialogBody>
      <DialogSeenByLog title="Hvem har sett dialogen?" items={dialogBody.seenByLog?.items ?? []} open={seenByLogOpen} onClose={() => setSeenByLogOpen(false)} />
    </>;
}`,...P.parameters?.docs?.source}}}})))()}export{N as a,O as i,C as n,j as o,A as r,I as s,D as t};
var p=Object.defineProperty;var i=(r,t)=>p(r,"name",{value:t,configurable:!0});import{a8 as e,D as g,k as f,j as v,c as u}from"./iframe-DVBLGhVg.js";import{s as k}from"./skatt-Eb53q4vT.js";import{A as h}from"./Article-Chm6C1cK.js";import{M as b,a as S,S as x}from"./Metadata-1tg-NqLp.js";import{S as j}from"./ClockDashed-C9Zx4_R0.js";import{S as a}from"./Section-Ccqgc8bv.js";import{T as o}from"./Typography-CtIZlnsm.js";import{A as y}from"./ArticleContact-wTL00YIT.js";import{B as A}from"./BreadcrumbsLink-CCHR_61E.js";import{A as C}from"./ArticleHeader-BDVgcyPE.js";import{D}from"./Divider-DZw4LkER.js";import"./preload-helper-Cc2_yIPf.js";import"./Flex-CfIMh9Fh.js";import"./MetaItem-Bl1hqr82.js";import"./ProgressIcon-D-ijki4X.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./Tooltip--Ig9WEP_.js";import"./useHighlightedText-BbmhtHPx.js";import"./Heading-DLwC73bc.js";import"./ButtonLabel-XtLazlSG.js";import"./ButtonGroup-C3B7OOB6.js";import"./ArrowRight-DDeLG5t6.js";const l=i(({summary:r,children:t})=>e.jsxs(g,{style:{fontSize:"1.125rem"},children:[e.jsx(f,{children:r}),e.jsx(v,{children:t})]}),"PageDetails");l.__docgenInfo={description:"",methods:[],displayName:"PageDetails",props:{summary:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const d=i(({items:r})=>e.jsx(a,{children:r?.map(t=>{const{id:s,title:m,children:c}=t;return e.jsx(l,{summary:m,children:e.jsx(o,{children:c})},s)})}),"AccordionSection");d.__docgenInfo={description:"",methods:[],displayName:"AccordionSection",props:{items:{required:!1,tsType:{name:"Array",elements:[{name:"AccordionItemProps"}],raw:"AccordionItemProps[]"},description:""}}};const E={title:"Page/Article",parameters:{},args:{breadcrumbs:[{label:"Forside"},{label:"Seksjon"},{label:"Side"}],title:"Sidetittel",owner:k,sections:[{id:"1",title:"Section 1",children:"Children 1"},{id:"2",title:"Section 2",children:"Children 2"},{id:"3",title:"Section 3",children:"Children 3"}]}},n=i(()=>{const{breadcrumbs:r,title:t,sections:s}=E.args;return e.jsxs(h,{children:[e.jsx(A,{items:r}),e.jsx(C,{title:t,children:e.jsx(o,{children:e.jsx("p",{children:"Skjemaet brukes til å melde fra om at du tar ansvar for gravferden etter et dødsfall. Det skal fylles ut av en nær etterlatt, som ektefelle, barn eller foreldre. Ved kremasjon og askespredning må Statsforvalterens tillatelse vedlegges."})})}),e.jsxs(a,{align:"start",spacing:4,children:[e.jsx(D,{}),e.jsx(b,{variant:"list",size:"sm",items:[{icon:j,label:"Frist: 11. mai 2024"},{icon:S,label:"Behandlingstid: 14 dager"},{icon:x,label:"Gebyr: 500 kroner"}]}),e.jsx(u,{children:"Endre og levere aksjonærregisteroppgaven"})]}),e.jsx(d,{items:s}),e.jsx(y,{title:"Står du fast?",items:[{label:"Chat med en veileder"},{label:"Ring 75 00 60 00"},{label:"Skriv til Altinn"}],children:e.jsx("p",{children:"Spør et ekte menneske i Norge.no sin brukerservice. Vi hjelper deg med å finne frem i det offentlige, bruke innboksen og gi fullmakter til andre. Åpningstider på telefon og chat er hverdager 08.00-15.30. Hvis du skriver til oss svarer vi vanligvis innen en virkedag."})})]})},"Service");n.__docgenInfo={description:"",methods:[],displayName:"Service"};const Z=["Service"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
  const {
    breadcrumbs,
    title,
    sections
  } = meta.args;
  return <Article>
      <Breadcrumbs items={breadcrumbs} />
      <ArticleHeader title={title}>
        <Typography>
          <p>
            Skjemaet brukes til å melde fra om at du tar ansvar for gravferden etter et dødsfall. Det skal fylles ut av
            en nær etterlatt, som ektefelle, barn eller foreldre. Ved kremasjon og askespredning må Statsforvalterens
            tillatelse vedlegges.
          </p>
        </Typography>
      </ArticleHeader>
      <Section align="start" spacing={4}>
        <Divider />
        <Metadata variant="list" size="sm" items={[{
        icon: ClockDashedIcon,
        label: 'Frist: 11. mai 2024'
      }, {
        icon: HourglassIcon,
        label: 'Behandlingstid: 14 dager'
      }, {
        icon: CardIcon,
        label: 'Gebyr: 500 kroner'
      }]} />
        <Button>Endre og levere aksjonærregisteroppgaven</Button>
      </Section>
      <AccordionSection items={sections} />
      <ArticleContact title="Står du fast?" items={[{
      label: 'Chat med en veileder'
    }, {
      label: 'Ring 75 00 60 00'
    }, {
      label: 'Skriv til Altinn'
    }]}>
        <p>
          Spør et ekte menneske i Norge.no sin brukerservice. Vi hjelper deg med å finne frem i det offentlige, bruke
          innboksen og gi fullmakter til andre. Åpningstider på telefon og chat er hverdager 08.00-15.30. Hvis du
          skriver til oss svarer vi vanligvis innen en virkedag.
        </p>
      </ArticleContact>
    </Article>;
}`,...n.parameters?.docs?.source}}};export{n as Service,Z as __namedExportsOrder,E as default};

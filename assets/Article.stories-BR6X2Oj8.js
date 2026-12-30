import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Y as t,Z as n,n as r,on as i,q as a,r as o,v as s}from"./iframe-DOKdghws.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Metadata-DQODsxMw.js";import{n as m,t as h}from"./ClockDashed-D7b-hNN6.js";import{n as g,t as _}from"./Typography-C2iqQGsh.js";import{n as v,t as y}from"./BreadcrumbsLink-BsRA6mEe.js";import{n as b,t as x}from"./Divider-Bi-fkoMx.js";import{n as S,t as C}from"./Section-CtdSFv9d.js";import{n as w,t as T}from"./ArticleContact-DE_Jj-p6.js";import{n as E,t as D}from"./ArticleHeader-jC9flc1X.js";import{n as O,t as k}from"./Article-CDUYX6HQ.js";import{n as A,t as j}from"./skatt-BhTTFCtO.js";var M,N;function P(){return(P=e((()=>{s(),M=i(),N=({summary:e,children:r})=>(0,M.jsxs)(a,{style:{fontSize:`1.125rem`},children:[(0,M.jsx)(t,{children:e}),(0,M.jsx)(n,{children:r})]}),N.__docgenInfo={description:``,methods:[],displayName:`PageDetails`,props:{summary:{required:!0,tsType:{name:`string`},description:``},children:{required:!0,tsType:{name:`ReactNode`},description:``}}}})))()}var F,I;function L(){return(L=e((()=>{P(),S(),g(),F=i(),I=({items:e})=>(0,F.jsx)(C,{children:e?.map(e=>{let{id:t,title:n,children:r}=e;return(0,F.jsx)(N,{summary:n,children:(0,F.jsx)(_,{children:r})},t)})}),I.__docgenInfo={description:``,methods:[],displayName:`AccordionSection`,props:{items:{required:!1,tsType:{name:`Array`,elements:[{name:`AccordionItemProps`}],raw:`AccordionItemProps[]`},description:``}}}})))()}var R,z,B,V;function H(){return(H=e((()=>{d(),m(),l(),L(),O(),w(),E(),v(),o(),b(),u(),S(),g(),j(),R=i(),z={title:`Page/Article`,parameters:{},args:{breadcrumbs:[{label:`Forside`},{label:`Seksjon`},{label:`Side`}],title:`Sidetittel`,owner:A,sections:[{id:`1`,title:`Section 1`,children:`Children 1`},{id:`2`,title:`Section 2`,children:`Children 2`},{id:`3`,title:`Section 3`,children:`Children 3`}]}},B=()=>{let{breadcrumbs:e,title:t,sections:n}=z.args;return(0,R.jsxs)(k,{children:[(0,R.jsx)(y,{items:e}),(0,R.jsx)(D,{title:t,children:(0,R.jsx)(_,{children:(0,R.jsx)(`p`,{children:`Skjemaet brukes til å melde fra om at du tar ansvar for gravferden etter et dødsfall. Det skal fylles ut av en nær etterlatt, som ektefelle, barn eller foreldre. Ved kremasjon og askespredning må Statsforvalterens tillatelse vedlegges.`})})}),(0,R.jsxs)(C,{align:`start`,spacing:4,children:[(0,R.jsx)(x,{}),(0,R.jsx)(p,{variant:`list`,size:`sm`,items:[{icon:h,label:`Frist: 11. mai 2024`},{icon:f,label:`Behandlingstid: 14 dager`},{icon:c,label:`Gebyr: 500 kroner`}]}),(0,R.jsx)(r,{children:`Endre og levere aksjonærregisteroppgaven`})]}),(0,R.jsx)(I,{items:n}),(0,R.jsx)(T,{title:`Står du fast?`,items:[{label:`Chat med en veileder`},{label:`Ring 75 00 60 00`},{label:`Skriv til Altinn`}],children:(0,R.jsx)(`p`,{children:`Spør et ekte menneske i Norge.no sin brukerservice. Vi hjelper deg med å finne frem i det offentlige, bruke innboksen og gi fullmakter til andre. Åpningstider på telefon og chat er hverdager 08.00-15.30. Hvis du skriver til oss svarer vi vanligvis innen en virkedag.`})})]})},B.__docgenInfo={description:``,methods:[],displayName:`Service`},V=[`Service`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => {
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
}`,...B.parameters?.docs?.source}}}})))()}H();export{B as Service,V as __namedExportsOrder,z as default};
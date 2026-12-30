import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,Ft as r,It as i,n as a,on as o,r as s}from"./iframe-DOKdghws.js";import{n as c,t as l}from"./Bookmark-B7Gc7-49.js";import{n as u,t as d}from"./useInbox-ZterZO74.js";import{n as f,t as p}from"./DialogContact-B6YnjoYW.js";import{n as m,t as h}from"./Typography-C2iqQGsh.js";import{n as g,t as _}from"./Heading-CnKffSVk.js";import{n as v,t as y}from"./DialogList-DQ8v57sX.js";import{n as b,t as x}from"./Layout-DPJ_nd9F.js";import{n as S,t as C}from"./Pagination-DeWHLIyr.js";import{n as w,t as T}from"./Toolbar-BkKOjE8C.js";import{n as E,t as D}from"./PageBase-BeiHCcS9.js";var O,k,A;function j(){return(j=t((()=>{O=e(n()),r(),k=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n},A=(0,O.forwardRef)((e,t)=>{var{title:n,titleId:r}=e,a=k(e,[`title`,`titleId`]);let o=i();return o=n?r||`title-`+o:void 0,O.createElement(`svg`,Object.assign({xmlns:`http://www.w3.org/2000/svg`,width:`1em`,height:`1em`,fill:`none`,viewBox:`0 0 24 24`,focusable:!1,role:`img`,ref:t,"aria-labelledby":o},a),n?O.createElement(`title`,{id:o},n):null,O.createElement(`path`,{fill:`currentColor`,fillRule:`evenodd`,d:`M6.25 5c0-.966.784-1.75 1.75-1.75h8c.966 0 1.75.784 1.75 1.75v15a.75.75 0 0 1-1.28.53L12 16.06l-4.47 4.47A.75.75 0 0 1 6.25 20z`,clipRule:`evenodd`}))})})))()}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=t((()=>{s(),f(),v(),g(),b(),E(),S(),w(),m(),j(),c(),M=n(),d(),N=o(),P={title:`Inbox/InboxPage`,parameters:{layout:`fullscreen`,docs:{source:{type:`code`}}},args:{}},F=({defaultAccountId:e=`user`,companyCount:t,pageId:n=`inbox`,description:r,controls:i,children:a})=>{let{layout:o,toolbar:s,results:c,dialog:l,pageTitle:d}=u({defaultAccountId:e,companyCount:t,pageId:n}),f=c?.items?.map(e=>({...e,sentCount:0,receivedCount:0,archivedAt:e?.archived&&`2026-04-20T14:12:20+02:00`,archivedAtLabel:e?.archived&&`Arkivert`,trashedAt:e?.trashed&&`2026-04-20T14:12:20+02:00`,trashedAtLabel:e?.trashed&&`Papirkurv`}));return(0,N.jsx)(x,{...o,children:l?(0,N.jsx)(p,{...l,activityLog:{onClick:()=>alert(`Aktivitetslogg`),label:`Aktivitetslogg`}}):(0,N.jsxs)(D,{children:[d&&(0,N.jsx)(_,{size:`xl`,as:`h1`,children:d}),s&&(0,N.jsx)(T,{...s,children:i}),a||c&&(0,N.jsx)(y,{description:r,items:f,groups:c?.groups})]})})},I=()=>(0,N.jsx)(F,{children:(0,N.jsx)(h,{variant:`subtle`,size:`sm`,children:(0,N.jsx)(`p`,{children:`Du har ingen meldinger i innboksen.`})})}),L=()=>(0,N.jsx)(F,{pageId:`drafts`,description:`Her finner du utkast til skjemaer du har startet på.`}),R=()=>(0,N.jsx)(F,{pageId:`sent`,description:`Her finner du skjemaer du har sendt.`}),z=()=>(0,N.jsx)(F,{pageId:`archive`,description:`Her finner du det du har lagt i arkivet.`}),B=()=>(0,N.jsx)(F,{pageId:`trash`,description:`Her finner du det du har lagt i papirkurven.`}),V=()=>(0,N.jsx)(F,{defaultAccountId:`all-companies`,companyCount:975}),H=()=>(0,N.jsx)(F,{defaultAccountId:`all-companies`,companyCount:975,children:(0,N.jsxs)(h,{size:`sm`,variant:`subtle`,children:[(0,N.jsx)(`p`,{children:`Velg inntil 100 enheter eller velg side for å se innholdet:`}),(0,N.jsxs)(`ul`,{children:[(0,N.jsxs)(`li`,{children:[(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Side 1`}),` – `,(0,N.jsxs)(`a`,{href:`/?path=/story/inbox-inboxpage--all-companies-page`,children:[(0,N.jsx)(`strong`,{children:`Alfa Inc`}),` – `,(0,N.jsx)(`strong`,{children:`Bergen Bar`})]})]}),(0,N.jsxs)(`li`,{children:[(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Side 2`}),` – `,(0,N.jsxs)(`a`,{href:`/?path=/story/inbox-inboxpage--all-companies-page`,children:[(0,N.jsx)(`strong`,{children:`Børs cafe`}),` – `,(0,N.jsx)(`strong`,{children:`Eplehagen restaurant`})]})]}),(0,N.jsxs)(`li`,{children:[(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Side 3`}),` – `,(0,N.jsxs)(`a`,{href:`/?path=/story/inbox-inboxpage--all-companies-page`,children:[(0,N.jsx)(`strong`,{children:`Fisketorget`}),` – `,(0,N.jsx)(`strong`,{children:`Grand hotell`})]})]}),(0,N.jsxs)(`li`,{children:[(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Side 4`}),` – `,(0,N.jsxs)(`a`,{href:`/?path=/story/inbox-inboxpage--all-companies-page`,children:[(0,N.jsx)(`strong`,{children:`Hotel Norge`}),` – `,(0,N.jsx)(`strong`,{children:`Zebra Pub`})]})]})]})]})}),U=()=>(0,N.jsx)(F,{companyCount:975,defaultAccountId:`all-companies`,description:(0,N.jsxs)(`p`,{children:[(0,N.jsx)(C,{"aria-label":`Velg side`,prev:{label:`Forrige`,"aria-label":`Forrige`},next:{label:`Neste`,"aria-label":`Neste`},items:[{id:`1`,label:`1`,"aria-label":`Side 1`},{id:`2`,label:`2`,"aria-label":`Side 2`,selected:!0},{hidden:!0},{id:`9`,"aria-label":`Side 9`,label:`9`},{id:`10`,"aria-label":`Side 10`,label:`10`}],size:`mini`}),` – `,(0,N.jsx)(`strong`,{children:`Fisketorget`}),` til `,(0,N.jsx)(`strong`,{children:`Grand hotell`})]})}),W=({pageId:e=`inbox`,title:t,hightlightWords:n,description:r=(0,N.jsxs)(`p`,{children:[`Begrens søket til`,` `,(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Innboks`}),` `,(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Arkiv`}),` `,`eller`,` `,(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Papirkurv`})]}),query:i,children:o})=>{let{layout:s,toolbar:c,results:d,dialog:f}=u({pageId:e,query:i}),m=d?.items?.map(e=>({...e,groupId:`search`})),[h,g]=(0,M.useState)(!1),v=()=>(0,N.jsxs)(a,{size:`xs`,variant:`ghost`,onClick:()=>g(!h),children:[h?(0,N.jsx)(A,{}):(0,N.jsx)(l,{}),(0,N.jsx)(`span`,{children:h?`Lagret`:`Lagre`})]}),b=i?.q?[i.q]:void 0;return(0,N.jsx)(x,{...s,children:f?(0,N.jsx)(p,{...f,activityLog:{onClick:()=>alert(`Aktivitetslogg`),label:`Aktivitetslogg`}}):(0,N.jsxs)(D,{children:[(0,N.jsx)(_,{as:`h1`,size:`xl`,children:`Innboks`}),c&&(0,N.jsx)(T,{...c,children:(0,N.jsx)(v,{})}),o||d&&(0,N.jsx)(y,{title:t,description:r,items:m,groups:d?.groups,highlightWords:n??b})]})})},G=()=>(0,N.jsx)(W,{pageId:`inbox`,title:`5 treff i innboks`,query:{folder:[`inbox`],q:`støtte godkjent`},hightlightWords:[`støtte`,`godkjent`],description:(0,N.jsxs)(`p`,{children:[`Utvid søket til`,` `,(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Alle mapper`})]})}),K=()=>(0,N.jsx)(W,{pageId:`archive`,title:`1 treff i arkiv`,query:{folder:[`archive`]},description:(0,N.jsxs)(`p`,{children:[`Utvid søket til`,` `,(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Alle mapper`})]})}),q=()=>(0,N.jsx)(W,{pageId:`trash`,title:`1 treff i papirkurv`,query:{folder:[`trash`]},description:(0,N.jsxs)(`p`,{children:[`Utvid søket til`,` `,(0,N.jsx)(a,{variant:`tinted`,size:`mini`,children:`Alle mapper`})]})}),J=()=>(0,N.jsx)(W,{title:`Ingen treff`,query:{q:`Lorem ipsum `},description:(0,N.jsx)(`p`,{children:(0,N.jsx)(a,{variant:`outline`,size:`mini`,children:`Nullstill alt`})})}),F.__docgenInfo={description:``,methods:[],displayName:`Inbox`,props:{defaultAccountId:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'user'`,computed:!1}},companyCount:{required:!1,tsType:{name:`number`},description:``},pageId:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'inbox'`,computed:!1}},description:{required:!1,tsType:{name:`ReactNode`},description:``},controls:{required:!1,tsType:{name:`ReactNode`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``}}},I.__docgenInfo={description:``,methods:[],displayName:`InboxEmpty`},L.__docgenInfo={description:``,methods:[],displayName:`Drafts`},R.__docgenInfo={description:``,methods:[],displayName:`Sent`},z.__docgenInfo={description:``,methods:[],displayName:`Archive`},B.__docgenInfo={description:``,methods:[],displayName:`Trash`},V.__docgenInfo={description:``,methods:[],displayName:`AllCompanies`},H.__docgenInfo={description:``,methods:[],displayName:`AllCompaniesLimit`},U.__docgenInfo={description:``,methods:[],displayName:`AllCompaniesPage`},W.__docgenInfo={description:``,methods:[],displayName:`Search`,props:{pageId:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'inbox'`,computed:!1}},title:{required:!1,tsType:{name:`string`},description:``},description:{required:!1,tsType:{name:`ReactNode`},description:``,defaultValue:{value:`<p>
  Begrens søket til{' '}
  <Button variant="tinted" size="mini">
    Innboks
  </Button>{' '}
  <Button variant="tinted" size="mini">
    Arkiv
  </Button>{' '}
  eller{' '}
  <Button variant="tinted" size="mini">
    Papirkurv
  </Button>
</p>`,computed:!1}},query:{required:!1,tsType:{name:`UseInboxQuery`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},hightlightWords:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``}}},G.__docgenInfo={description:``,methods:[],displayName:`SearchInbox`},K.__docgenInfo={description:``,methods:[],displayName:`SearchArchive`},q.__docgenInfo={description:``,methods:[],displayName:`SearchTrash`},J.__docgenInfo={description:``,methods:[],displayName:`SearchEmpty`},Y=[`Inbox`,`InboxEmpty`,`Drafts`,`Sent`,`Archive`,`Trash`,`AllCompanies`,`AllCompaniesLimit`,`AllCompaniesPage`,`Search`,`SearchInbox`,`SearchArchive`,`SearchTrash`,`SearchEmpty`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`({
  defaultAccountId = 'user',
  companyCount,
  pageId = 'inbox',
  description,
  controls,
  children
}: {
  defaultAccountId?: string;
  companyCount?: number;
  pageId?: string;
  description?: ReactNode;
  controls?: ReactNode;
  children?: ReactNode;
}) => {
  const {
    layout,
    toolbar,
    results,
    dialog,
    pageTitle
  } = useInbox({
    defaultAccountId,
    companyCount,
    pageId
  });
  const items = results?.items?.map(item => {
    return {
      ...item,
      sentCount: 0,
      receivedCount: 0,
      archivedAt: item?.archived && '2026-04-20T14:12:20+02:00',
      archivedAtLabel: item?.archived && 'Arkivert',
      trashedAt: item?.trashed && '2026-04-20T14:12:20+02:00',
      trashedAtLabel: item?.trashed && 'Papirkurv'
    };
  });
  return <Layout {...layout}>
      {dialog ? <Dialog {...dialog} activityLog={{
      onClick: () => alert('Aktivitetslogg'),
      label: 'Aktivitetslogg'
    }} /> : <PageBase>
          {pageTitle && <Heading size="xl" as="h1">
              {pageTitle}
            </Heading>}
          {toolbar && <Toolbar {...toolbar}>{controls}</Toolbar>}
          {children || results && <DialogList description={description as DialogListProps['description']} items={items as DialogListProps['items']} groups={results?.groups} />}
        </PageBase>}
    </Layout>;
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`() => {
  return <Inbox>
      <Typography variant="subtle" size="sm">
        <p>Du har ingen meldinger i innboksen.</p>
      </Typography>
    </Inbox>;
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`() => {
  return <Inbox pageId="drafts" description="Her finner du utkast til skjemaer du har startet på." />;
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`() => {
  return <Inbox pageId="sent" description="Her finner du skjemaer du har sendt." />;
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => {
  return <Inbox pageId="archive" description="Her finner du det du har lagt i arkivet." />;
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => {
  return <Inbox pageId="trash" description="Her finner du det du har lagt i papirkurven." />;
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`() => {
  return <Inbox defaultAccountId="all-companies" companyCount={975} />;
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => {
  return <Inbox defaultAccountId="all-companies" companyCount={975}>
      <Typography size="sm" variant="subtle">
        <p>Velg inntil 100 enheter eller velg side for å se innholdet:</p>
        <ul>
          <li>
            <Button variant="tinted" size="mini">
              Side 1
            </Button>
            {' – '}
            <a href="/?path=/story/inbox-inboxpage--all-companies-page">
              <strong>Alfa Inc</strong>
              {' – '}
              <strong>Bergen Bar</strong>
            </a>
          </li>
          <li>
            <Button variant="tinted" size="mini">
              Side 2
            </Button>
            {' – '}
            <a href="/?path=/story/inbox-inboxpage--all-companies-page">
              <strong>Børs cafe</strong>
              {' – '}
              <strong>Eplehagen restaurant</strong>
            </a>
          </li>
          <li>
            <Button variant="tinted" size="mini">
              Side 3
            </Button>
            {' – '}
            <a href="/?path=/story/inbox-inboxpage--all-companies-page">
              <strong>Fisketorget</strong>
              {' – '}
              <strong>Grand hotell</strong>
            </a>
          </li>
          <li>
            <Button variant="tinted" size="mini">
              Side 4
            </Button>
            {' – '}
            <a href="/?path=/story/inbox-inboxpage--all-companies-page">
              <strong>Hotel Norge</strong>
              {' – '}
              <strong>Zebra Pub</strong>
            </a>
          </li>
        </ul>
      </Typography>
    </Inbox>;
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`() => {
  const pagination = {
    'aria-label': 'Velg side',
    prev: {
      label: 'Forrige',
      'aria-label': 'Forrige'
    },
    next: {
      label: 'Neste',
      'aria-label': 'Neste'
    },
    items: [{
      id: '1',
      label: '1',
      'aria-label': 'Side 1'
    }, {
      id: '2',
      label: '2',
      'aria-label': 'Side 2',
      selected: true
    }, {
      hidden: true
    }, {
      id: '9',
      'aria-label': 'Side 9',
      label: '9'
    }, {
      id: '10',
      'aria-label': 'Side 10',
      label: '10'
    }]
  };
  return <Inbox companyCount={975} defaultAccountId="all-companies" description={<p>
          <Pagination {...pagination} size="mini" />
          {' – '}
          <strong>Fisketorget</strong> til <strong>Grand hotell</strong>
        </p>} />;
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`({
  pageId = 'inbox',
  title,
  hightlightWords,
  description = <p>
      Begrens søket til{' '}
      <Button variant="tinted" size="mini">
        Innboks
      </Button>{' '}
      <Button variant="tinted" size="mini">
        Arkiv
      </Button>{' '}
      eller{' '}
      <Button variant="tinted" size="mini">
        Papirkurv
      </Button>
    </p>,
  query,
  children
}: {
  pageId?: string;
  title?: string;
  description?: ReactNode;
  query?: UseInboxQuery;
  children?: ReactNode;
  hightlightWords?: string[];
}) => {
  const {
    layout,
    toolbar,
    results,
    dialog
  } = useInbox({
    pageId,
    query
  });
  const items = results?.items?.map(item => ({
    ...item,
    groupId: 'search'
  }));
  const [bookmark, setBookmark] = useState(false);
  const Controls = () => <Button size="xs" variant="ghost" onClick={() => setBookmark(!bookmark)}>
      {bookmark ? <BookmarkFillIcon /> : <BookmarkIcon />}
      <span>{bookmark ? 'Lagret' : 'Lagre'}</span>
    </Button>;
  const defaultHighlightWords = query?.q ? [query.q] : undefined;
  return <Layout {...layout}>
      {dialog ? <Dialog {...dialog} activityLog={{
      onClick: () => alert('Aktivitetslogg'),
      label: 'Aktivitetslogg'
    }} /> : <PageBase>
          <Heading as="h1" size="xl">
            Innboks
          </Heading>
          {toolbar && <Toolbar {...toolbar}>
              <Controls />
            </Toolbar>}
          {children || results && <DialogList title={title} description={description as DialogListProps['description']} items={items as DialogListProps['items']} groups={results?.groups} highlightWords={hightlightWords ?? defaultHighlightWords} />}
        </PageBase>}
    </Layout>;
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`() => {
  return <Search pageId="inbox" title="5 treff i innboks" query={{
    folder: ['inbox'],
    q: 'støtte godkjent'
  }} hightlightWords={['støtte', 'godkjent']} description={<p>
          Utvid søket til{' '}
          <Button variant="tinted" size="mini">
            Alle mapper
          </Button>
        </p>} />;
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`() => {
  return <Search pageId="archive" title="1 treff i arkiv" query={{
    folder: ['archive']
  }} description={<p>
          Utvid søket til{' '}
          <Button variant="tinted" size="mini">
            Alle mapper
          </Button>
        </p>} />;
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`() => {
  return <Search pageId="trash" title="1 treff i papirkurv" query={{
    folder: ['trash']
  }} description={<p>
          Utvid søket til{' '}
          <Button variant="tinted" size="mini">
            Alle mapper
          </Button>
        </p>} />;
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`() => <Search title="Ingen treff" query={{
  q: 'Lorem ipsum '
}} description={<p>
        <Button variant="outline" size="mini">
          Nullstill alt
        </Button>
      </p>} />`,...J.parameters?.docs?.source}}}})))()}X();export{V as AllCompanies,H as AllCompaniesLimit,U as AllCompaniesPage,z as Archive,L as Drafts,F as Inbox,I as InboxEmpty,W as Search,K as SearchArchive,J as SearchEmpty,G as SearchInbox,q as SearchTrash,R as Sent,B as Trash,Y as __namedExportsOrder,P as default};
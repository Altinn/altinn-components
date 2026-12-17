var v=Object.defineProperty;var a=(r,o)=>v(r,"name",{value:o,configurable:!0});import{a8 as e,f as y}from"./iframe-NUgjkEfS.js";import{u as I,S as p}from"./useAdmin-8ZCpYDXW.js";import{D as l}from"./DashboardHeader-C1qBahWf.js";import{G as h}from"./Grid-PbnNemHB.js";import{I as P}from"./ItemMedia-Bgabe5ON.js";import{H as k}from"./Heading-d3RSuiX9.js";import{T as A}from"./Typography-CSSXHaNh.js";import{S as g}from"./Heart-CaJSd1aV.js";import{S as f}from"./Bell-Bo_TnSUq.js";import{S as u}from"./Cog-Y6sB9Ydq.js";import{u as D}from"./useSettings-RN4a_o48.js";import{P as b}from"./PageBase-BYmpm4Uu.js";import{a as H}from"./useAccountMenu-CFgyV6gC.js";import"./preload-helper-Cc2_yIPf.js";import"./useMenu-C7mSJ7lv.js";import"./SettingsItem-CHx4PTh4.js";import"./SettingsItemBase-HDY4S3EY.js";import"./ChevronUp-Dn08ugOT.js";import"./ChevronDown-CEg4yjmw.js";import"./ChevronRight-Cg1PahcP.js";import"./ItemBase-eE6nsNLC.js";import"./ItemLink-CUn1Oz7J.js";import"./ItemControls-B8MrLqtS.js";import"./Badge-DW7koyh7.js";import"./Tooltip-bKI3Umme.js";import"./SettingsModal-Ck9o2c-C.js";import"./ModalBody-CLsYMzVF.js";import"./Section-BHP2dbef.js";import"./Flex-DqLYSz6W.js";import"./Avatar-C8SwabH6.js";import"./AvatarGroup-hrZLGGEc.js";import"./ButtonGroup-BfDfW5XL.js";import"./ButtonLabel-CQWHvF7g.js";import"./Input-Cg0dN_Xx.js";import"./settlingsList.module-DvhJJNuI.js";import"./PersonGroup-p0yXYYOk.js";import"./Database-DdLmfBv4.js";import"./ClockDashed-D6tnqDWs.js";import"./localeSwitcher-BchSFRwE.js";import"./InboxFill--qUFturv.js";import"./PersonCircle-BhMFsPyQ.js";import"./MenuGrid-D_dz7j0g.js";import"./MagnifyingGlass-BC4jF4Uc.js";import"./Buildings2-DJouzgi2.js";import"./Bookmark-BtuCAKcH.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BQT9-s8T.js";import"./Trash-BldQHMtN.js";import"./useLayout-D7Tt1jIJ.js";import"./useLocale-JlLX36gl.js";import"./header-CeyVrWSz.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./useHighlightedText-ByNGSwkh.js";import"./Fieldset-Djp9ke__.js";import"./TextField-9ogVVyB0.js";import"./FieldBase-CzMX2mGZ.js";import"./Field-D7-sn36u.js";import"./Label-BJkq0EFz.js";import"./Switch-BlgXKCG5.js";import"./Paperplane-D8WHat7O.js";import"./Legend-DeQXhi6C.js";import"./Select-CPEYuZ4x.js";import"./Hashtag-erPTzC_y.js";import"./Files--Pl04XPJ.js";import"./TextareaField-BoFxjDYa.js";import"./ExternalLink-3kHZQSp7.js";import"./Globe-DyIrMOeX.js";import"./PadlockLocked-4rMV3wIf.js";import"./PersonRectangle-CX983dL0.js";import"./HardHat-DZH0g3mm.js";import"./Radio-6hAyWthj.js";import"./HeartFill-DJU-Qvdg.js";const S="_icon_112og_1",B={icon:S};function i({color:r,theme:o="tinted",icon:n,title:t,href:x,children:C,loading:c,className:j}){return e.jsxs(y,{"data-color":r,variant:o,className:j,children:[e.jsxs("header",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",rowGap:"1rem"},children:[n&&e.jsx(P,{loading:c,icon:n,className:B.icon}),e.jsx(k,{size:"lg",loading:c,children:x?e.jsx("a",{href:x,children:t}):t})]}),e.jsx(A,{size:"sm",loading:c,children:C})]})}a(i,"DashboardCard");i.__docgenInfo={description:"",methods:[],displayName:"DashboardCard",props:{color:{required:!1,tsType:{name:"union",raw:"'company' | 'person'",elements:[{name:"literal",value:"'company'"},{name:"literal",value:"'person'"}]},description:""},theme:{required:!1,tsType:{name:"union",raw:"'default' | 'tinted'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'tinted'"}]},description:"",defaultValue:{value:"'tinted'",computed:!1}},icon:{required:!1,tsType:{name:"ItemMediaProps['icon']",raw:"ItemMediaProps['icon']"},description:""},href:{required:!1,tsType:{name:"string"},description:""},title:{required:!1,tsType:{name:"ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""}}};const Ze={title:"Page/Dashboard/Dashboard",tags:["autodocs"],parameters:{},args:{}},s=a(()=>{const{currentAccount:r}=I({defaultAccountId:"diaspora"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="companyInfo");return e.jsxs(b,{color:"company",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"CompanyDashboard"),d=a(()=>{const{currentAccount:r}=I({defaultAccountId:"freyr"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"PersonDashboard"),m=a(()=>{const{defaultAccount:r}=H({}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name,description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-profile--accounts-page",icon:g,title:"Mine aktører",children:e.jsx("p",{children:"Mine aktører, favoritter og grupper."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--notifications",icon:f,title:"Mine varslinger",children:e.jsx("p",{children:"Mine varslingsadresser og varslinger per aktør."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--profile-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Kontaktinformasjon og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"UserDashboard");s.__docgenInfo={description:"",methods:[],displayName:"CompanyDashboard"};d.__docgenInfo={description:"",methods:[],displayName:"PersonDashboard"};m.__docgenInfo={description:"",methods:[],displayName:"UserDashboard"};const $e=["CompanyDashboard","PersonDashboard","UserDashboard"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAdmin({
    defaultAccountId: 'diaspora'
  });
  const {
    items
  } = useSettings({});
  const filteredItems = items?.filter(item => item.groupId === 'companyInfo');
  return <PageBase color="company">
      <DashboardHeader icon={currentAccount?.icon as DashboardHeaderProps['icon']} title={currentAccount?.name || 'Company'} description={currentAccount?.description} />

      <Grid cols={3}>
        <DashboardCard href="/iframe.html?id=demo-admin--users-page" icon={HeartIcon as DashboardCardProps['icon']} title="Brukere">
          <p>Hvem har tilgang til virksomheten?</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-admin--access-page" icon={BellIcon as DashboardCardProps['icon']} title="Tilganger">
          <p>Hvilke tilganger har virksomheten?</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-admin--settings-page" icon={CogIcon as DashboardCardProps['icon']} title="Innstillinger">
          <p>Varslinger og andre innstillinger.</p>
        </DashboardCard>
      </Grid>

      <SettingsList items={filteredItems} />
    </PageBase>;
}`,...s.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
  const {
    currentAccount
  } = useAdmin({
    defaultAccountId: 'freyr'
  });
  const {
    items
  } = useSettings({});
  const filteredItems = items?.filter(item => item.groupId === 'contact');
  return <PageBase color="person">
      <DashboardHeader icon={currentAccount?.icon as DashboardHeaderProps['icon']} title={currentAccount?.name || 'Company'} description={currentAccount?.description} />

      <Grid cols={3}>
        <DashboardCard href="/iframe.html?id=demo-admin--users-page" icon={HeartIcon as DashboardCardProps['icon']} title="Brukere">
          <p>Hvem har tilgang til virksomheten?</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-admin--access-page" icon={BellIcon as DashboardCardProps['icon']} title="Tilganger">
          <p>Hvilke tilganger har virksomheten?</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-admin--settings-page" icon={CogIcon as DashboardCardProps['icon']} title="Innstillinger">
          <p>Varslinger og andre innstillinger.</p>
        </DashboardCard>
      </Grid>

      <SettingsList items={filteredItems} />
    </PageBase>;
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    defaultAccount
  } = useAccounts({});
  const {
    items
  } = useSettings({});
  const filteredItems = items?.filter(item => item.groupId === 'contact');
  return <PageBase color="person">
      <DashboardHeader icon={defaultAccount?.icon as DashboardHeaderProps['icon']} title={defaultAccount?.name} description={defaultAccount?.description as DashboardHeaderProps['description']} />
      <Grid cols={3}>
        <DashboardCard href="/iframe.html?id=demo-profile--accounts-page" icon={HeartIcon as DashboardCardProps['icon']} title="Mine aktører">
          <p>Mine aktører, favoritter og grupper.</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-profile--notifications" icon={BellIcon as DashboardCardProps['icon']} title="Mine varslinger">
          <p>Mine varslingsadresser og varslinger per aktør.</p>
        </DashboardCard>
        <DashboardCard href="/iframe.html?id=demo-profile--profile-page" icon={CogIcon as DashboardCardProps['icon']} title="Innstillinger">
          <p>Kontaktinformasjon og andre innstillinger.</p>
        </DashboardCard>
      </Grid>
      <SettingsList items={filteredItems} />
    </PageBase>;
}`,...m.parameters?.docs?.source}}};export{s as CompanyDashboard,d as PersonDashboard,m as UserDashboard,$e as __namedExportsOrder,Ze as default};

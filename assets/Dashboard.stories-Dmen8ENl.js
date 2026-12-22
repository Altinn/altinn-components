var v=Object.defineProperty;var a=(r,o)=>v(r,"name",{value:o,configurable:!0});import{a8 as e,f as y}from"./iframe-CPORVPK8.js";import{u as I,S as p}from"./useAdmin-ivcTQ_Es.js";import{D as l}from"./DashboardHeader-BYYh6PZM.js";import{G as h}from"./Grid-DMfJybBM.js";import{I as P}from"./ItemMedia-QEOLLv-5.js";import{H as k}from"./Heading-BaVk7fgW.js";import{T as A}from"./Typography-Br8UBFzc.js";import{S as g}from"./Heart-5BA35BHV.js";import{S as f}from"./Bell-DRV3Dvb9.js";import{S as u}from"./Cog-BzSyBlnb.js";import{u as D}from"./useSettings-Cgoa5Bc-.js";import{P as b}from"./PageBase-4u5jdGX6.js";import{a as H}from"./useAccountMenu-DO_BC2Jm.js";import"./preload-helper-Cc2_yIPf.js";import"./useMenu-ClkFUWOv.js";import"./SettingsItem-kM86G5z0.js";import"./SettingsItemBase-CxqAyZRN.js";import"./ChevronUp-BZhjovCI.js";import"./ChevronDown-Dmo-TVIB.js";import"./ChevronRight-B3aTFaX6.js";import"./ItemBase-CpvaZRfu.js";import"./ItemLink-COH6PAN3.js";import"./ItemControls-B_hKk4pk.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./SettingsModal-oUlYjnUl.js";import"./ModalBody-Bgvm6HvE.js";import"./Section-BAGs8RBS.js";import"./Flex-DNtsvorA.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./ButtonGroup-B6VmL4b1.js";import"./ButtonLabel-DS0ysHOZ.js";import"./Input-TVY7jdwj.js";import"./settlingsList.module-DvhJJNuI.js";import"./PersonGroup-Di1lkGHv.js";import"./Database-BvWaQrnq.js";import"./ClockDashed-DgDBL9oJ.js";import"./localeSwitcher-DRMGqRF0.js";import"./InboxFill-CsSy5gDm.js";import"./PersonCircle-BWG58qie.js";import"./MenuGrid-DnzRra0M.js";import"./MagnifyingGlass-DYrOsvRO.js";import"./Buildings2-2MjPB9GA.js";import"./Bookmark-BW1hKknd.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CNBbeuRx.js";import"./Trash-BLT6MnZP.js";import"./useLayout-D1U7UymT.js";import"./useLocale-e4viW1Zl.js";import"./header-DT7vTRhT.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./useHighlightedText-DZMnP7Ga.js";import"./Fieldset-BSclMhUE.js";import"./TextField-OmHgPWh8.js";import"./FieldBase-BTuCbr1j.js";import"./Field-BNuI9Ygy.js";import"./Label-CbefJ57X.js";import"./Switch-D7QECCrZ.js";import"./Paperplane-DG9kS-aY.js";import"./Legend-CVRdGlbo.js";import"./Select-BOszoycw.js";import"./Hashtag-O4mL8_Te.js";import"./Files-CoQwKErT.js";import"./TextareaField-pJ9ptntR.js";import"./ExternalLink-DPdXQbFN.js";import"./Globe-Dy2D5JpD.js";import"./PadlockLocked-BfF6xzUG.js";import"./PersonRectangle-BvfogOFB.js";import"./HardHat-DZq2NkJd.js";import"./Radio-By7KoKmi.js";import"./HeartFill-BoY9R5fA.js";const S="_icon_112og_1",B={icon:S};function i({color:r,theme:o="tinted",icon:n,title:t,href:x,children:C,loading:c,className:j}){return e.jsxs(y,{"data-color":r,variant:o,className:j,children:[e.jsxs("header",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",rowGap:"1rem"},children:[n&&e.jsx(P,{loading:c,icon:n,className:B.icon}),e.jsx(k,{size:"lg",loading:c,children:x?e.jsx("a",{href:x,children:t}):t})]}),e.jsx(A,{size:"sm",loading:c,children:C})]})}a(i,"DashboardCard");i.__docgenInfo={description:"",methods:[],displayName:"DashboardCard",props:{color:{required:!1,tsType:{name:"union",raw:"'company' | 'person'",elements:[{name:"literal",value:"'company'"},{name:"literal",value:"'person'"}]},description:""},theme:{required:!1,tsType:{name:"union",raw:"'default' | 'tinted'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'tinted'"}]},description:"",defaultValue:{value:"'tinted'",computed:!1}},icon:{required:!1,tsType:{name:"ItemMediaProps['icon']",raw:"ItemMediaProps['icon']"},description:""},href:{required:!1,tsType:{name:"string"},description:""},title:{required:!1,tsType:{name:"ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""}}};const Ze={title:"Page/Dashboard/Dashboard",tags:["autodocs"],parameters:{},args:{}},s=a(()=>{const{currentAccount:r}=I({defaultAccountId:"diaspora"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="companyInfo");return e.jsxs(b,{color:"company",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"CompanyDashboard"),d=a(()=>{const{currentAccount:r}=I({defaultAccountId:"freyr"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"PersonDashboard"),m=a(()=>{const{defaultAccount:r}=H({}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name,description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-profile--accounts-page",icon:g,title:"Mine aktører",children:e.jsx("p",{children:"Mine aktører, favoritter og grupper."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--notifications",icon:f,title:"Mine varslinger",children:e.jsx("p",{children:"Mine varslingsadresser og varslinger per aktør."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--profile-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Kontaktinformasjon og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"UserDashboard");s.__docgenInfo={description:"",methods:[],displayName:"CompanyDashboard"};d.__docgenInfo={description:"",methods:[],displayName:"PersonDashboard"};m.__docgenInfo={description:"",methods:[],displayName:"UserDashboard"};const $e=["CompanyDashboard","PersonDashboard","UserDashboard"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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

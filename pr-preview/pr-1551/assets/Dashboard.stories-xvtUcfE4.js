var v=Object.defineProperty;var a=(r,o)=>v(r,"name",{value:o,configurable:!0});import{a8 as e,f as y}from"./iframe-JXjuslO6.js";import{u as I,S as p}from"./useAdmin-chkA76rM.js";import{D as l}from"./DashboardHeader-C0xqK2U6.js";import{G as h}from"./Grid-DO9JcD3y.js";import{I as P}from"./ItemMedia-DEvg5-Jn.js";import{H as k}from"./Heading-D3a_4i8V.js";import{T as A}from"./Typography-JGGV451W.js";import{S as g}from"./Heart-DROBoUpm.js";import{S as f}from"./Bell-CZSXRtEg.js";import{S as u}from"./Cog-CT1dmOEo.js";import{u as D}from"./useSettings-DELrQqQF.js";import{P as b}from"./PageBase-CsBmP37r.js";import{a as H}from"./useAccountMenu-CFP7Z2FD.js";import"./preload-helper-Cc2_yIPf.js";import"./useMenu-BMMDuDj9.js";import"./SettingsItem-D_l2UzRh.js";import"./SettingsItemBase-B6gRP1eE.js";import"./ChevronUp-CKJ6CasO.js";import"./ChevronDown-uEuwFtvR.js";import"./ChevronRight-DoLJ3KTI.js";import"./ItemBase-CAx6j_iz.js";import"./ItemLink-BGGle_zO.js";import"./ItemControls-DqFrv48F.js";import"./Badge-NuUoPkqU.js";import"./Tooltip-BgIsr9PA.js";import"./SettingsModal-ClQambk-.js";import"./ModalBody-G2QScI-h.js";import"./Section-BhxivztD.js";import"./Flex-C37N_O5k.js";import"./Avatar-C9p6tSQ6.js";import"./AvatarGroup-FW6nVCDc.js";import"./ButtonGroup-C94HiW8A.js";import"./ButtonLabel-y7CZm1Zn.js";import"./Input-DeNiUCHa.js";import"./settlingsList.module-DvhJJNuI.js";import"./PersonGroup-DcfhucdU.js";import"./Database-R7Zcsz6K.js";import"./ClockDashed-7syg_ZLi.js";import"./localeSwitcher-a7zKiJcG.js";import"./InboxFill-bMjWcETc.js";import"./PersonCircle-BcmGvCP5.js";import"./MenuGrid-ICqAEk_7.js";import"./MagnifyingGlass-DBle2dXn.js";import"./Buildings2-0YKYX0im.js";import"./Bookmark-D7_BBsvq.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-P4L_HFFX.js";import"./Trash-DXHPdOqO.js";import"./useLayout-k-7hmzBp.js";import"./useLocale-DGDmbnq0.js";import"./header-ChDB730D.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./useHighlightedText-D6WNaydW.js";import"./Fieldset-B6JZiTLU.js";import"./TextField-FHirz-Xn.js";import"./FieldBase-B5Q1vyIU.js";import"./Field-BDczon56.js";import"./Label-D-P0z4oY.js";import"./Switch-CuEPR-Qw.js";import"./Paperplane-BWIE_R-C.js";import"./Legend-D293Ui-8.js";import"./Select-DW4ar2gT.js";import"./Hashtag-Yt0_OvKy.js";import"./Files-BUIQXeLY.js";import"./TextareaField-BoWbiM0i.js";import"./ExternalLink-DgiPznwh.js";import"./Globe-BoW0p9EU.js";import"./PadlockLocked-DmwTLlbp.js";import"./PersonRectangle-BcT6ebkD.js";import"./HardHat-DU95xvi1.js";import"./Radio-CfiVKhev.js";import"./HeartFill-LcDeCpYq.js";const S="_icon_112og_1",B={icon:S};function i({color:r,theme:o="tinted",icon:n,title:t,href:x,children:C,loading:c,className:j}){return e.jsxs(y,{"data-color":r,variant:o,className:j,children:[e.jsxs("header",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",rowGap:"1rem"},children:[n&&e.jsx(P,{loading:c,icon:n,className:B.icon}),e.jsx(k,{size:"lg",loading:c,children:x?e.jsx("a",{href:x,children:t}):t})]}),e.jsx(A,{size:"sm",loading:c,children:C})]})}a(i,"DashboardCard");i.__docgenInfo={description:"",methods:[],displayName:"DashboardCard",props:{color:{required:!1,tsType:{name:"union",raw:"'company' | 'person'",elements:[{name:"literal",value:"'company'"},{name:"literal",value:"'person'"}]},description:""},theme:{required:!1,tsType:{name:"union",raw:"'default' | 'tinted'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'tinted'"}]},description:"",defaultValue:{value:"'tinted'",computed:!1}},icon:{required:!1,tsType:{name:"ItemMediaProps['icon']",raw:"ItemMediaProps['icon']"},description:""},href:{required:!1,tsType:{name:"string"},description:""},title:{required:!1,tsType:{name:"ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""}}};const Ze={title:"Page/Dashboard/Dashboard",tags:["autodocs"],parameters:{},args:{}},s=a(()=>{const{currentAccount:r}=I({defaultAccountId:"diaspora"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="companyInfo");return e.jsxs(b,{color:"company",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"CompanyDashboard"),d=a(()=>{const{currentAccount:r}=I({defaultAccountId:"freyr"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"PersonDashboard"),m=a(()=>{const{defaultAccount:r}=H({}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name,description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-profile--accounts-page",icon:g,title:"Mine aktører",children:e.jsx("p",{children:"Mine aktører, favoritter og grupper."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--notifications",icon:f,title:"Mine varslinger",children:e.jsx("p",{children:"Mine varslingsadresser og varslinger per aktør."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--profile-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Kontaktinformasjon og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"UserDashboard");s.__docgenInfo={description:"",methods:[],displayName:"CompanyDashboard"};d.__docgenInfo={description:"",methods:[],displayName:"PersonDashboard"};m.__docgenInfo={description:"",methods:[],displayName:"UserDashboard"};const $e=["CompanyDashboard","PersonDashboard","UserDashboard"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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

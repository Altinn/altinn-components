var v=Object.defineProperty;var a=(r,o)=>v(r,"name",{value:o,configurable:!0});import{a8 as e,f as y}from"./iframe-vf5ixicp.js";import{u as I,S as p}from"./useAdmin-C_Bc6z7v.js";import{D as l}from"./DashboardHeader-C4infcaw.js";import{G as h}from"./Grid-BCmE0OY-.js";import{I as P}from"./ItemMedia-D4LlQINp.js";import{H as k}from"./Heading-BHNG5YII.js";import{T as A}from"./Typography-BISKs74B.js";import{S as g}from"./Heart-De4T8hM_.js";import{S as f}from"./Bell-ChCRL-WJ.js";import{S as u}from"./Cog-5MhoDfeq.js";import{u as D}from"./useSettings-BnzC8muK.js";import{P as b}from"./PageBase-BpH0Ek2M.js";import{a as H}from"./useAccountMenu-BGCuC4WJ.js";import"./preload-helper-Cc2_yIPf.js";import"./useMenu-DOZ9EHkl.js";import"./SettingsItem-BFG-mu2X.js";import"./SettingsItemBase-CQCCnG2g.js";import"./ChevronUp-BJE1KEC0.js";import"./ChevronDown-B5QkuCoD.js";import"./ChevronRight-CkHSJA7N.js";import"./ItemBase-Dxpwrz6Q.js";import"./ItemLink-BecocPkl.js";import"./ItemControls-PrPzK3Yu.js";import"./Badge-CGwnorrt.js";import"./Tooltip-wLb_8Axd.js";import"./SettingsModal-C7fACyHY.js";import"./ModalBody-Ho9bcvkF.js";import"./Section-CR1yofhd.js";import"./Flex-0ngLpnct.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./ButtonGroup-DgKdrCLj.js";import"./ButtonLabel-BdoTVvvP.js";import"./Input-AoWP1lt3.js";import"./settlingsList.module-DvhJJNuI.js";import"./PersonGroup-DIrB8970.js";import"./Database-HFZYODYW.js";import"./ClockDashed-6ExzCDgR.js";import"./localeSwitcher-BH9FxVj7.js";import"./InboxFill-CYLfVKje.js";import"./PersonCircle-BCwyRNz8.js";import"./MenuGrid-lwMJt0Oe.js";import"./MagnifyingGlass-BVuRUbna.js";import"./Buildings2-B6uHNjH6.js";import"./Bookmark-BKTXAXP-.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DbcxdYNi.js";import"./Trash-CZDlYxMK.js";import"./useLayout-BVMCNhzS.js";import"./useLocale-D2x378Tp.js";import"./header-BWw4iBcx.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./useHighlightedText-C53LbO-a.js";import"./Fieldset-D-ShSgaS.js";import"./TextField-woNBTcnX.js";import"./FieldBase-DZXfv0yn.js";import"./Field-CWeGMxG4.js";import"./Label-B1ieeC55.js";import"./Switch-DUgiT9TY.js";import"./Paperplane-GEGMc6KH.js";import"./Legend-CYWWKeZz.js";import"./Select-BaY0sbah.js";import"./Hashtag-CcRmqNHI.js";import"./Files-vjZ08rzG.js";import"./TextareaField-e6ilHRJv.js";import"./ExternalLink-C6TFWn6u.js";import"./Globe-BpX0T04i.js";import"./PadlockLocked-1UmvKrg_.js";import"./PersonRectangle-C27H6_g-.js";import"./HardHat-DRHLQFo1.js";import"./Radio-DlGpNFcJ.js";import"./HeartFill-C9iBWGns.js";const S="_icon_112og_1",B={icon:S};function i({color:r,theme:o="tinted",icon:n,title:t,href:x,children:C,loading:c,className:j}){return e.jsxs(y,{"data-color":r,variant:o,className:j,children:[e.jsxs("header",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",rowGap:"1rem"},children:[n&&e.jsx(P,{loading:c,icon:n,className:B.icon}),e.jsx(k,{size:"lg",loading:c,children:x?e.jsx("a",{href:x,children:t}):t})]}),e.jsx(A,{size:"sm",loading:c,children:C})]})}a(i,"DashboardCard");i.__docgenInfo={description:"",methods:[],displayName:"DashboardCard",props:{color:{required:!1,tsType:{name:"union",raw:"'company' | 'person'",elements:[{name:"literal",value:"'company'"},{name:"literal",value:"'person'"}]},description:""},theme:{required:!1,tsType:{name:"union",raw:"'default' | 'tinted'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'tinted'"}]},description:"",defaultValue:{value:"'tinted'",computed:!1}},icon:{required:!1,tsType:{name:"ItemMediaProps['icon']",raw:"ItemMediaProps['icon']"},description:""},href:{required:!1,tsType:{name:"string"},description:""},title:{required:!1,tsType:{name:"ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""}}};const Ze={title:"Page/Dashboard/Dashboard",tags:["autodocs"],parameters:{},args:{}},s=a(()=>{const{currentAccount:r}=I({defaultAccountId:"diaspora"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="companyInfo");return e.jsxs(b,{color:"company",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"CompanyDashboard"),d=a(()=>{const{currentAccount:r}=I({defaultAccountId:"freyr"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"PersonDashboard"),m=a(()=>{const{defaultAccount:r}=H({}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name,description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-profile--accounts-page",icon:g,title:"Mine aktører",children:e.jsx("p",{children:"Mine aktører, favoritter og grupper."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--notifications",icon:f,title:"Mine varslinger",children:e.jsx("p",{children:"Mine varslingsadresser og varslinger per aktør."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--profile-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Kontaktinformasjon og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"UserDashboard");s.__docgenInfo={description:"",methods:[],displayName:"CompanyDashboard"};d.__docgenInfo={description:"",methods:[],displayName:"PersonDashboard"};m.__docgenInfo={description:"",methods:[],displayName:"UserDashboard"};const $e=["CompanyDashboard","PersonDashboard","UserDashboard"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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

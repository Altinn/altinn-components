var v=Object.defineProperty;var a=(r,o)=>v(r,"name",{value:o,configurable:!0});import{a8 as e,f as y}from"./iframe-CXSTY4GO.js";import{u as I,S as p}from"./useAdmin-BOImf1b9.js";import{D as l}from"./DashboardHeader-BxtK9rPz.js";import{G as h}from"./Grid-DJ7Yfx64.js";import{I as P}from"./ItemMedia-DZQpd6Zi.js";import{H as k}from"./Heading-J3v0ddBB.js";import{T as A}from"./Typography-Domm4JoP.js";import{S as g}from"./Heart-F2uQBcc_.js";import{S as f}from"./Bell-BncMgsOR.js";import{S as u}from"./Cog-QijcSZsA.js";import{u as D}from"./useSettings-DzcROFDP.js";import{P as b}from"./PageBase-DzXmY1ns.js";import{a as H}from"./useAccountMenu-C7eEr2p9.js";import"./preload-helper-Cc2_yIPf.js";import"./useMenu-BQEAYqG9.js";import"./SettingsItem-D0inTHYj.js";import"./SettingsItemBase-Bccl9S2r.js";import"./ChevronUp-DzEnaFut.js";import"./ChevronDown-D_S8fS_S.js";import"./ChevronRight-DNV60ifM.js";import"./ItemBase-CTxwLC9L.js";import"./ItemLink-V23lxbNF.js";import"./ItemControls-C-u8W0D8.js";import"./Badge-BUHgBHff.js";import"./Tooltip-jIhXyOsp.js";import"./SettingsModal-Di0sJQ00.js";import"./ModalBody-Bzhgt0oD.js";import"./Section-UjCOGCi1.js";import"./Flex-SE6cyl0R.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./ButtonGroup-D5c3OPgb.js";import"./ButtonLabel-Oikrs9cn.js";import"./Input-D70xpeYy.js";import"./settlingsList.module-DvhJJNuI.js";import"./PersonGroup-DcYismDj.js";import"./Database-DadbQaDT.js";import"./ClockDashed-CzUDmXmP.js";import"./localeSwitcher-C7Wf7_LH.js";import"./InboxFill-CPaJ9qpe.js";import"./PersonCircle-4oWarHjN.js";import"./MenuGrid-DY52ug9g.js";import"./MagnifyingGlass-FpbBNwO-.js";import"./Buildings2-CREFkXGd.js";import"./Bookmark-DX-54YbO.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DYnTIrWq.js";import"./Trash-_xrySjAw.js";import"./useLayout-E8rpb0gd.js";import"./useLocale-B-p8JSOh.js";import"./header-31Y1ut2Z.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./Fieldset-CP3pr826.js";import"./TextField-DpZZ7b5C.js";import"./FieldBase-CVemBh0X.js";import"./Field-CSEXIIXk.js";import"./Label-Dm5t9MNB.js";import"./Switch-BSHkAB2m.js";import"./Paperplane-CwDVBZxC.js";import"./Legend-DIhgGibh.js";import"./Select-CY6Szpvj.js";import"./Hashtag-BObcVMEq.js";import"./Files-C5ZPqimr.js";import"./TextareaField-Be_BAAG-.js";import"./ExternalLink-C_OkOoD_.js";import"./Globe-Dz230vgs.js";import"./PadlockLocked-DJDmLt49.js";import"./PersonRectangle-0twPlnl2.js";import"./HardHat-DxTickqh.js";import"./Radio-DmUpJTBj.js";import"./HeartFill-DaKoBgft.js";const S="_icon_112og_1",B={icon:S};function i({color:r,theme:o="tinted",icon:n,title:t,href:x,children:C,loading:c,className:j}){return e.jsxs(y,{"data-color":r,variant:o,className:j,children:[e.jsxs("header",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",rowGap:"1rem"},children:[n&&e.jsx(P,{loading:c,icon:n,className:B.icon}),e.jsx(k,{size:"lg",loading:c,children:x?e.jsx("a",{href:x,children:t}):t})]}),e.jsx(A,{size:"sm",loading:c,children:C})]})}a(i,"DashboardCard");i.__docgenInfo={description:"",methods:[],displayName:"DashboardCard",props:{color:{required:!1,tsType:{name:"union",raw:"'company' | 'person'",elements:[{name:"literal",value:"'company'"},{name:"literal",value:"'person'"}]},description:""},theme:{required:!1,tsType:{name:"union",raw:"'default' | 'tinted'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'tinted'"}]},description:"",defaultValue:{value:"'tinted'",computed:!1}},icon:{required:!1,tsType:{name:"ItemMediaProps['icon']",raw:"ItemMediaProps['icon']"},description:""},href:{required:!1,tsType:{name:"string"},description:""},title:{required:!1,tsType:{name:"ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""}}};const Ze={title:"Page/Dashboard/Dashboard",tags:["autodocs"],parameters:{},args:{}},s=a(()=>{const{currentAccount:r}=I({defaultAccountId:"diaspora"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="companyInfo");return e.jsxs(b,{color:"company",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"CompanyDashboard"),d=a(()=>{const{currentAccount:r}=I({defaultAccountId:"freyr"}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name||"Company",description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-admin--users-page",icon:g,title:"Brukere",children:e.jsx("p",{children:"Hvem har tilgang til virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--access-page",icon:f,title:"Tilganger",children:e.jsx("p",{children:"Hvilke tilganger har virksomheten?"})}),e.jsx(i,{href:"/iframe.html?id=demo-admin--settings-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Varslinger og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"PersonDashboard"),m=a(()=>{const{defaultAccount:r}=H({}),{items:o}=D({}),n=o?.filter(t=>t.groupId==="contact");return e.jsxs(b,{color:"person",children:[e.jsx(l,{icon:r?.icon,title:r?.name,description:r?.description}),e.jsxs(h,{cols:3,children:[e.jsx(i,{href:"/iframe.html?id=demo-profile--accounts-page",icon:g,title:"Mine aktører",children:e.jsx("p",{children:"Mine aktører, favoritter og grupper."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--notifications",icon:f,title:"Mine varslinger",children:e.jsx("p",{children:"Mine varslingsadresser og varslinger per aktør."})}),e.jsx(i,{href:"/iframe.html?id=demo-profile--profile-page",icon:u,title:"Innstillinger",children:e.jsx("p",{children:"Kontaktinformasjon og andre innstillinger."})})]}),e.jsx(p,{items:n})]})},"UserDashboard");s.__docgenInfo={description:"",methods:[],displayName:"CompanyDashboard"};d.__docgenInfo={description:"",methods:[],displayName:"PersonDashboard"};m.__docgenInfo={description:"",methods:[],displayName:"UserDashboard"};const $e=["CompanyDashboard","PersonDashboard","UserDashboard"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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

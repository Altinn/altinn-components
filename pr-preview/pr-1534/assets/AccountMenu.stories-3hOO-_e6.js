var y=Object.defineProperty;var c=(e,t)=>y(e,"name",{value:t,configurable:!0});import{a8 as o}from"./iframe-5yZXLsCU.js";import{A as i}from"./AccountMenu--tVeAyDX.js";import{a as M}from"./accountMenu-Bkkwt1bO.js";import{u}from"./useAccountMenu-DLcOizfs.js";import{d as a}from"./getAccount-B6DocGW1.js";import"./preload-helper-Cc2_yIPf.js";import"./SearchField-vNKW2N4-.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C1X3QZ4I.js";import"./MenuListItem-I9czK1bA.js";import"./MenuListDivider-rsWtrxQK.js";import"./MenuItem-C6shhSTl.js";import"./CheckboxUncheckedIcon-CVXZl9zj.js";import"./RadioUncheckedIcon-D8tTBzt1.js";import"./ItemMedia-Cdo595oZ.js";import"./Avatar-NMm3MqV9.js";import"./AvatarGroup-CQjVLjEX.js";import"./ItemLabel-BiPW6C0I.js";import"./Heading-Dn2N-Adq.js";import"./useHighlightedText-B44OQ3yR.js";import"./ItemControls-CKgypSVU.js";import"./Badge-DEzNzXo_.js";import"./Tooltip-gglAaqp1.js";import"./ChevronRight-C4lcAH7c.js";import"./FieldBase-CZgeNdkP.js";import"./Typography-biBoiuDU.js";import"./Field-BCofbOvq.js";import"./Label-C__9-rRv.js";import"./Input-DbnvT-KQ.js";import"./useMenu-HAaFAGy9.js";import"./InformationSquare-ZM1GPCpz.js";import"./HeartFill-BGVm6nPY.js";import"./Heart-Di3JBQZ2.js";const ee={title:"Account/AccountMenu",component:i,tags:["autodocs"],parameters:{},args:M},p=c(()=>{const{items:e,groups:t,search:s}=u({accounts:a?.map(n=>({...n,favourite:!1}))});return o.jsx(i,{search:s,groups:t,items:e})},"Default"),d=c(()=>{const{items:e,groups:t,search:s}=u({accounts:a?.filter(n=>n.type!=="group")});return o.jsx(i,{search:s,groups:t,items:e})},"WithFavourites"),l=c(()=>{const{items:e,groups:t,search:s}=u({accounts:a,includeGroups:!0});return o.jsx(i,{search:s,groups:t,items:e})},"WithGroups"),f=c(()=>{const{items:e,groups:t,search:s}=u({accounts:a,includeGroups:!0}),n=e?.filter(r=>r.id==="user"||r.id.startsWith("diaspora"))?.map(r=>({...r,controls:void 0})),m=n.find(r=>r.role==="company");return o.jsx(i,{search:s,groups:{...t,[m?.groupId||"company"]:{title:"Virksomheter"}},items:n})},"SingleCompany"),g=c(()=>{const{items:e,groups:t,search:s}=u({accounts:a,includeGroups:!0}),n=e?.filter(r=>r.id==="user"||r.id.startsWith("diaspora")||r.id.startsWith("sogndal"))?.map(r=>({...r,controls:void 0})),m=n.find(r=>r.role==="company");return o.jsx(i,{search:s,groups:{...t,[m?.groupId||"company"]:{title:"Virksomheter"}},items:n})},"TwoCompanies"),h=c(()=>{const{items:e,groups:t,search:s}=u({accounts:a});return o.jsx(o.Fragment,{children:e&&o.jsx(i,{search:s,groups:t,items:e,virtualized:!0})})},"VirtualizedMenu"),A=c(()=>{const{items:e,groups:t}=u({accounts:a}),s=c((n,m)=>!!n?.name?.toLowerCase().includes(m),"filterAccount");return o.jsx(o.Fragment,{children:o.jsx(i,{search:{name:"s",placeholder:"cusoasd"},groups:t,filterAccount:s,items:e,virtualized:!0})})},"CustomFilter");p.__docgenInfo={description:"",methods:[],displayName:"Default"};d.__docgenInfo={description:"",methods:[],displayName:"WithFavourites"};l.__docgenInfo={description:"",methods:[],displayName:"WithGroups"};f.__docgenInfo={description:"",methods:[],displayName:"SingleCompany"};g.__docgenInfo={description:"",methods:[],displayName:"TwoCompanies"};h.__docgenInfo={description:"",methods:[],displayName:"VirtualizedMenu"};A.__docgenInfo={description:"",methods:[],displayName:"CustomFilter"};const te=["Default","WithFavourites","WithGroups","SingleCompany","TwoCompanies","VirtualizedMenu","CustomFilter"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts?.map(item => {
      return {
        ...item,
        favourite: false
      };
    })
  });
  return <AccountMenu search={search} groups={groups} items={items} />;
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts?.filter(item => item.type !== 'group')
  });
  return <AccountMenu search={search} groups={groups} items={items} />;
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts,
    includeGroups: true
  });
  return <AccountMenu search={search} groups={groups} items={items} />;
}`,...l.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts,
    includeGroups: true
  });
  const filteredItems = items?.filter(item => item.id === 'user' || item.id.startsWith('diaspora'))?.map(item => {
    return {
      ...item,
      controls: undefined
    };
  });
  const firstCompany = filteredItems.find(item => item.role === 'company');
  return <AccountMenu search={search} groups={{
    ...groups,
    [firstCompany?.groupId || 'company']: {
      title: 'Virksomheter'
    }
  }} items={filteredItems} />;
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts,
    includeGroups: true
  });
  const filteredItems = items?.filter(item => item.id === 'user' || item.id.startsWith('diaspora') || item.id.startsWith('sogndal'))?.map(item => {
    return {
      ...item,
      controls: undefined
    };
  });
  const firstCompany = filteredItems.find(item => item.role === 'company');
  return <AccountMenu search={search} groups={{
    ...groups,
    [firstCompany?.groupId || 'company']: {
      title: 'Virksomheter'
    }
  }} items={filteredItems} />;
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups,
    search
  } = useAccountMenu({
    accounts: defaultAccounts
  });
  return <>{items && <AccountMenu search={search} groups={groups} items={items} virtualized={true} />}</>;
}`,...h.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => {
  const {
    items,
    groups
  } = useAccountMenu({
    accounts: defaultAccounts
  });
  const filterAccount = (item: AccountMenuItemProps, q: string) => {
    if (item?.name?.toLowerCase().includes(q)) {
      return true;
    }
    return false;
  };
  return <>
      <AccountMenu search={{
      name: 's',
      placeholder: 'cusoasd'
    }} groups={groups} filterAccount={filterAccount as AccountMenuProps['filterAccount']} items={items} virtualized={true} />
    </>;
}`,...A.parameters?.docs?.source}}};export{A as CustomFilter,p as Default,f as SingleCompany,g as TwoCompanies,h as VirtualizedMenu,d as WithFavourites,l as WithGroups,te as __namedExportsOrder,ee as default};

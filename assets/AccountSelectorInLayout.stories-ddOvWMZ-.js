var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-ECh6I65M.js";import{u as j,g as z}from"./accountDataFetchers-C1l4YlSd.js";import{a as C}from"./inboxMenu-CWtEKmhe.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-DUTZQqHo.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-B32pxloS.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-DUD-xI76.js";import{u as U}from"./useLayout-BQQKqftf.js";import{a as D}from"./useLocale-CSMDYHqS.js";import{F as E}from"./Flex-Bi05-Rf6.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-C0ADKRyu.js";import"./name-Dr5DH52l.js";import"./HeartFill-Cq4B7ucR.js";import"./InboxFill-Dnh1NSKH.js";import"./Plus-k1MPPpWE.js";import"./PersonGroup-DCCNsqLC.js";import"./Bookmark-CIcB3RxV.js";import"./Archive-D9nrJusy.js";import"./Trash-CqiiQaqC.js";import"./InformationSquare-x_Jk96M-.js";import"./localeSwitcher-BKCFPkxQ.js";import"./MenuGrid-DAngnliv.js";import"./MagnifyingGlass-Cb-jR0gY.js";import"./Buildings2-BajXO9B_.js";import"./Bell-DYTP1GV1.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-BPHuCWQt.js";import"./CookieBanner-Cp-_dQId.js";import"./Heading-lWNBrLrt.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./Typography-B5fIEvsu.js";import"./Link-v7aVlIGm.js";import"./Banner-CCt6FRoH.js";import"./GlobalHeader-CNtLQl3v.js";import"./GlobalAccountButton-BD87ubt0.js";import"./Avatar-Lpn5cNSv.js";import"./ChevronDown-XO8U9x7M.js";import"./Enter-Bfw42iaB.js";import"./GlobalMenuButton-DTMooA0e.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-eJcBkGmU.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./ChevronUp-DQmK1GAk.js";import"./Dropdown-BisUZhJB.js";import"./AccountSelector-DooWmuGS.js";import"./SearchField-qwcJV716.js";import"./MenuListItem-Bvt3xHGD.js";import"./MenuListDivider-Ds28Qy3C.js";import"./MenuItem-CKTrW2Xp.js";import"./CheckboxUncheckedIcon-l7DBa43o.js";import"./RadioUncheckedIcon-kDxYPAps.js";import"./ItemMedia-5BF0NOYS.js";import"./AvatarGroup-ROrb_UQN.js";import"./ItemLabel-B6_-4FO9.js";import"./ItemControls-CFTXq8QA.js";import"./ChevronRight-CJJwH2do.js";import"./FieldBase-B5WtmU8r.js";import"./Field-C7eCcFzP.js";import"./Label-B5mqGHVC.js";import"./Input-DOv10o5l.js";import"./useMenu-C6fE-NuO.js";import"./Switch-n60vmCfG.js";import"./AccountMenu-CE12UGWe.js";import"./GlobalMenu-D4kzLcrJ.js";import"./Checkmark-Db2eR7N5.js";import"./ArrowUndo-BVO1NfPB.js";import"./Globe-LXXpkIQE.js";import"./BreadcrumbsLink-BuNXWVtu.js";import"./ArrowRight-B-juwkjh.js";import"./Footer-CQkICZbm.js";import"./useAccountMenu-DEFVOgrp.js";const co={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
selector behaves alongside the header, sidebar and global menu. The same
cases are available as standalone-component stories under Layout/AccountSelector.`}}},args:{theme:"subtle",skipLink:_,header:I,footer:M,sidebar:{menu:C},children:t.jsxs(E,{align:"center",justify:"center",style:{border:"1px dashed",width:"100%",height:"100%",gap:5},children:["Content",t.jsx("a",{href:"https://altinn.no",children:"with a focusable item"})]}),color:"company",accountSelectionAsMain:void 0},argTypes:{color:{control:"select",options:["company","neutral","person"]},accountSelectionAsMain:{control:"select",options:[!0,!1,void 0]}}},p=o(({args:e,parties:s})=>{const a=U(e),m=D({accountId:"diaspora"}),g=R(s);return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...a,header:{...a.header,accountSelector:g,globalMenu:m},children:e.children})})},"AccountSelectorDemo"),n=o(e=>{const s=U(e),a=D({accountId:"diaspora"}),[m,g]=A.useState([]),[b,v]=A.useState(!1),[L,x]=A.useState(f),T=z(),F=j({partyListDTO:T,favoriteAccountUuids:m,onToggleFavorite:o(r=>{g(h=>h.includes(r)?h.filter(P=>P!==r):[...h,r])},"onToggleFavorite"),selfAccountUuid:f,currentAccountUuid:L,onSelectAccount:o(r=>{x(r)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:b,onShowDeletedUnitsChange:o(r=>{v(r)},"onShowDeletedUnitsChange")});return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...s,header:{...s.header,accountSelector:F,globalMenu:a},children:e.children})})},"UsingUseAccountHook"),c=o(e=>t.jsx(p,{args:e,parties:l(3)}),"ThreeAccounts"),i=o(e=>t.jsx(p,{args:e,parties:l(4,1)}),"FourAccountsOneDeleted"),u=o(e=>t.jsx(p,{args:e,parties:l(6,3)}),"SixAccountsThreeDeleted"),d=o(e=>t.jsx(p,{args:e,parties:l(10)}),"TenAccountsNoneDeleted"),io=["UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
  const layout = useLayout(args);
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });

  // Use the useAccountSelector hook to get account menu and loading state
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const [showDeletedAccounts, setShowDeletedAccounts] = useState(false); // Get actual value from user profile
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(SELF_PARTY_UUID);
  const authorizedParties = getAuthorizedPartiesData(); // Fetch your authorized parties data from external source
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid: SELF_PARTY_UUID,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    showDeletedUnits: showDeletedAccounts,
    onShowDeletedUnitsChange: (newValue: boolean) => {
      setShowDeletedAccounts(newValue);
    }
  });
  return <RootProvider languageCode="nb">
      <Layout {...args} {...layout} header={{
      ...layout.header,
      accountSelector: accountSelector,
      globalMenu: globalMenu
    }}>
        {args.children}
      </Layout>
    </RootProvider>;
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(3)} />",...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(4, 1)} />",...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(6, 3)} />",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(10)} />",...d.parameters?.docs?.source}}};export{i as FourAccountsOneDeleted,u as SixAccountsThreeDeleted,d as TenAccountsNoneDeleted,c as ThreeAccounts,n as UsingUseAccountHook,io as __namedExportsOrder,co as default};

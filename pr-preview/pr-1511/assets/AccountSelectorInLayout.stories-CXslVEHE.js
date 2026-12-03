var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-DE3weNsq.js";import{u as j,g as z}from"./accountDataFetchers-DQEbHYhB.js";import{a as C}from"./inboxMenu-B1kVyTQi.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-C8cnYqJp.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-BHUHhoCm.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-DAsIOzLl.js";import{u as U}from"./useLayout-S32HNyLK.js";import{a as D}from"./useLocale-o9Hf3VN5.js";import{F as E}from"./Flex-CkyGYmDm.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-BS8obDYG.js";import"./name-Dr5DH52l.js";import"./HeartFill-B_sXYP3D.js";import"./InboxFill-DlZ7FrYF.js";import"./Plus-Dt2DUbQi.js";import"./PersonCircle-CfQxzFbe.js";import"./Bookmark-D77739h9.js";import"./Archive-BOfXA3mZ.js";import"./Trash-DnMN0oUL.js";import"./InformationSquare-WRPWp7dH.js";import"./globalMenu-FAjMqqIl.js";import"./Buildings2-DTJtkzVY.js";import"./MenuGrid-D-gvcA9u.js";import"./MagnifyingGlass-C0zvfZgq.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-BDtIIdh4.js";import"./CookieBanner-D3wORu-v.js";import"./Heading-zLtUPi2J.js";import"./useHighlightedText-qT0c7sgl.js";import"./Typography-BkwdneDT.js";import"./Link-DRNSe2T4.js";import"./Banner-B03zitMT.js";import"./GlobalHeader-q-gJAIlN.js";import"./GlobalAccountButton-DYKN0BNt.js";import"./Avatar-uDpqu9cc.js";import"./ChevronDown-CvL1u-l_.js";import"./Enter-D1NPKwDU.js";import"./GlobalMenuButton-7EhX-Ndi.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-CjAMKKTM.js";import"./Badge-DY_rRxpo.js";import"./Tooltip-C7SBaYw0.js";import"./ChevronUp-C4UOaxRZ.js";import"./Dropdown-BprWOT_6.js";import"./AccountSelector-yqCpKYYH.js";import"./SearchField-Dg7isE39.js";import"./MenuListItem-V0OKf2R2.js";import"./MenuListDivider-0ula68mm.js";import"./MenuItem-CLWIbR5R.js";import"./CheckboxUncheckedIcon-Eu9Jlwmt.js";import"./RadioUncheckedIcon-CuJ_ctOw.js";import"./ItemMedia-S1C1-pF3.js";import"./AvatarGroup-BuRR-Dp6.js";import"./ItemLabel-Bbca2Ii_.js";import"./ItemControls-0DSDpvJA.js";import"./ChevronRight-CSIQk79Y.js";import"./FieldBase-DwH3rFVH.js";import"./Field-C7uxgCv-.js";import"./Label-DXLgP04D.js";import"./Input-fUqQbCkm.js";import"./useMenu-CVt8vmOd.js";import"./Switch-vL5xq_yz.js";import"./AccountMenu--KhY8ewH.js";import"./GlobalMenu-B3HqWE8V.js";import"./Checkmark-VIhMJz8h.js";import"./ArrowUndo-DuVZYU2l.js";import"./Globe-VfV8mpXE.js";import"./BreadcrumbsLink-D9jg5Nks.js";import"./ArrowRight--_M8on4Q.js";import"./Footer-I12P0J_g.js";import"./useAccountMenu-BRnydF2j.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
selector behaves alongside the header, sidebar and global menu. The same
cases are available as standalone-component stories under Layout/AccountSelector.`}}},args:{theme:"subtle",skipLink:_,header:I,footer:M,sidebar:{menu:C},children:t.jsxs(E,{align:"center",justify:"center",style:{border:"1px dashed",width:"100%",height:"100%",gap:5},children:["Content",t.jsx("a",{href:"https://altinn.no",children:"with a focusable item"})]}),color:"company",accountSelectionAsMain:void 0},argTypes:{color:{control:"select",options:["company","neutral","person"]},accountSelectionAsMain:{control:"select",options:[!0,!1,void 0]}}},p=o(({args:e,parties:s})=>{const a=U(e),m=D({accountId:"diaspora"}),g=R(s);return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...a,header:{...a.header,accountSelector:g,globalMenu:m},children:e.children})})},"AccountSelectorDemo"),n=o(e=>{const s=U(e),a=D({accountId:"diaspora"}),[m,g]=A.useState([]),[b,v]=A.useState(!1),[L,x]=A.useState(f),T=z(),F=j({partyListDTO:T,favoriteAccountUuids:m,onToggleFavorite:o(r=>{g(h=>h.includes(r)?h.filter(P=>P!==r):[...h,r])},"onToggleFavorite"),selfAccountUuid:f,currentAccountUuid:L,onSelectAccount:o(r=>{x(r)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:b,onShowDeletedUnitsChange:o(r=>{v(r)},"onShowDeletedUnitsChange")});return t.jsx(y,{languageCode:"nb",children:t.jsx(S,{...e,...s,header:{...s.header,accountSelector:F,globalMenu:a},children:e.children})})},"UsingUseAccountHook"),c=o(e=>t.jsx(p,{args:e,parties:l(3)}),"ThreeAccounts"),i=o(e=>t.jsx(p,{args:e,parties:l(4,1)}),"FourAccountsOneDeleted"),u=o(e=>t.jsx(p,{args:e,parties:l(6,3)}),"SixAccountsThreeDeleted"),d=o(e=>t.jsx(p,{args:e,parties:l(10)}),"TenAccountsNoneDeleted"),co=["UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: LayoutStoryArgs) => {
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
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(3)} />",...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(4, 1)} />",...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(6, 3)} />",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"(args: LayoutStoryArgs) => <AccountSelectorDemo args={args} parties={buildAuthorizedParties(10)} />",...d.parameters?.docs?.source}}};export{i as FourAccountsOneDeleted,u as SixAccountsThreeDeleted,d as TenAccountsNoneDeleted,c as ThreeAccounts,n as UsingUseAccountHook,co as __namedExportsOrder,no as default};

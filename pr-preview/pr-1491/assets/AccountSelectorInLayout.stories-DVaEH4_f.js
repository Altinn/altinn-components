var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-DZguErzD.js";import{u as j,g as z}from"./accountDataFetchers-AFCbZIXH.js";import{a as C}from"./inboxMenu-s_0Lr4lJ.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-CB8k5vlD.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-iVoTZD4Y.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-BTdn9FUz.js";import{u as U}from"./useLayout-DePmzV04.js";import{a as D}from"./useLocale-DWjE8bkk.js";import{F as E}from"./Flex-CIxbI3JB.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-B0z95R1z.js";import"./name-Dr5DH52l.js";import"./HeartFill-Dz0Czm81.js";import"./InboxFill-CnXus8C1.js";import"./Plus-BgYOBYLW.js";import"./PersonGroup-DJZI4KzF.js";import"./Bookmark-8Z6qqSH-.js";import"./Archive-CaC8jsQ6.js";import"./Trash-B1QQEmkd.js";import"./InformationSquare-IxslmsM5.js";import"./localeSwitcher-DV9qlJLx.js";import"./MenuGrid-CnjgOFa7.js";import"./MagnifyingGlass-DOsZ6vwN.js";import"./Buildings2-Y3veIlAc.js";import"./Bell-fp92NUCN.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-CgIDfFMo.js";import"./CookieBanner-BBYDJyA1.js";import"./Heading-CqOk9Q0G.js";import"./useHighlightedText-4Wp3wzqw.js";import"./Typography-BlvnJhEr.js";import"./Link-DP_ye8ek.js";import"./Banner-DRl-fgqS.js";import"./GlobalHeader-DVmmeLbF.js";import"./GlobalAccountButton-0EgSifLu.js";import"./Avatar-CTkGL9bv.js";import"./ChevronDown-CD729TmQ.js";import"./Enter-BLYaM1O-.js";import"./GlobalMenuButton-BKEDBSJy.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-DcBrbV37.js";import"./Badge-BX4fATgj.js";import"./Tooltip-Cn2i6NPo.js";import"./ChevronUp-DM4Y-uuK.js";import"./Dropdown-CB1VPJOx.js";import"./AccountSelector-Bc-REaDm.js";import"./SearchField-CxlhZqqG.js";import"./MenuListItem-Dy8yEOL1.js";import"./MenuListDivider-DcNMbKhB.js";import"./MenuItem-DCVIeuA8.js";import"./CheckboxUncheckedIcon-TvKRWumn.js";import"./RadioUncheckedIcon-CdicKaWz.js";import"./ItemMedia-DVKRXqIX.js";import"./AvatarGroup-mTr_Maj-.js";import"./ItemLabel-CpQFjx9b.js";import"./ItemControls-q_b_QMc2.js";import"./ChevronRight-33lnCqNV.js";import"./FieldBase-z1hWWkBS.js";import"./Field-DBn0narb.js";import"./Label-OeGlvs-L.js";import"./Input-DhDIWdtc.js";import"./useMenu-CcCwYheo.js";import"./Switch-Cs6OTGcE.js";import"./AccountMenu-C1yivdRC.js";import"./GlobalMenu-BhzNBHr8.js";import"./Checkmark-BzntYmD6.js";import"./ArrowUndo-B9VQW9Lt.js";import"./Globe-CKJBLM0D.js";import"./BreadcrumbsLink-DV0bGdsz.js";import"./ArrowRight-CCH0NMEO.js";import"./Footer-U6mxdNec.js";import"./useAccountMenu-CcpjXvDJ.js";const co={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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

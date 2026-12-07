var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-BNOeOh78.js";import{u as j,g as z}from"./accountDataFetchers-BmqBDLj_.js";import{a as C}from"./inboxMenu-CaMWrlu1.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-DbU6MXHE.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-D-lzEV2z.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-DHr9N3w9.js";import{u as U}from"./useLayout-UHkRtp7j.js";import{a as D}from"./useLocale-C3N3Z8dH.js";import{F as E}from"./Flex-CL8_e7DT.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-xfr2oU5D.js";import"./name-Dr5DH52l.js";import"./HeartFill-BuyqF7N7.js";import"./InboxFill-DdQzQf3V.js";import"./Plus-pL7jnNEo.js";import"./PersonCircle-D1N_Zkll.js";import"./Bookmark-iyvTLRn1.js";import"./Archive-CehpgkJt.js";import"./Trash-CHAUBo2s.js";import"./InformationSquare-Ca04FoCH.js";import"./globalMenu-CJVtaHYf.js";import"./Buildings2-CiElihRQ.js";import"./MenuGrid-BBaBRPnl.js";import"./MagnifyingGlass-B9ROce7O.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-CXMXoC49.js";import"./CookieBanner-fPIwNqD2.js";import"./Heading-BErIlZmX.js";import"./useHighlightedText-CsaUQIH0.js";import"./Typography-BLs5c8nR.js";import"./Link-D_6DCMDk.js";import"./Banner-DrR_pL8Q.js";import"./GlobalHeader-1fBySME6.js";import"./GlobalAccountButton-CqK6BwCi.js";import"./Avatar-BPO6N3F-.js";import"./ChevronDown-zL1wx2Nt.js";import"./Enter-C5WBQ_M6.js";import"./GlobalMenuButton-Cu7v_HvH.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-Bnu-_vmX.js";import"./Badge-hfPD6Vnd.js";import"./Tooltip-BlAwg2U9.js";import"./ChevronUp-CtUsy1Od.js";import"./Dropdown-CZ81h98v.js";import"./AccountSelector-CdVywCMg.js";import"./SearchField-BEiaQISt.js";import"./MenuListItem-Cff8NVPi.js";import"./MenuListDivider-D03-Eqs2.js";import"./MenuItem-DInoaT8d.js";import"./CheckboxUncheckedIcon-D-aCxmxL.js";import"./RadioUncheckedIcon-DHMxbvQQ.js";import"./ItemMedia-S1NQe1f5.js";import"./AvatarGroup-DNmjudL0.js";import"./ItemLabel-B7pdxep6.js";import"./ItemControls-Dx3dH7IQ.js";import"./ChevronRight-BCM_Z1ra.js";import"./FieldBase-BIsakKL-.js";import"./Field-CM0Dczib.js";import"./Label-CwC2S4wO.js";import"./Input-CSo2fHRf.js";import"./useMenu-Dl9kYrtG.js";import"./Switch-cLwQQ6no.js";import"./AccountMenu-eguA7SrS.js";import"./GlobalMenu-DUcvY2Qi.js";import"./Checkmark-D9ri0wos.js";import"./ArrowUndo-BorxTMM7.js";import"./Globe-M8GEbKVB.js";import"./BreadcrumbsLink-DxLcUjYY.js";import"./ArrowRight-BuQErtRv.js";import"./Footer-DWg7o9Sj.js";import"./useAccountMenu-DH_uDlvw.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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

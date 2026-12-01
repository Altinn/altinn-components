var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-gBb7SvVZ.js";import{u as j,g as z}from"./accountDataFetchers-lkfqcDCR.js";import{a as C}from"./inboxMenu-CfMSWT0x.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-oHn2lyWS.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-CYd9qTIt.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-BNpap94u.js";import{u as U}from"./useLayout-CzrY0CTT.js";import{a as D}from"./useLocale-C7WnHKkP.js";import{F as E}from"./Flex-KeFZ3m2G.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-C0DuHpd2.js";import"./name-Dr5DH52l.js";import"./HeartFill-BHbZjDK8.js";import"./InboxFill-CKog4CWt.js";import"./Plus-CZ6jhnDu.js";import"./PersonGroup-9Lf4Gtah.js";import"./Bookmark-BmDum9Vf.js";import"./Archive-Bf0F_KQi.js";import"./Trash-DxTpDjEn.js";import"./InformationSquare-BaYI_bPo.js";import"./localeSwitcher-CPOLw1Pe.js";import"./MenuGrid-eXFw3XMr.js";import"./MagnifyingGlass-B4hoj0if.js";import"./Buildings2-BmZ1f6YN.js";import"./Bell-D9qrkS7o.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-1Zgtb6K3.js";import"./CookieBanner-BTvlFwKf.js";import"./Heading-CfeHhzT8.js";import"./useHighlightedText-DVjhMGgU.js";import"./Typography-B6OxEua6.js";import"./Link-BCuj4Ug2.js";import"./Banner-OMunViy8.js";import"./GlobalHeader-Bx-phkY6.js";import"./GlobalAccountButton-Ds2epvWn.js";import"./Avatar-DVZOBGWt.js";import"./ChevronDown-QK6vfRyn.js";import"./Enter-DmkzDZov.js";import"./GlobalMenuButton-CkEOwGaX.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-CuC25vCH.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./ChevronUp-7sJYnfVX.js";import"./Dropdown-NvlEZ_2n.js";import"./AccountSelector-BHW2Pzmj.js";import"./SearchField-1aQcExU6.js";import"./MenuListItem-2DKjYMLC.js";import"./MenuListDivider-Dk2dgDOr.js";import"./MenuItem-DgPQbBHK.js";import"./CheckboxUncheckedIcon-Chd0qL4I.js";import"./RadioUncheckedIcon-BoMxDrIb.js";import"./ItemMedia-cuVCZBQu.js";import"./AvatarGroup-BcBZegHS.js";import"./ItemLabel-rX6TMdca.js";import"./ItemControls-CxBwRPmj.js";import"./ChevronRight-DBjTZtqt.js";import"./FieldBase-DH0e8zYg.js";import"./Field-Cir2Hjex.js";import"./Label-C14Hyjf1.js";import"./Input-Bi6jbGKN.js";import"./useMenu-CyKiI9VU.js";import"./Switch-CEF1wAqA.js";import"./AccountMenu-DLTeBm_C.js";import"./GlobalMenu-DBrgQdy6.js";import"./Checkmark-BjcpOpRd.js";import"./ArrowUndo-DvgaaQwF.js";import"./Globe-CReHKETE.js";import"./BreadcrumbsLink-AYbfNG8n.js";import"./ArrowRight-XzJ4z0tL.js";import"./Footer-BivAgHa3.js";import"./useAccountMenu-C82_JwhJ.js";const co={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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

var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-B8utoYo0.js";import{u as j,g as z}from"./accountDataFetchers-BHYj5DvI.js";import{a as C}from"./inboxMenu-C92oQWnd.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-2EG_cRmr.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-Dmc5Ftll.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-DjUq1J2d.js";import{u as U}from"./useLayout-DV8aNx45.js";import{a as D}from"./useLocale-CFlELEve.js";import{F as E}from"./Flex-BmmdMY4O.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-CXslUk8X.js";import"./name-Dr5DH52l.js";import"./HeartFill-BsehH2yY.js";import"./InboxFill-B_4z_s87.js";import"./Plus-u-ZHEW5t.js";import"./PersonCircle-Al7MM8ig.js";import"./Bookmark-BoEv4y-B.js";import"./Archive-BR4WnAj9.js";import"./Trash-BW51Y-sC.js";import"./InformationSquare-Dr9TtyBw.js";import"./globalMenu-ml6Sk76E.js";import"./Buildings2-CivdCMR-.js";import"./MenuGrid-Cekf-Soj.js";import"./MagnifyingGlass-CgNhSjdO.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-C9s3gmwl.js";import"./CookieBanner-D3ogR2d6.js";import"./Heading-Divs6mXS.js";import"./useHighlightedText-fDxSU65G.js";import"./Typography-BxPbgolM.js";import"./Link-D_9sRSt8.js";import"./Banner-k7Ja9stm.js";import"./GlobalHeader-DHtCjglQ.js";import"./GlobalAccountButton-DHz0LWDV.js";import"./Avatar-DXqPgzWI.js";import"./ChevronDown-CRfMudYP.js";import"./Enter-C5iWuB-n.js";import"./GlobalMenuButton-DD-4qn4U.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger--8sI_rok.js";import"./Badge-BsyWH5lJ.js";import"./Tooltip-CJoiVD-_.js";import"./ChevronUp-C5pPCkgu.js";import"./Dropdown-tmzFdUs8.js";import"./AccountSelector-DSUdQp_j.js";import"./SearchField-BObnmkmm.js";import"./MenuListItem-BZLPucXN.js";import"./MenuListDivider-DJbTL-6H.js";import"./MenuItem-CxNLObb1.js";import"./CheckboxUncheckedIcon-D0GSZFo7.js";import"./RadioUncheckedIcon-x6IafrMt.js";import"./ItemMedia-C56hfUO8.js";import"./AvatarGroup-aK2KD3X_.js";import"./ItemLabel-DY5evclM.js";import"./ItemControls-B_PbDs4h.js";import"./ChevronRight-ByVeCvUn.js";import"./FieldBase-mICxAFrZ.js";import"./Field-DbtwryVI.js";import"./Label-HdxKTN0T.js";import"./Input-B6uTckM8.js";import"./useMenu-O9pm3ooH.js";import"./Switch-BGm2peNJ.js";import"./AccountMenu-gUGgFaK_.js";import"./GlobalMenu-BNtd8FDG.js";import"./Checkmark-BQQzSGGl.js";import"./ArrowUndo-CMUUibaN.js";import"./Globe-DY5os9vi.js";import"./BreadcrumbsLink-C4BbW2LQ.js";import"./ArrowRight-DdyKIw1s.js";import"./Footer-BllJZ19V.js";import"./useAccountMenu-C27OPl1W.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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

var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-CiHmYoI-.js";import{u as j,g as z}from"./accountDataFetchers-C_czCD10.js";import{a as C}from"./inboxMenu-Cg-TWFQj.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-CWu26OsD.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-B4zoDm8O.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-Cm_r6HJs.js";import{u as U}from"./useLayout-1DWHJc0A.js";import{a as D}from"./useLocale-BkdnhSm6.js";import{F as E}from"./Flex-VrON0342.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-DiCeHgAh.js";import"./name-Dr5DH52l.js";import"./HeartFill-dPXHsqc7.js";import"./InboxFill-DTYK73uR.js";import"./Plus-B_wFutY8.js";import"./PersonCircle-BvbhLl9h.js";import"./Bookmark-DXAwOHcL.js";import"./Archive-BadLDZhV.js";import"./Trash-CCKdibWw.js";import"./InformationSquare-CiPvDF31.js";import"./globalMenu-BYf7ZpYT.js";import"./Buildings2-TyPGIL2G.js";import"./MenuGrid-BwawOI3R.js";import"./MagnifyingGlass-BesfE14W.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-B3zn5lzK.js";import"./CookieBanner--I6dy73W.js";import"./Heading-DYRub36O.js";import"./useHighlightedText-4vWhVa8Z.js";import"./Typography-BTKmjXku.js";import"./Link-DXYHeJDI.js";import"./Banner-CeQcxUFh.js";import"./GlobalHeader-DDX_g_3Y.js";import"./GlobalAccountButton-n2sHxL7j.js";import"./Avatar-KhiG13CX.js";import"./ChevronDown-GMPSc6id.js";import"./Enter-DfEnkU24.js";import"./GlobalMenuButton-D9nhN-ES.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-DkManzmv.js";import"./Badge-CQtLM7vh.js";import"./Tooltip-DNmEeJbJ.js";import"./ChevronUp-Bx6SDRh9.js";import"./Dropdown-BBNDO683.js";import"./AccountSelector-BAJmHmcq.js";import"./SearchField-D5KseqGS.js";import"./MenuListItem-Drx4gAY3.js";import"./MenuListDivider-m0rPi5NK.js";import"./MenuItem-CgY217iL.js";import"./CheckboxUncheckedIcon-Mgn6vUqB.js";import"./RadioUncheckedIcon-BapdU1av.js";import"./ItemMedia-DtCvslV5.js";import"./AvatarGroup-eSCLu2zl.js";import"./ItemLabel-B19BTGbE.js";import"./ItemControls-CNQf8Qi2.js";import"./ChevronRight-DWDNQwlq.js";import"./FieldBase-CWeY4oDD.js";import"./Field-CQjlT9YQ.js";import"./Label-MUaBUHka.js";import"./Input-D0xCS8Lu.js";import"./useMenu-Bra1UXap.js";import"./Switch-D9UpTGa3.js";import"./AccountMenu-DR7Lg18j.js";import"./GlobalMenu-DdsDXu74.js";import"./Checkmark-BlY3Gpw6.js";import"./ArrowUndo-0gT9DLjg.js";import"./Globe-usik3iep.js";import"./BreadcrumbsLink-CB9g26WF.js";import"./ArrowRight-CBWkGvdX.js";import"./Footer-Bbua07d-.js";import"./useAccountMenu-DVmFypZT.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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

var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-C0g3yyJY.js";import{u as j,g as z}from"./accountDataFetchers-DlR0ClTJ.js";import{a as C}from"./inboxMenu-CbS19TIV.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-O0Hp1LR-.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-DvOrl3YF.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-DMaLyI1j.js";import{u as U}from"./useLayout-B6zvb939.js";import{a as D}from"./useLocale-CK7KH67-.js";import{F as E}from"./Flex-4fr_bvzq.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-indukYTH.js";import"./name-Dr5DH52l.js";import"./HeartFill-CDomjiER.js";import"./InboxFill-BBuYHThB.js";import"./Plus-p0qkybVb.js";import"./PersonCircle-Ce-0A8MJ.js";import"./Bookmark-tAM6gocq.js";import"./Archive-BOn5OZvx.js";import"./Trash--TM542JE.js";import"./InformationSquare-D6bptfw_.js";import"./globalMenu-Bkcly1w9.js";import"./Buildings2-BAeTM7ex.js";import"./MenuGrid-BGEFYftv.js";import"./MagnifyingGlass-CznzZg91.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-BJj-41cR.js";import"./CookieBanner-D2sEmC8A.js";import"./Heading-EmJHD7KZ.js";import"./useHighlightedText-DmV_LBN0.js";import"./Typography-CRCUaZsp.js";import"./Link-B_gpUf3J.js";import"./Banner-BtZurhDH.js";import"./GlobalHeader-Cmq-_rJG.js";import"./GlobalAccountButton-i-7h_1IT.js";import"./Avatar-BZj6OKCf.js";import"./ChevronDown-CfHysUkm.js";import"./Enter-DPKo7E9J.js";import"./GlobalMenuButton-CfOQb8NS.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-Qo_Qcf1W.js";import"./Badge-t2XuBl6-.js";import"./Tooltip-BdLfWnHT.js";import"./ChevronUp-phTNh0VM.js";import"./Dropdown-CZPNtmfq.js";import"./AccountSelector-Ch3DY-OH.js";import"./SearchField-C1H6kYAq.js";import"./MenuListItem-DMIJgrAb.js";import"./MenuListDivider-xz8nhWVl.js";import"./MenuItem-DWCLT24n.js";import"./CheckboxUncheckedIcon-CFMrPv7l.js";import"./RadioUncheckedIcon-DLJrNRsI.js";import"./ItemMedia-y-JI1NF9.js";import"./AvatarGroup-CQRpyszK.js";import"./ItemLabel-ClCtqWpm.js";import"./ItemControls-Cy_VZib6.js";import"./ChevronRight-C5zDYvyu.js";import"./FieldBase-DkPK7AH-.js";import"./Field-D3WaWWNI.js";import"./Label-CsI_ug-H.js";import"./Input-B-hdicoe.js";import"./useMenu-JEcjqG4d.js";import"./Switch-riAAWKpM.js";import"./AccountMenu-C2xBjoHK.js";import"./GlobalMenu-BlDmBp0r.js";import"./Checkmark-BrBcdidS.js";import"./ArrowUndo-BGvWqM_h.js";import"./Globe-BHuAinYk.js";import"./BreadcrumbsLink-Dh79TffF.js";import"./ArrowRight-CtQGU4Rw.js";import"./Footer-Exagqiqb.js";import"./useAccountMenu-BJ_dP1gH.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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

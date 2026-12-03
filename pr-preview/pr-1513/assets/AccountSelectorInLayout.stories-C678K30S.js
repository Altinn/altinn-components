var w=Object.defineProperty;var o=(e,s)=>w(e,"name",{value:s,configurable:!0});import{a7 as t,aa as A,x as y}from"./iframe-DIxE6sJN.js";import{u as j,g as z}from"./accountDataFetchers-BamjA_l3.js";import{a as C}from"./inboxMenu-DGbgJZCY.js";import{f as M}from"./footer-w2jkxXbY.js";import{h as I}from"./header-CA8JB2_Z.js";import{s as _}from"./skipLink-a-xnxnVi.js";import{L as S}from"./Layout-DHoznlcS.js";import{b as l,S as f,u as R}from"./useAccountSelectorDemo-a7XBhiSs.js";import{u as U}from"./useLayout-CT5HAVLY.js";import{a as D}from"./useLocale-BJ3DONri.js";import{F as E}from"./Flex-B6lWoUZd.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-CdH-T5yx.js";import"./name-Dr5DH52l.js";import"./HeartFill-Dc_5Hyi7.js";import"./InboxFill-BjoP5SHb.js";import"./Plus-DMXURPUI.js";import"./PersonCircle-CFJxMeWa.js";import"./Bookmark-BYLYMVBd.js";import"./Archive-vBDCQKiN.js";import"./Trash-50ADY9LI.js";import"./InformationSquare-hgd4KLcH.js";import"./globalMenu-BqMnasj9.js";import"./Buildings2-DpmTEjct.js";import"./MenuGrid-CNlsgRCV.js";import"./MagnifyingGlass-B6lLl18c.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./SkipLink-BdzOiqKe.js";import"./CookieBanner-C9W3g5Ip.js";import"./Heading-JPO-6hug.js";import"./useHighlightedText-CHerhJRE.js";import"./Typography-noJrwSoq.js";import"./Link-Dxo2XmWe.js";import"./Banner-Cz0l0Js8.js";import"./GlobalHeader-Dwu9y8rF.js";import"./GlobalAccountButton-DRVmPclO.js";import"./Avatar-C4R2Z1OO.js";import"./ChevronDown-B0FZ88-g.js";import"./Enter-mWK2DrqP.js";import"./GlobalMenuButton-Bvw0H3Ps.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-CQJdYaSF.js";import"./Badge-ZlMn5j51.js";import"./Tooltip-B3sX1IdE.js";import"./ChevronUp-4A_vqTBa.js";import"./Dropdown-CsdWNmun.js";import"./AccountSelector-BMod_trz.js";import"./SearchField-CxfZ9jBc.js";import"./MenuListItem-KtEBAQWS.js";import"./MenuListDivider-D4X4aEwM.js";import"./MenuItem-XDy4eHAx.js";import"./CheckboxUncheckedIcon-CjIw9U-3.js";import"./RadioUncheckedIcon-DQrXauJv.js";import"./ItemMedia-PeuHYno7.js";import"./AvatarGroup-BZNX09N3.js";import"./ItemLabel-Nes8ktrT.js";import"./ItemControls-D0tQSuZO.js";import"./ChevronRight-qfI7vi8E.js";import"./FieldBase-CiIjOp4M.js";import"./Field-DniVPZ1n.js";import"./Label-CbZA5dIm.js";import"./Input-G8XgHgRJ.js";import"./useMenu-C2hva4q5.js";import"./Switch-6JegDBfI.js";import"./AccountMenu-CyUSGtIo.js";import"./GlobalMenu-CKEj37ED.js";import"./Checkmark-CWn922Yx.js";import"./ArrowUndo-B3LJqClj.js";import"./Globe-D0ROy911.js";import"./BreadcrumbsLink-B1NKlh9l.js";import"./ArrowRight-BhHizxF4.js";import"./Footer-B9cFO1HB.js";import"./useAccountMenu-BMeU_qgY.js";const no={title:"Layout/AccountSelector/In Layout",component:S,parameters:{layout:"fullscreen",docs:{description:{component:`AccountSelector demos rendered inside a full Layout, so you can see how the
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

var G=Object.defineProperty;var r=(t,u)=>G(t,"name",{value:u,configurable:!0});import{a7 as a,x as g,aa as A}from"./iframe-C46QQvZW.js";import{G as d}from"./GlobalHeader-DW-FZJ60.js";import{u as v}from"./useGlobalHeader-DCwuqEYc.js";import{u as I,a as E,g as M}from"./accountDataFetchers-CqClLecZ.js";import{h as D}from"./header-C4VvyhIs.js";import{a as L}from"./useLocale-CInP5OIn.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-i5Kf3Izq.js";import"./GlobalAccountButton-Dtp0xOY2.js";import"./Avatar-Db2ed2uU.js";import"./ChevronDown-CqkHxWPV.js";import"./Enter-BuBOl-3t.js";import"./GlobalMenuButton-DV4uSz-o.js";import"./commonTexts-BUARaScG.js";import"./MenuHamburger-Du3Par1p.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./ChevronUp-CRgr8MA5.js";import"./Dropdown-N7SOoGhZ.js";import"./AccountSelector-Ca_-JwlI.js";import"./SearchField-ChcqUgz-.js";import"./MagnifyingGlass-DDNGxOIZ.js";import"./MenuListItem-HZo4-9tQ.js";import"./MenuListDivider-DD849hWs.js";import"./MenuItem-BbhjaW6_.js";import"./CheckboxUncheckedIcon-6PpIzf7z.js";import"./RadioUncheckedIcon-DQsB3Wmm.js";import"./ItemMedia-CYdVPzO3.js";import"./AvatarGroup-B4ld7SaB.js";import"./ItemLabel-flXe__Nc.js";import"./Heading-DfsSFnmA.js";import"./useHighlightedText-DWZLfV81.js";import"./ItemControls-BtLX3MUI.js";import"./ChevronRight-q1S9DEAI.js";import"./FieldBase-4mwEUztj.js";import"./Typography-DH91-W4s.js";import"./Field-BlB_EjT-.js";import"./Label-Ck_yDBKf.js";import"./Input-BCVIyxsJ.js";import"./useMenu-B8w0UiGS.js";import"./InformationSquare-DqNocXis.js";import"./Switch-PT0K6du0.js";import"./AccountMenu-3X8KDaBo.js";import"./GlobalMenu-DFAXfJDT.js";import"./Checkmark-BXSRWwq-.js";import"./ArrowUndo-Dv21T9Sn.js";import"./Globe-BJ6nDEX9.js";import"./name-Dr5DH52l.js";import"./HeartFill-D0y_jDaf.js";import"./globalMenu-DcbclF1g.js";import"./PersonCircle-dxv88JXk.js";import"./Buildings2-BbbdiN1N.js";import"./InboxFill-BYGs9OOM.js";import"./MenuGrid-B4dET9N5.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Bookmark-vdKsObYs.js";import"./Archive-D11ysELy.js";import"./Trash-B0vwmCp0.js";import"./useAccountMenu-ChChiV7d.js";const{expect:e,userEvent:b,waitFor:h,within:s}=__STORYBOOK_MODULE_TEST__,We={title:"Layout/GlobalHeader",component:d,tags:["autodocs"],parameters:{layout:"fullscreen"},args:{...D}},y=r(()=>{const t=v({state:"loggedOut"});return a.jsx(g,{children:a.jsx(d,{...t})})},"Login"),x=r(()=>{const t=L({accountId:"diaspora"}),[u,i]=A.useState([]),[n,c]=A.useState("167536b5-f8ed-4c5a-8f48-0279507e53ae"),m=M(),S=I({partyListDTO:m,favoriteAccountUuids:u,onToggleFavorite:r(o=>{i(l=>l.includes(o)?l.filter(f=>f!==o):[...l,o])},"onToggleFavorite"),selfAccountUuid:"167536b5-f8ed-4c5a-8f48-0279507e53ae",currentAccountUuid:n,onSelectAccount:r(o=>{c(o)},"onSelectAccount"),languageCode:"nb",isLoading:!1});return a.jsx(g,{children:a.jsx(d,{globalMenu:t,accountSelector:S})})},"LoggedIn"),B={parameters:{screenshot:{skip:!0}},render:r(()=>{const t=v({state:"loggedIn"});return a.jsx(g,{children:a.jsx(d,{...t})})},"render"),play:r(async({canvasElement:t})=>{const u=t.ownerDocument,i=u.querySelector("#header-menu-root > button"),n=u.getElementById("header-menu-panel");e(i).not.toHaveAttribute("aria-haspopup"),e(i).toHaveAttribute("aria-expanded","false"),await b.click(i),await h(()=>e(i).toHaveAttribute("aria-expanded","true")),e(i).toHaveAttribute("aria-controls",n.id),e(n).not.toHaveAttribute("role"),e(n).not.toHaveAttribute("aria-modal");const c=s(n).getByRole("navigation");e(s(c).getAllByRole("list").length).toBeGreaterThan(0),e(s(c).getAllByRole("listitem").length).toBeGreaterThan(0),e(n.querySelectorAll('[role="menu"], [role="menuitem"], [role="menuitemradio"], [role="radiogroup"], [aria-haspopup]')).toHaveLength(0),e(s(c).getByRole("link",{name:"Innboks"})).toHaveAttribute("href"),e(s(c).getByRole("link",{name:"Min profil"})).toBeInTheDocument(),e(s(c).queryByRole("link",{name:"Språk/language"})).toBeNull(),e(s(c).getByRole("button",{name:"Språk/language"})).toBeInTheDocument(),e(i).toHaveFocus(),await b.tab(),e(c.contains(u.activeElement)).toBe(!0),await b.click(s(c).getByRole("button",{name:"Språk/language"}));const m=await s(n).findByRole("button",{name:"Bokmål"});await h(()=>e(n.querySelector("[data-id]")).toHaveFocus()),e(s(n).getByRole("heading",{name:"Språk/language"})).toBeInTheDocument(),e(m).toHaveAttribute("aria-current","true"),e(s(n).getByRole("button",{name:"English"})).not.toHaveAttribute("aria-current"),e(s(n).queryAllByRole("link")).toHaveLength(0),await b.click(n.querySelector("[data-id]")),await h(()=>e(s(n).getByRole("button",{name:"Språk/language"})).toHaveFocus()),await b.keyboard("{Escape}"),await h(()=>e(i).toHaveAttribute("aria-expanded","false")),await h(()=>e(i).toHaveFocus());const p=s(t).getByRole("button",{name:/^Bytt aktør: \S/});e(p).toHaveAttribute("aria-haspopup","dialog"),e(p).toHaveAttribute("aria-expanded","false"),await b.click(p),await h(()=>e(p).toHaveAttribute("aria-controls","header-account")),e(u.getElementById("header-account")?.tagName).toBe("DIALOG")},"play")},H=r(()=>{const t=v({currentAccountIndex:5});return a.jsx(g,{children:a.jsx(d,{...t})})},"CompanyAccount"),U=r(()=>{const t=v({currentAccountIndex:5});return a.jsx(d,{...t,disableAccountSelection:!0})},"DisabledAccountSelection"),w=r(()=>{const t=v({});return a.jsx(g,{children:a.jsx(d,{...t,badge:{label:"Beta",color:"person"}})})},"WithCustomBadge"),R=r(()=>{const t=v({state:"loading"});return a.jsx(g,{children:a.jsx(d,{...t})})},"Loading"),P=r(()=>{const{globalMenu:t,accountSelector:u,onLoginClick:i,locale:n}=v({state:"loading"});return a.jsx(g,{children:a.jsx(d,{globalMenu:t,accountSelector:u,onLoginClick:i,locale:n,disableAccountSelection:!0})})},"LoadingDisabledAccountSelection"),k=r(()=>{const t=L({accountId:"diaspora"}),[u,i]=A.useState([]),n=E(1e3),c=n.find(o=>o.type==="Person"||o.type==="SelfIdentified")?.partyUuid,[m,p]=A.useState(c),S=I({partyListDTO:n,favoriteAccountUuids:u,onToggleFavorite:r(o=>{i(l=>l.includes(o)?l.filter(f=>f!==o):[...l,o])},"onToggleFavorite"),selfAccountUuid:c,currentAccountUuid:m,onSelectAccount:r(o=>{p(o)},"onSelectAccount"),languageCode:"nb",isLoading:!1,virtualized:!0});return a.jsx(g,{children:a.jsx(d,{globalMenu:t,accountSelector:S})})},"WithVirtualizationEnabled"),F=r(()=>{const t=L({accountId:"diaspora"}),[u,i]=A.useState([]),n=E(2),c=n.find(o=>o.type==="Person"||o.type==="SelfIdentified")?.partyUuid,[m,p]=A.useState(c),S=I({partyListDTO:n,favoriteAccountUuids:u,onToggleFavorite:r(o=>{i(l=>l.includes(o)?l.filter(f=>f!==o):[...l,o])},"onToggleFavorite"),selfAccountUuid:c,currentAccountUuid:m,onSelectAccount:r(o=>{p(o)},"onSelectAccount"),languageCode:"nb",isLoading:!1,virtualized:!0});return a.jsx(g,{children:a.jsx(d,{globalMenu:t,accountSelector:S})})},"WithShortAccountList"),Ve=["Login","LoggedIn","MenuIsNavigation","CompanyAccount","DisabledAccountSelection","WithCustomBadge","Loading","LoadingDisabledAccountSelection","WithVirtualizationEnabled","WithShortAccountList"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({
    state: 'loggedOut'
  });
  return <RootProvider>
      <GlobalHeader {...header as GlobalHeaderProps} />
    </RootProvider>;
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => {
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });

  // Use the useAccountSelector hook to get account menu and loading state
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>('167536b5-f8ed-4c5a-8f48-0279507e53ae');
  const authorizedParties = getAuthorizedPartiesData(); // Fetch your authorized parties data from external source
  const selfAccountUuid = '167536b5-f8ed-4c5a-8f48-0279507e53ae';
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false
  });
  return <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>;
}`,...x.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => {
    const header = useGlobalHeader({
      state: 'loggedIn'
    });
    return <RootProvider>
        <GlobalHeader {...header as GlobalHeaderProps} />
      </RootProvider>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const menuButton = doc.querySelector('#header-menu-root > button') as HTMLElement;
    const panel = doc.getElementById('header-menu-panel') as HTMLElement;
    expect(menuButton).not.toHaveAttribute('aria-haspopup');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(menuButton);
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'true'));
    expect(menuButton).toHaveAttribute('aria-controls', panel.id);
    expect(panel).not.toHaveAttribute('role');
    expect(panel).not.toHaveAttribute('aria-modal');
    const nav = within(panel).getByRole('navigation');
    expect(within(nav).getAllByRole('list').length).toBeGreaterThan(0);
    expect(within(nav).getAllByRole('listitem').length).toBeGreaterThan(0);
    expect(panel.querySelectorAll('[role="menu"], [role="menuitem"], [role="menuitemradio"], [role="radiogroup"], [aria-haspopup]')).toHaveLength(0);
    expect(within(nav).getByRole('link', {
      name: 'Innboks'
    })).toHaveAttribute('href');
    expect(within(nav).getByRole('link', {
      name: 'Min profil'
    })).toBeInTheDocument();
    expect(within(nav).queryByRole('link', {
      name: 'Språk/language'
    })).toBeNull();
    expect(within(nav).getByRole('button', {
      name: 'Språk/language'
    })).toBeInTheDocument();
    expect(menuButton).toHaveFocus();
    await userEvent.tab();
    expect(nav.contains(doc.activeElement)).toBe(true);
    await userEvent.click(within(nav).getByRole('button', {
      name: 'Språk/language'
    }));
    const current = await within(panel).findByRole('button', {
      name: 'Bokmål'
    });
    await waitFor(() => expect(panel.querySelector('[data-id]')).toHaveFocus());
    expect(within(panel).getByRole('heading', {
      name: 'Språk/language'
    })).toBeInTheDocument();
    expect(current).toHaveAttribute('aria-current', 'true');
    expect(within(panel).getByRole('button', {
      name: 'English'
    })).not.toHaveAttribute('aria-current');
    expect(within(panel).queryAllByRole('link')).toHaveLength(0);
    await userEvent.click(panel.querySelector('[data-id]') as HTMLElement);
    await waitFor(() => expect(within(panel).getByRole('button', {
      name: 'Språk/language'
    })).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(menuButton).toHaveFocus());
    const accountButton = within(canvasElement).getByRole('button', {
      name: /^Bytt aktør: \\S/
    });
    expect(accountButton).toHaveAttribute('aria-haspopup', 'dialog');
    expect(accountButton).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(accountButton);
    await waitFor(() => expect(accountButton).toHaveAttribute('aria-controls', 'header-account'));
    expect(doc.getElementById('header-account')?.tagName).toBe('DIALOG');
  }
}`,...B.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({
    currentAccountIndex: 5
  });
  return <RootProvider>
      <GlobalHeader {...header as GlobalHeaderProps} />
    </RootProvider>;
}`,...H.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({
    currentAccountIndex: 5
  });
  return <GlobalHeader {...header as GlobalHeaderProps} disableAccountSelection />;
}`,...U.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({});
  return <RootProvider>
      <GlobalHeader {...header as GlobalHeaderProps} badge={{
      label: 'Beta',
      color: 'person'
    }} />
    </RootProvider>;
}`,...w.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`() => {
  const header = useGlobalHeader({
    state: 'loading'
  });
  return <RootProvider>
      <GlobalHeader {...header as GlobalHeaderProps} />
    </RootProvider>;
}`,...R.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => {
  const {
    globalMenu,
    accountSelector,
    onLoginClick,
    locale
  } = useGlobalHeader({
    state: 'loading'
  });
  return <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector as AccountSelectorProps} onLoginClick={onLoginClick} locale={locale} disableAccountSelection />
    </RootProvider>;
}`,...P.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => {
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const authorizedParties = getSyntheticAuthorizedPartiesData(1000);
  const selfAccountUuid = authorizedParties.find(p => p.type === 'Person' || p.type === 'SelfIdentified')?.partyUuid;
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(selfAccountUuid);
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    virtualized: true
  });
  return <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>;
}`,...k.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`() => {
  const globalMenu = useGlobalMenu({
    accountId: 'diaspora'
  });
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const authorizedParties = getSyntheticAuthorizedPartiesData(2);
  const selfAccountUuid = authorizedParties.find(p => p.type === 'Person' || p.type === 'SelfIdentified')?.partyUuid;
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(selfAccountUuid);
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    virtualized: true
  });
  return <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>;
}`,...F.parameters?.docs?.source}}};export{H as CompanyAccount,U as DisabledAccountSelection,R as Loading,P as LoadingDisabledAccountSelection,x as LoggedIn,y as Login,B as MenuIsNavigation,w as WithCustomBadge,F as WithShortAccountList,k as WithVirtualizationEnabled,Ve as __namedExportsOrder,We as default};

var P=Object.defineProperty;var n=(t,o)=>P(t,"name",{value:o,configurable:!0});import{a7 as r,x as p,aa as E}from"./iframe-CkqiMQsv.js";import{A as s}from"./AccountSelector-CSFtD3oP.js";import{b as T,S as L,u as F}from"./useAccountSelectorDemo-DZp1Pafk.js";import{u as N,g as q}from"./accountDataFetchers-RR3jSeR4.js";import{u as M}from"./useGlobalHeader-HXbSoxww.js";import"./preload-helper-Cc2_yIPf.js";import"./SearchField-DSYMQU3Q.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Bshvr8IZ.js";import"./MenuListItem-pQV393xO.js";import"./MenuListDivider-BUodrDDz.js";import"./MenuItem-CXsZ53oR.js";import"./CheckboxUncheckedIcon-CtmeitPf.js";import"./RadioUncheckedIcon-BI-IHeMh.js";import"./ItemMedia--1Jj_rai.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./ItemLabel-B4WFaZZx.js";import"./Heading-DwvmWq88.js";import"./useHighlightedText-CF_je7cw.js";import"./ItemControls-CAAVfzkF.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./ChevronRight-Jp6UhnEM.js";import"./FieldBase-B7WAWfiy.js";import"./Typography-7epzFWZS.js";import"./Field-jowCmO7C.js";import"./Label-CVdzzY85.js";import"./Input-DExISFx0.js";import"./useMenu-QWMPawDe.js";import"./InformationSquare-DQkLJ9QQ.js";import"./Switch-gUVlQRk8.js";import"./AccountMenu-4VF0d2Hf.js";import"./useIsDesktop-DVBb-A1H.js";import"./name-Dr5DH52l.js";import"./HeartFill-661mVyCj.js";import"./Heart-BapdbkTe.js";import"./useLocale-CBttvocc.js";import"./localeSwitcher-B8wvU9xC.js";import"./InboxFill-Dw2Lg_Oh.js";import"./PersonCircle-YyxtOc6c.js";import"./MenuGrid-Do_UXXV9.js";import"./Buildings2-By0tVerA.js";import"./Bell-B5sYgFiE.js";import"./Bookmark-DLgBM-O5.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DnqC9zVk.js";import"./Trash-IWdnEFiH.js";import"./useAccountMenu-BWRS6KnI.js";const{expect:e,userEvent:h,waitFor:H,within:j}=__STORYBOOK_MODULE_TEST__,Ne={title:"Layout/AccountSelector",component:s,tags:["autodocs"],parameters:{layout:"fullscreen"},args:{accountMenu:void 0,loading:!1},argTypes:{accountMenu:{control:"object"},loading:{control:"boolean"}}},f=n(()=>{const t=M({}).accountSelector;return r.jsx(p,{children:r.jsx(s,{...t})})},"WithAccounts"),S=n(t=>r.jsx(p,{children:r.jsx(s,{...t,accountMenu:{items:[],groups:{},currentAccount:void 0}})}),"NoAccounts"),b=n(t=>r.jsx(p,{children:r.jsx(s,{...t,accountMenu:{items:[],groups:{},currentAccount:void 0},loading:!0})}),"Loading"),w=n(({parties:t})=>{const o=F(t);return r.jsx(p,{languageCode:"nb",children:r.jsx(s,{...o})})},"AccountSelectorDemo"),d=n(()=>{const[t,o]=E.useState([]),[g,A]=E.useState(!1),[i,u]=E.useState(L),v=q(),D=N({partyListDTO:v,favoriteAccountUuids:t,onToggleFavorite:n(a=>{o(c=>c.includes(a)?c.filter(l=>l!==a):[...c,a])},"onToggleFavorite"),selfAccountUuid:L,currentAccountUuid:i,onSelectAccount:n(a=>{u(a)},"onSelectAccount"),languageCode:"nb",isLoading:!1,showDeletedUnits:g,onShowDeletedUnitsChange:n(a=>{A(a)},"onShowDeletedUnitsChange")});return r.jsx(p,{languageCode:"nb",children:r.jsx(s,{...D})})},"UsingUseAccountHook"),x=n(()=>r.jsx(w,{parties:T(3)}),"ThreeAccounts"),y=n(()=>r.jsx(w,{parties:T(4,1)}),"FourAccountsOneDeleted"),B=n(()=>r.jsx(w,{parties:T(6,3)}),"SixAccountsThreeDeleted"),R=n(()=>r.jsx(w,{parties:T(10)}),"TenAccountsNoneDeleted"),m={parameters:{screenshot:{skip:!0}},render:n(()=>r.jsx(d,{}),"render"),play:n(async({canvasElement:t})=>{const o=j(t);e(t.querySelectorAll('[role="menu"], [role="menuitem"]')).toHaveLength(0),e(o.getByRole("heading",{level:2})).toBeInTheDocument();const g=o.getAllByRole("heading",{level:3});e(g.length).toBeGreaterThan(0);for(const c of g){const l=c.nextElementSibling;e(l).toHaveAttribute("role","list"),e(l).toHaveAccessibleName(c.textContent??""),e(j(l).getAllByRole("listitem").length).toBeGreaterThan(0)}const A=[...t.querySelectorAll("[data-id]")];e(A.length).toBeGreaterThan(0);for(const c of A)e(c.tagName).toBe("BUTTON");e(t.querySelectorAll("button button")).toHaveLength(0),e(t.querySelector('[aria-current="true"]')).toBeInTheDocument();const i=o.getAllByRole("button",{name:/legg til i favoritt/i})[0],u=i.closest("li")?.querySelector("[data-id]");e(i).toHaveAccessibleName(e.stringContaining(`: ${u.getAttribute("aria-label")}`)),e(u).toHaveAccessibleDescription(e.stringMatching(/\S/));const v=u.getAttribute("aria-label");await h.click(i),await H(()=>e(document.activeElement).toHaveAccessibleName(e.stringMatching(new RegExp(`^Fjern fra favoritter: ${v}$`)))),await h.keyboard("{Enter}"),await H(()=>e(document.activeElement).toHaveAccessibleName(e.stringMatching(new RegExp(`^Legg til i favoritter: ${v}$`))));const U=t.querySelector('[aria-current="true"]')?.getAttribute("aria-label"),D=o.queryAllByRole("button",{name:/fjern fr[aå] favoritt/i}).length;await h.click(o.getAllByRole("button",{name:/legg til i favoritt/i})[0]),await o.findAllByRole("button",{name:/fjern fr[aå] favoritt/i}),e(o.getAllByRole("button",{name:/fjern fr[aå] favoritt/i}).length).toBeGreaterThan(D),e(t.querySelector('[aria-current="true"]')?.getAttribute("aria-label")).toBe(U);const a=o.getByRole("status");e(a).toBeEmptyDOMElement(),e(a).toHaveAttribute("role","status"),await h.type(o.getByRole("searchbox"),"a"),await H(()=>e(a).toHaveTextContent(/^\d+ treff$/),{timeout:2500}),e(o.getAllByRole("status")).toHaveLength(1),e(o.queryAllByRole("heading",{level:3})).toHaveLength(0)},"play")},qe=["WithAccounts","NoAccounts","Loading","UsingUseAccountHook","ThreeAccounts","FourAccountsOneDeleted","SixAccountsThreeDeleted","TenAccountsNoneDeleted","ListOfAccounts"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
  const accountSelector = useGlobalHeader({}).accountSelector as AccountSelectorProps;
  return <RootProvider>
      <AccountSelector {...accountSelector} />
    </RootProvider>;
}`,...f.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(args: AccountSelectorProps) => {
  return <RootProvider>
      <AccountSelector {...args} accountMenu={{
      items: [],
      groups: {},
      currentAccount: undefined
    }} />
    </RootProvider>;
}`,...S.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args: AccountSelectorProps) => {
  return <RootProvider>
      <AccountSelector {...args} accountMenu={{
      items: [],
      groups: {},
      currentAccount: undefined
    }} loading />
    </RootProvider>;
}`,...b.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const [showDeletedAccounts, setShowDeletedAccounts] = useState(false);
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(SELF_PARTY_UUID);
  const authorizedParties = getAuthorizedPartiesData();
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
      <AccountSelector {...accountSelector} />
    </RootProvider>;
}`,...d.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:"() => <AccountSelectorDemo parties={buildAuthorizedParties(3)} />",...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:"() => <AccountSelectorDemo parties={buildAuthorizedParties(4, 1)} />",...y.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:"() => <AccountSelectorDemo parties={buildAuthorizedParties(6, 3)} />",...B.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:"() => <AccountSelectorDemo parties={buildAuthorizedParties(10)} />",...R.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <UsingUseAccountHook />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    expect(canvasElement.querySelectorAll('[role="menu"], [role="menuitem"]')).toHaveLength(0);
    expect(canvas.getByRole('heading', {
      level: 2
    })).toBeInTheDocument();
    const groupHeadings = canvas.getAllByRole('heading', {
      level: 3
    });
    expect(groupHeadings.length).toBeGreaterThan(0);
    for (const heading of groupHeadings) {
      const list = heading.nextElementSibling as HTMLElement;
      expect(list).toHaveAttribute('role', 'list');
      expect(list).toHaveAccessibleName(heading.textContent ?? '');
      expect(within(list).getAllByRole('listitem').length).toBeGreaterThan(0);
    }
    const accounts = [...canvasElement.querySelectorAll('[data-id]')];
    expect(accounts.length).toBeGreaterThan(0);
    for (const account of accounts) {
      expect(account.tagName).toBe('BUTTON');
    }
    expect(canvasElement.querySelectorAll('button button')).toHaveLength(0);
    expect(canvasElement.querySelector('[aria-current="true"]')).toBeInTheDocument();
    const firstFavourite = canvas.getAllByRole('button', {
      name: /legg til i favoritt/i
    })[0];
    const itsAccount = firstFavourite.closest('li')?.querySelector('[data-id]') as HTMLElement;
    expect(firstFavourite).toHaveAccessibleName(expect.stringContaining(\`: \${itsAccount.getAttribute('aria-label')}\`));
    expect(itsAccount).toHaveAccessibleDescription(expect.stringMatching(/\\S/));
    const accountName = itsAccount.getAttribute('aria-label') as string;
    await userEvent.click(firstFavourite);
    await waitFor(() => expect(document.activeElement).toHaveAccessibleName(expect.stringMatching(new RegExp(\`^Fjern fra favoritter: \${accountName}$\`))));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(document.activeElement).toHaveAccessibleName(expect.stringMatching(new RegExp(\`^Legg til i favoritter: \${accountName}$\`))));
    const currentBefore = canvasElement.querySelector('[aria-current="true"]')?.getAttribute('aria-label');
    const favouritesBefore = canvas.queryAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    }).length;
    await userEvent.click(canvas.getAllByRole('button', {
      name: /legg til i favoritt/i
    })[0]);
    await canvas.findAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    });
    expect(canvas.getAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    }).length).toBeGreaterThan(favouritesBefore);
    expect(canvasElement.querySelector('[aria-current="true"]')?.getAttribute('aria-label')).toBe(currentBefore);
    const status = canvas.getByRole('status');
    expect(status).toBeEmptyDOMElement();
    expect(status).toHaveAttribute('role', 'status');
    await userEvent.type(canvas.getByRole('searchbox'), 'a');
    await waitFor(() => expect(status).toHaveTextContent(/^\\d+ treff$/), {
      timeout: 2500
    });
    expect(canvas.getAllByRole('status')).toHaveLength(1);
    expect(canvas.queryAllByRole('heading', {
      level: 3
    })).toHaveLength(0);
  }
}`,...m.parameters?.docs?.source},description:{story:"The accounts are a plain list: headings for the groups, and two buttons per account.",...m.parameters?.docs?.description}}};export{y as FourAccountsOneDeleted,m as ListOfAccounts,b as Loading,S as NoAccounts,B as SixAccountsThreeDeleted,R as TenAccountsNoneDeleted,x as ThreeAccounts,d as UsingUseAccountHook,f as WithAccounts,qe as __namedExportsOrder,Ne as default};

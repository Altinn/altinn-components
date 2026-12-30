import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,Vt as i,on as a,qt as o}from"./iframe-DOKdghws.js";import{r as s,t as c}from"./Footer.stories-CbiN_Y_c.js";import{i as l,n as u,r as d}from"./GlobalHeader.stories-Uj0MWnt4.js";import{a as f,i as p,n as m,t as h}from"./Layout.stories-_NRh0k6r.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(r,{title:`Layout`}),`
`,(0,v.jsx)(t.h1,{id:`global-layout`,children:`Global Layout`}),`
`,(0,v.jsxs)(t.p,{children:[`The global layout is shared accross applications and provides a common `,(0,v.jsx)(t.code,{children:`GlobalHeader`}),` and `,(0,v.jsx)(t.code,{children:`Footer`}),`, as well as a container for a local `,(0,v.jsx)(t.code,{children:`Menu`}),`.`]}),`
`,(0,v.jsxs)(t.p,{children:[`Use `,(0,v.jsx)(t.code,{children:`Layout`}),` by providing the `,(0,v.jsx)(t.code,{children:`header`}),` and `,(0,v.jsx)(t.code,{children:`footer`}),` props, and an optional `,(0,v.jsx)(t.code,{children:`sidebar`}),`. Layout must be wripped in an `,(0,v.jsx)(t.code,{children:`RootProvider`}),` to enable shared context across all components.
Provide the `,(0,v.jsx)(t.code,{children:`RootProvider`}),` with the current language of your application to make sure all internal texts of the Layout are set accordingly.
The Layout supports three languages: English (`,(0,v.jsx)(t.code,{children:`en`}),`), Norwegian Bokmål (`,(0,v.jsx)(t.code,{children:`no`}),`), and Norwegian Nynorsk (`,(0,v.jsx)(t.code,{children:`nn`}),`), where Norwegian Bokmål is the default`]}),`
`,(0,v.jsxs)(t.p,{children:[`Add a `,(0,v.jsx)(t.code,{children:`color`}),` and a `,(0,v.jsx)(t.code,{children:`theme`}),` and include the content for your application as `,(0,v.jsx)(t.code,{children:`children`}),`.`]}),`
`,(0,v.jsx)(t.pre,{children:(0,v.jsx)(t.code,{className:`language-tsx`,children:`import { RootProvider, Layout } from '@altinn/components';

function App() {
  return (
    <RootProvider languageCode="nb">
      <Layout {...layoutProps} color={<Color>} theme={<Theme>}>
        { /* Your application here */ }
      </Layout>
    </RootProvider>
  );
}
`})}),`
`,(0,v.jsx)(t.h2,{id:`the-header`,children:`The Header`}),`
`,(0,v.jsxs)(t.p,{children:[`Use `,(0,v.jsx)(t.code,{children:`header`}),` to includes a header with global menu and search, as well as an account switcher when user is logged in.`]}),`
`,(0,v.jsx)(i,{of:u}),`
`,(0,v.jsxs)(t.p,{children:[`Prior to login, the global menu should include a prominent link to signing in.
The AccountSelector should automatically transform to a login button if `,(0,v.jsx)(t.code,{children:`currentAccount`}),` is undefined.
In this state, clicking the button will trigger the `,(0,v.jsx)(t.code,{children:`onLoginClick`}),` function provided to the header.`]}),`
`,(0,v.jsx)(i,{of:d}),`
`,(0,v.jsxs)(t.p,{children:[`The header handles opening and closing of its menus internally. However, the account selector can be rendered as the page's main content by setting the `,(0,v.jsx)(t.code,{children:`accountSelectionAsMain`}),` prop on the Layout.
While this flag is set, the AccountSelector is rendered as the page's main content instead of a dialog, so the user must select an account before continuing. Banners and the skip link stay reachable.
Use this to force the user to select an account, for example if no valid account is chosen.
If using this prop, we recommend reloading the page after the enduser has selected their account so the new main content can be explored by them organically (considering the main content and other contents of the page will change when the flag is no longer set - keeping accessibility in mind)`]}),`
`,(0,v.jsx)(i,{of:h,story:{inline:!1,height:`600px`}}),`
`,(0,v.jsx)(t.h3,{id:`the-useaccountmenu-hook`,children:`The UseAccountMenu hook`}),`
`,(0,v.jsx)(t.p,{children:`To simplify the use of the new AccountSelector component, use the useAccountMenu.
This hook takes any needed data, such as the list of available actors and the list of favorites on the same data model as is expected from their respective API sources.
The hook handles all mapping, logic, and sorting nessesary for displaying the account list. Using this hook sentralizes logic and ensures a consistant view of the accountSelector across all products of the Altinn Portal.`}),`
`,(0,v.jsx)(t.p,{children:`Note that the accountData should be fetched from Access Management (which returns a list of authorizedParty objects), and the favorites should be fetched and updated in Core's profile API (which operates with a list of uuids).`}),`
`,(0,v.jsx)(t.pre,{children:(0,v.jsx)(t.code,{className:`language-tsx`,children:`// Fetch data from different sources or APIs as needed (abstracted to hooks here for the example)
const authorizedParties = getAuthorizedPartiesData(); // Fetch your authorized parties data from external source
const [currentAccountUuid, setCurrentAccountUuid] = useCurrentAccount(); // Fetch current account from global state
const selfAccountUuid = useCurrentAccount(); // Get the user's own account UUID from token or other source

// Handler for toggling favorite accounts
const onToggleFavorite = (uuid: string) => {
  setFavoriteUuids((prev) =>
    prev.includes(uuid) ? prev.filter((id) => id !== uuid) : [...prev, uuid]
  );
};

// Use the useAccountSelector hook to get account menu and loading state
const accountSelector = useAccountSelector({
  partyListDTO: state === "loggedIn" ? authorizedParties : [],
  favoriteAccountUuids: favoriteUuids,
  onToggleFavorite: onToggleFavorite,
  selfAccountUuid: state === "loggedIn" ? selfAccountUuid : undefined,
  currentAccountUuid: state === "loggedIn" ? currentAccountUuid : undefined,
  onSelectAccount: (accountId: string) => {
    setCurrentAccountUuid(accountId);
  },
  languageCode: languageCode,
  isLoading: state === "loading",
});

<GlobalHeader
  accountSelector={accountSelector}
  globalMenu={globalMenu}
  globalSearch={{ onSearch }}
/>;
`})}),`
`,(0,v.jsx)(t.h2,{id:`the-footer`,children:`The Footer`}),`
`,(0,v.jsxs)(t.p,{children:[`Use `,(0,v.jsx)(t.code,{children:`footer`}),` to includes an address and a list of helpful links.`]}),`
`,(0,v.jsx)(i,{of:c}),`
`,(0,v.jsx)(t.h2,{id:`the-sidebar`,children:`The Sidebar`}),`
`,(0,v.jsxs)(t.p,{children:[`Use `,(0,v.jsx)(t.code,{children:`sidebar`}),` to unclude an optional local menu. It can be hidden, or omitted completely. When omitted main content will span the full width of the page.`]}),`
`,(0,v.jsx)(t.h2,{id:`layout-composition`,children:`Layout composition`}),`
`,(0,v.jsxs)(t.p,{children:[`While the preferred way of using layout is the `,(0,v.jsx)(t.code,{children:`Layout`}),` component itself, it is possible to build a layout using the underlying components.`]}),`
`,(0,v.jsx)(t.pre,{children:(0,v.jsx)(t.code,{className:`language-tsx`,children:`import { LayoutBase, GlobalHeader, LayoutBody, LayoutSidebar, Menu, LayoutContent, Footer } from "@altinn/altinn-components";

return (
  <LayoutBase>
    <GlobalHeader />
    <LayoutBody>
        <LayoutSidebar>
            <Menu />
        <LayoutContent>
            <!-- Your content -->
        </LayoutContent>
    </LayoutBody>
    <Footer />
  </LayoutBase>
);
`})}),`
`,(0,v.jsx)(t.h2,{id:`preview`,children:`Preview`}),`
`,(0,v.jsx)(t.p,{children:`Layout with sidebar.`}),`
`,(0,v.jsx)(i,{of:p}),`
`,(0,v.jsx)(t.p,{children:`Layout with hidden sidebar.`}),`
`,(0,v.jsx)(i,{of:m})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),n(),t(),f(),l(),s()})))()}y();export{_ as default};
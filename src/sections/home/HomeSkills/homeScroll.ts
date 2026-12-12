/**
 * Runs before the first paint (in <head>): on the home page without a #section, the browser does not
 * restore the scroll position on a reload, so the page opens at the top with the skill cards still
 * stacked and the throw is seen every time. SkillsCards keeps it that way for Back and in-app visits.
 */
export const homeScrollScript = `try{if(location.pathname==='/'&&!location.hash)history.scrollRestoration='manual'}catch(e){}`;

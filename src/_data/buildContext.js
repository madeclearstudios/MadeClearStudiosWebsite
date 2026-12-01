// Netlify's build context: "production" on the live site, "deploy-preview" on pull request previews; unset locally.
// Links to hidden hub pages show everywhere except production, so previews can be checked end to end.
export default process.env.CONTEXT || "dev";

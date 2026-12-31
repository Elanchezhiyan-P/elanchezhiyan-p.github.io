// Articles published on this site. Each one gets its own page at /blog/<slug>/
// and is listed on the Blog page next to the Medium articles. A new article
// also needs its path in pages/lazyPages.ts, components/JsonLd.tsx and
// public/sitemap.xml.
//
// In any text, `backticks` mark inline code.

export type ArticleBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "code"; code: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; caption: string; width: number; height: number }
  | { type: "links"; items: { label: string; href: string; note: string }[] };

export interface Article {
  slug: string;
  title: string;
  /** Used for the listing card and the page's description. */
  summary: string;
  /** YYYY-MM-DD */
  date: string;
  tags: string[];
  /** Picture at the top of the page and on the listing card. */
  image: string;
  blocks: ArticleBlock[];
}

const images = "/blog/app-service-access-restrictions/";

export const articles: Article[] = [
  {
    slug: "app-service-access-restrictions",
    title: "I Locked Down Azure App Service. Then My Deployment Pipeline Stopped Working.",
    summary: "How I got a classic Azure DevOps release pipeline working with a restricted App Service without permanently opening its public endpoint.",
    date: "2026-12-31",
    tags: ["Azure", "DevOps", "App Service"],
    image: `${images}cover.webp`,
    blocks: [
      { type: "p", text: "The first deployment after securing our Azure App Service failed." },
      { type: "p", text: "Not because the application was broken. Not because the build had produced a bad artifact. And not because the deployment credentials were wrong." },
      { type: "p", text: "The release log told a much simpler story:" },
      { type: "code", code: "Package deployment using ZIP Deploy initiated.\n##[error]Failed to deploy web package to App Service.\n##[error]Error: Failed to deploy web package to App Service.\nIp Forbidden (CODE: 403)" },
      { type: "p", text: "We had deliberately restricted access to the application. In doing so, we had also locked out the agent responsible for deploying it." },
      { type: "p", text: "The question was no longer how to make the deployment work. It was how to make it work without undoing the security we had just put in place." },
      { type: "p", text: "The eventual solution was only two additional tasks in our release pipeline. Finding the right place for those tasks, however, took a few attempts." },
      { type: "h2", text: "The security change that broke the release" },
      { type: "p", text: "Our CI/CD setup was fairly straightforward:" },
      { type: "ul", items: ["A YAML build pipeline restored, built and published the application as a ZIP artifact.", "A classic Azure DevOps release pipeline deployed that artifact using the Azure App Service deploy task.", "Both pipelines used Microsoft-hosted agents."] },
      { type: "p", text: "Everything worked until we changed the App Service's public network access to allow only selected virtual networks and IP addresses. We maintained a small allow-list of known public IPs and denied everything else." },
      { type: "p", text: "That was exactly what we wanted from a security perspective." },
      { type: "p", text: "But the next release received a 403." },
      { type: "p", text: "The deployment task uploads the ZIP artifact through the App Service's SCM endpoint, also known as Kudu. That endpoint is affected by network access restrictions, not just by deployment authentication." },
      { type: "p", text: "Microsoft-hosted agents are allocated fresh machines for pipeline jobs, and their public IP addresses can change. Unlike the fixed addresses on our allow-list, the release agent's IP was not something we could reliably predict." },
      { type: "p", text: "The request was being rejected at the network boundary." },
      { type: "p", text: "I could have opened access to wider Azure IP ranges. But that would have weakened the restriction for the sake of a deployment. The AzureDevOps service tag wasn't the answer either: it does not cover Microsoft-hosted build and release agents. Allowing the relevant AzureCloud regional ranges would introduce much broader access than our pipeline needed." },
      { type: "p", text: "I wanted a narrower solution." },
      { type: "h2", text: "Giving the release agent temporary access" },
      { type: "p", text: "I came across a useful approach in Dan Rios's article about deploying to restricted Azure App Services from YAML pipelines." },
      { type: "p", text: "The idea is simple: give the agent a temporary guest pass instead of permanently opening the door." },
      { type: "ol", items: ["Discover the public IP of the agent executing the release.", "Create an access restriction allowing that specific IP address.", "Deploy the existing ZIP artifact.", "Remove the temporary rule."] },
      { type: "p", text: "There was one important difference in my case. I wasn't deploying directly from YAML. I was using a classic release pipeline, a deployment slot, and an SCM endpoint configured to inherit the slot's main site rules." },
      { type: "p", text: "Those details turned out to matter more than the script itself." },
      { type: "h2", text: "What finally worked" },
      { type: "p", text: "I added two Azure CLI tasks around our existing deployment task. All three execute in the same release-stage agent job." },
      { type: "code", code: "Classic release stage\n  |\n  +-- Azure CLI: Allow agent IP\n  |\n  +-- Azure App Service deploy\n  |\n  +-- Azure CLI: Remove agent IP" },
      { type: "p", text: "The build pipeline remained unchanged." },
      { type: "h3", text: "Configure the Azure CLI tasks" },
      { type: "p", text: "For both Azure CLI tasks, I used the same Azure Resource Manager service connection as the existing deployment task." },
      { type: "table", head: ["Setting", "Value"], rows: [["Script Type", "PowerShell Core"], ["Script Location", "Inline script"], ["ErrorActionPreference", "Continue"]] },
      { type: "p", text: "On the cleanup task, under Control Options, I selected Even if a previous task has failed, even if the deployment was canceled. This is the classic release equivalent of the YAML `always()` condition. It gives cleanup a chance to run after a failed or cancelled deployment, but cannot guarantee execution if the agent itself disappears." },
      { type: "p", text: "I defined these variables at the release-stage scope:" },
      { type: "table", head: ["Variable", "Example value"], rows: [["ResourceGroup", "my-resource-group"], ["WebAppName", "my-web-app"], ["SlotName", "dev"]] },
      { type: "p", text: "The service connection's identity must also have permission to modify the App Service configuration. Website Contributor on the appropriate resource is one example; use the narrowest suitable scope." },
      { type: "h3", text: "Task 1: Allow the release agent's IP" },
      { type: "p", text: "The first task determines the agent's public IP address, clears a stale rule if present, and creates an Allow rule for that single IPv4 address." },
      { type: "image", src: `${images}allow-agent-ip.webp`, width: 1376, height: 785, alt: "Azure CLI task named Allow agent IP on SCM, first of three tasks in the release stage, with its inline PowerShell script", caption: "The first task in the release stage. Organisation names are replaced with placeholders." },
      { type: "code", code: "$ip = (Invoke-RestMethod -Uri 'https://api.ipify.org').Trim()\nWrite-Host \"Agent public IP: $ip\"\n\n# Clear a rule left behind by an earlier interrupted run\naz webapp config access-restriction remove -g \"$(ResourceGroup)\" -n \"$(WebAppName)\" --slot \"$(SlotName)\" --rule-name ado-agent 2>$null\n\naz webapp config access-restriction add -g \"$(ResourceGroup)\" -n \"$(WebAppName)\" --slot \"$(SlotName)\" --rule-name ado-agent --action Allow --ip-address \"$ip/32\" --priority 300\n\nif ($LASTEXITCODE -ne 0) {\n    throw \"Could not add access restriction rule\"\n}\n\n# Allow time for the rule to take effect\nStart-Sleep -Seconds 20" },
      { type: "p", text: "The `/32` limits the rule to one IPv4 address. Priority 300 worked for our configuration because it placed the temporary rule after the existing rules at priorities 100 and 200, but before the applicable deny rule. Choose a priority that works with your own rule order." },
      { type: "p", text: "I used a 20-second delay in this setup to allow the configuration change to take effect. It is not a guaranteed propagation time." },
      { type: "h3", text: "Task 2: Deploy the application" },
      { type: "p", text: "Nothing changed here. Our existing Azure App Service deploy task continued to deploy the ZIP artifact to the configured slot." },
      { type: "p", text: "That was one of the things I liked about this approach. The deployment mechanism remained exactly the same; the two new tasks simply managed its temporary network access." },
      { type: "h3", text: "Task 3: Remove the temporary rule" },
      { type: "p", text: "After deployment, the final Azure CLI task removes the rule." },
      { type: "image", src: `${images}remove-agent-ip.webp`, width: 1376, height: 791, alt: "Azure CLI task named Remove agent IP from SCM, last of three tasks in the release stage, with its inline PowerShell script", caption: "The last task, which removes the rule again. Organisation names are replaced with placeholders." },
      { type: "code", code: "az webapp config access-restriction remove -g \"$(ResourceGroup)\" -n \"$(WebAppName)\" --slot \"$(SlotName)\" --rule-name ado-agent\n\nif ($LASTEXITCODE -ne 0) {\n    Write-Host \"##vso[task.logissue type=warning]ado-agent rule was not removed. Check Access restriction in the portal.\"\n    $global:LASTEXITCODE = 0\n}" },
      { type: "p", text: "In our release, I treated cleanup errors as warnings because the rule may never have been created if the first task failed. However, a warning can also indicate that a real removal failed. It should not be ignored: inspect the rule list to confirm that temporary access has actually been revoked." },
      { type: "p", text: "With the happy path in place, the more interesting part was understanding why my earlier attempts had failed." },
      { type: "h2", text: "Three mistakes that taught me more than the solution" },
      { type: "h3", text: "1. I was thinking about the build agent instead of the release agent" },
      { type: "p", text: "The first distinction to make was between building the application and deploying it." },
      { type: "p", text: "Our YAML pipeline produced the artifact, but our classic release pipeline performed the actual deployment. Capturing an IP address during the build would allow a different machine, not necessarily the one making the deployment request." },
      { type: "p", text: "The temporary rule belongs in the release job itself, next to the deployment task." },
      { type: "h3", text: "2. A successful task had modified the wrong slot" },
      { type: "p", text: "After adding the access rule, the Azure CLI task reported success. The deployment still returned 403." },
      { type: "p", text: "I went back to the full deployment log. The hostname revealed that the release was targeting the development slot, not the production site:" },
      { type: "code", code: "myapp-dev-<hash>.azurewebsites.net" },
      { type: "p", text: "My CLI command had omitted the slot argument, so I had briefly added the temporary rule to the production site's configuration instead." },
      { type: "p", text: "That was an uncomfortable lesson: a successful infrastructure command tells you that an operation succeeded, not necessarily that you changed the intended resource." },
      { type: "p", text: "Adding `--slot \"$(SlotName)\"` to the commands corrected the target." },
      { type: "h3", text: "3. The rule existed, but SCM was not using it" },
      { type: "p", text: "The next attempt was even more confusing." },
      { type: "p", text: "The rule was visible in the portal for the correct slot, yet the deployment was still returning 403." },
      { type: "p", text: "The answer was on the slot's Networking > Access restriction page. Under the Advanced tool site settings, Use main site rules was enabled." },
      { type: "p", text: "I had been adding the temporary rule directly to the SCM-specific rule list using `--scm-site true`. Since SCM was inheriting the main site's access rules, the list I was modifying was not the effective one." },
      { type: "p", text: "I removed `--scm-site true`, allowing the command to modify the slot's main site rules instead." },
      { type: "p", text: "The next deployment worked." },
      { type: "p", text: "The change was small, but the distinction between a configured rule and an effective rule was the key to the entire problem." },
      { type: "h2", text: "Adapting the scripts to your environment" },
      { type: "p", text: "The right command depends on where your application deploys and which rule list SCM actually uses." },
      { type: "table", head: ["Configuration", "What to change"], rows: [["Deployment to the main app, without a slot", "Remove the `--slot` argument from all commands."], ["Deployment to a named slot", "Keep the `--slot` argument and verify its value."], ["SCM inherits main site rules", "Use the main site rule list, as in the scripts above."], ["SCM uses independent access restrictions", "Add `--scm-site true` to all three access-restriction commands."]] },
      { type: "p", text: "Before changing a script, open the networking configuration for the exact app or slot and verify which rule list is effective." },
      { type: "h2", text: "The smaller problems along the way" },
      { type: "p", text: "Not every error was caused by networking. A few were classic release configuration mistakes that looked unrelated at first." },
      { type: "table", head: ["Symptom", "What fixed it"], rows: [["PowerShell reported that `WebAppName` was not recognized, followed by a missing CLI argument.", "Define the Azure DevOps variable with the correct stage scope. Otherwise the unresolved macro can be interpreted as a PowerShell expression."], ["Changes to tasks or variables did not appear in a redeployment.", "Create a new release. An existing classic release retains its pipeline snapshot."], ["The cleanup command failed when the rule did not exist.", "Handle missing-rule cleanup safely, while ensuring genuine removal failures are investigated."], ["The CLI task tried to find a file named \"inline script\".", "Set Script Location to Inline script rather than Script path."]] },
      { type: "p", text: "Reading the actual command output rather than the final error summary helped identify these problems. A generic \"exit code 1\" message rarely explains what has gone wrong." },
      { type: "h2", text: "Would I use this in production?" },
      { type: "p", text: "I would use this approach for development and test environments where Microsoft-hosted agents are a practical requirement and introducing private networking is not justified." },
      { type: "p", text: "For production, particularly sensitive or regulated applications, I would prefer a private deployment path." },
      { type: "table", head: ["Approach", "Trade-off"], rows: [["Temporary single-IP rule", "No additional agent infrastructure, with a limited public access window during deployment."], ["Permanent Azure regional IP allow-list", "Broad, persistent exposure to shared IP ranges; not an approach I would recommend for this case."], ["VNet-connected self-hosted agent or Managed DevOps Pool with a private endpoint", "Additional compute, configuration and maintenance, but can eliminate public SCM exposure with the appropriate private connectivity and DNS configuration."]] },
      { type: "p", text: "The temporary-rule approach also has limitations worth understanding:" },
      { type: "ul", items: ["Public IP discovery relies on a third-party service.", "An agent that is abruptly terminated may never execute cleanup, leaving the rule in place.", "If SCM inherits the main site's rules, the temporary access can apply to the application endpoint as well as the deployment endpoint.", "The fixed rule name `ado-agent` is shared by releases targeting the same slot. Serialize releases to that slot to avoid one deployment removing another's access."] },
      { type: "p", text: "For a more mature implementation, I would also consider independent cleanup monitoring and stronger verification that no temporary rules remain." },
      { type: "p", text: "A temporary rule is an operational compromise, not a substitute for private connectivity or a guarantee that an endpoint remains inaccessible." },
      { type: "h2", text: "What I took away from this" },
      { type: "p", text: "Looking back, the actual deployment fix was the smallest part of the problem." },
      { type: "p", text: "The harder part was following the request through the system: which pipeline executed it, which machine sent it, which slot received it, and which network rules evaluated it." },
      { type: "p", text: "Three questions would have saved me most of that troubleshooting:" },
      { type: "ul", items: ["Which agent is actually deploying the application?", "Which App Service or deployment slot is it targeting?", "Which access restriction list is actually being enforced?"] },
      { type: "p", text: "Those questions apply well beyond Azure DevOps." },
      { type: "p", text: "As developers, we often start troubleshooting by changing code or scripts. Sometimes the better first step is to understand the configuration that already exists." },
      { type: "p", text: "For our release pipeline, the outcome was exactly what we needed: deployment access was granted temporarily, our existing deployment task remained intact, and the rule was removed at the end of the successful release." },
      { type: "p", text: "We didn't need to weaken our long-term access policy to get the deployment working again." },
      { type: "p", text: "If you've encountered a similar issue, especially with private endpoints, self-hosted agents or Managed DevOps Pools, I'd be interested to hear what worked for you." },
      { type: "h2", text: "References" },
      { type: "links", items: [{"label": "Dan Rios: Azure DevOps Pipeline deployments to Azure App Services with Access Restrictions", "href": "https://dev.to/riosengineer/azure-devops-pipeline-deployments-to-azure-app-services-with-access-restrictions-26jd", "note": "the inspiration for the temporary access rule pattern"}, {"label": "Microsoft Learn: az webapp config access-restriction", "href": "https://learn.microsoft.com/en-us/cli/azure/webapp/config/access-restriction", "note": "Azure CLI reference"}, {"label": "Microsoft Learn: Microsoft-hosted agents", "href": "https://learn.microsoft.com/en-us/azure/devops/pipelines/agents/hosted", "note": "hosted agent networking and IP ranges"}, {"label": "Microsoft: New IP address ranges with Service Tags for Azure DevOps Services", "href": "https://devblogs.microsoft.com/devops/new-ip-address-ranges-with-service-tags-for-azure-devops-services/", "note": ""}, {"label": "Microsoft: How to deploy your web app from Azure Pipeline with restricted access", "href": "https://techcommunity.microsoft.com/t5/apps-on-azure-blog/how-to-deploy-your-web-app-from-azure-pipeline-with-restricted/ba-p/3249054", "note": ""}] },
      { type: "p", text: "Written by Elanchezhiyan P (CodeByElan.in). I share practical engineering lessons from working with .NET, Azure, AI and full-stack development." },
    ],
  },
];

/** Reading time from the article's own words, at 200 a minute. */
export const readTime = (article: Article): string => {
  const words = JSON.stringify(article.blocks).split(/\s+/).length;
  return `${Math.ceil(words / 200)} min read`;
};

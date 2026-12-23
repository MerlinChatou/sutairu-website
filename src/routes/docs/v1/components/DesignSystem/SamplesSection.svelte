<!--
  Sample screens: the tokens and components put together, so the theme's
  overall feel can be judged (and given to Google Stitch as a reference).
-->
<script>
  const ACTIVITY = [
    { who: "Ada", what: "published the Swiss theme", when: "2m", icon: "i-check", tone: "bg-green/15 text-green" },
    { who: "Linus", what: "commented on Button states", when: "1h", icon: "i-envelope", tone: "bg-accent/15 text-accent" },
    { who: "Grace", what: "flagged a contrast issue", when: "3h", icon: "i-warning", tone: "bg-orange/15 text-orange" },
  ];
</script>

<div class="d-grid xl:grid-cols-[2fr_3fr] gap-6">
  <!-- Sign in -->
  <div class="bg-page border r-4 p-8 flex-x jc-center ai-center">
    <div class="card w-full max-w-xs">
      <div class="body flex-y gap-4 p-6">
        <div class="flex-y ai-center gap-2 text-center">
          <i class="icon i-sutairu fs-3xl text-white bg-accent r-2"></i>
          <h3 class="h4 my-0">Welcome back</h3>
          <p class="fs-sm text-body my-0">Sign in to continue to your workspace.</p>
        </div>
        <div>
          <label class="input-label" for="ds-sample-email">Email</label>
          <input class="input" id="ds-sample-email" type="email" placeholder="you@company.com" />
        </div>
        <div>
          <div class="flex-x jc-between ai-baseline">
            <label class="input-label" for="ds-sample-password">Password</label>
            <a href="#samples" class="fs-xs">Forgot?</a>
          </div>
          <input class="input" id="ds-sample-password" type="password" placeholder="••••••••" autocomplete="off" />
        </div>
        <button type="button" class="btn btn-primary w-full">Sign in</button>
        <p class="fs-sm text-body text-center my-0">No account? <a href="#samples">Create one</a></p>
      </div>
    </div>
  </div>

  <!-- Dashboard -->
  <div class="bg-page border r-4 ov-hidden flex-y">
    <div class="bg-container bb-1 px-5 py-3 flex-x jc-between ai-center gap-3">
      <div class="flex-x ai-center gap-2">
        <i class="icon i-sutairu fs-xl text-white bg-accent r-1"></i>
        <span class="ff-title fw-bold text-title">Acme</span>
        <span class="text-body fs-sm d-none sm:d-inline">/ Overview</span>
      </div>
      <div class="flex-x ai-center gap-2">
        <button type="button" class="btn btn-neutral r-pill p-2" aria-label="Notifications"><i class="icon i-bell"></i></button>
        <span class="bg-accent/15 text-accent r-pill w-8 h-8 flex-x jc-center ai-center fs-xs fw-bold">AL</span>
      </div>
    </div>
    <div class="p-5 flex-y gap-5">
      <div class="flex-x jc-between ai-center fw-wrap gap-3">
        <div>
          <h3 class="h4 my-0">Good morning, Ada</h3>
          <p class="fs-sm text-body my-0">Here is what happened this week.</p>
        </div>
        <button type="button" class="btn btn-primary gap-2"><i class="icon i-plus"></i>New report</button>
      </div>
      <div class="d-grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="card"><div class="body flex-y gap-1">
          <span class="fs-xs text-body tt-upper ls-sm">Revenue</span>
          <span class="ff-title fs-2xl fw-bold text-title">€24.8k</span>
          <span class="fs-xs text-green">+8.1% vs last week</span>
        </div></div>
        <div class="card"><div class="body flex-y gap-1">
          <span class="fs-xs text-body tt-upper ls-sm">Orders</span>
          <span class="ff-title fs-2xl fw-bold text-title">1,284</span>
          <span class="fs-xs text-green">+3.2%</span>
        </div></div>
        <div class="card"><div class="body flex-y gap-1">
          <span class="fs-xs text-body tt-upper ls-sm">Refunds</span>
          <span class="ff-title fs-2xl fw-bold text-title">12</span>
          <span class="fs-xs text-red">+2 since Monday</span>
        </div></div>
      </div>
      <div class="card">
        <div class="header flex-x jc-between ai-center">
          <h4 class="h6 my-0">Recent activity</h4>
          <button type="button" class="btn btn-link fs-sm p-0">View all</button>
        </div>
        <div class="body flex-y gap-3">
          {#each ACTIVITY as item (item.who)}
            <div class="flex-x ai-center gap-3">
              <span class="{item.tone} r-pill w-8 h-8 flex-x jc-center ai-center"><i class="icon {item.icon}"></i></span>
              <p class="my-0 fs-sm grow-1"><strong class="text-title">{item.who}</strong> {item.what}</p>
              <span class="fs-xs text-body">{item.when}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>

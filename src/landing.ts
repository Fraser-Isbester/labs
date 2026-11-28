export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>fraser.isbester.com/labs</title>
<meta name="description" content="Tools, experiments, and side projects by Fraser Isbester." />
<style>
  :root {
    --bg:     #07090f;
    --bg2:    #0c0f1a;
    --line:   rgba(100,120,180,.12);
    --ink:    #e8eeff;
    --muted:  #7a84a8;
    --dim:    #3d4668;
    --accent: #6ee7b7;
    --mono: "SFMono-Regular",ui-monospace,"JetBrains Mono",Menlo,Consolas,monospace;
    --sans: -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",sans-serif;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  body{
    background:var(--bg);
    color:var(--ink);
    font-family:var(--sans);
    min-height:100vh;
    -webkit-font-smoothing:antialiased;
  }
  a{color:inherit;text-decoration:none}

  .wrap{max-width:880px;margin:0 auto;padding:0 24px}

  nav{
    padding:22px 0;
    font-family:var(--mono);
    font-size:13px;
    color:var(--muted);
    border-bottom:1px solid var(--line);
  }
  nav .accent{color:var(--accent)}

  header{padding:72px 0 56px}
  header h1{
    font-size:clamp(36px,6vw,56px);
    font-weight:800;
    letter-spacing:-.03em;
    margin-bottom:14px;
  }
  header p{
    color:var(--muted);
    font-size:18px;
    max-width:50ch;
    line-height:1.6;
  }

  .grid{
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(260px,1fr));
    gap:16px;
    padding-bottom:80px;
  }

  .card{
    display:block;
    background:var(--bg2);
    border:1px solid var(--line);
    border-radius:14px;
    padding:28px;
    transition:border-color .2s,transform .2s;
  }
  .card:hover{
    border-color:rgba(110,231,183,.3);
    transform:translateY(-3px);
  }
  .card-emoji{
    font-size:28px;
    margin-bottom:16px;
    display:block;
  }
  .card-title{
    font-family:var(--mono);
    font-size:16px;
    font-weight:700;
    margin-bottom:10px;
  }
  .card-desc{
    font-size:14px;
    color:var(--muted);
    line-height:1.6;
    margin-bottom:20px;
  }
  .card-link{
    font-family:var(--mono);
    font-size:12px;
    color:var(--accent);
    letter-spacing:.04em;
  }

  footer{
    border-top:1px solid var(--line);
    padding:32px 0;
    font-family:var(--mono);
    font-size:13px;
    color:var(--dim);
  }
  footer a:hover{color:var(--muted)}
</style>
</head>
<body>
<div class="wrap">
  <nav>fraser.isbester.com<span class="accent">/labs</span></nav>

  <header>
    <h1>labs</h1>
    <p>Tools, experiments, and side projects.</p>
  </header>

  <div class="grid">
    <a class="card" href="/labs/tusk/">
      <span class="card-emoji">🐘</span>
      <div class="card-title">tusk</div>
      <p class="card-desc">A k9s-style terminal UI for real-time PostgreSQL monitoring and management.</p>
      <span class="card-link">/labs/tusk →</span>
    </a>
    <a class="card" href="/labs/inferenced/">
      <span class="card-emoji">⚡</span>
      <div class="card-title">inferenced</div>
      <p class="card-desc">Developer endpoint management for the AI era — observe, govern, and optimize inference.</p>
      <span class="card-link">/labs/inferenced →</span>
    </a>
    <a class="card" href="/labs/pickleball/">
      <span class="card-emoji">🏓</span>
      <div class="card-title">pickleball</div>
      <p class="card-desc">Tournament scheduler — generate optimally balanced rounds for any number of players.</p>
      <span class="card-link">/labs/pickleball →</span>
    </a>
    <a class="card" href="/labs/cloudsql-autoscaler/">
      <span class="card-emoji">🛢️</span>
      <div class="card-title">cloudsql-autoscaler</div>
      <p class="card-desc">An autoscaling controller for GCP Cloud SQL DB instances.</p>
      <span class="card-link">/labs/cloudsql-autoscaler →</span>
    </a>
    <a class="card" href="/labs/muncheni/">
      <span class="card-emoji">🔭</span>
      <div class="card-title">muncheni</div>
      <p class="card-desc">Open-source LLM inference on llm-d, with a trace of every request for every customer.</p>
      <span class="card-link">/labs/muncheni →</span>
    </a>
    <a class="card" href="/labs/airspace/">
      <span class="card-emoji">🛩️</span>
      <div class="card-title">airspace</div>
      <p class="card-desc">A 3D map of United States airspace from official FAA, NOAA and USGS data.</p>
      <span class="card-link">/labs/airspace →</span>
    </a>
  </div>

  <footer>
    <a href="https://github.com/Fraser-Isbester">github.com/fraser-isbester</a>
  </footer>
</div>
</body>
</html>
`;

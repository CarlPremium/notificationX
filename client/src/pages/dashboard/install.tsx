import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Check, Copy, Code, Globe, Zap, Settings, Download, FolderDown, ExternalLink, 
  ArrowRight, Database, Webhook, Shield, Smartphone, Bell
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { 
  SiWordpress, SiShopify, SiWebflow, SiWix, SiNextdotjs, SiReact, SiGithub,
  SiVuedotjs, SiNuxtdotjs, SiSvelte, SiAngular, SiAstro, SiRemix, SiGatsby,
  SiSquarespace
} from "react-icons/si";

const PROJECT_ID = "px_demo_123abc";

interface Platform {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  category: "nocode" | "frontend" | "fullstack";
  popular?: boolean;
}

const platforms: Platform[] = [
  { id: "html", name: "HTML / Any Website", icon: <Code className="h-5 w-5" />, description: "Works with any HTML website", category: "nocode", popular: true },
  { id: "wordpress", name: "WordPress", icon: <SiWordpress className="h-5 w-5" />, description: "Add to theme or plugin", category: "nocode", popular: true },
  { id: "shopify", name: "Shopify", icon: <SiShopify className="h-5 w-5" />, description: "Add to theme.liquid", category: "nocode", popular: true },
  { id: "webflow", name: "Webflow", icon: <SiWebflow className="h-5 w-5" />, description: "Custom code embed", category: "nocode" },
  { id: "wix", name: "Wix", icon: <SiWix className="h-5 w-5" />, description: "Add via Velo or custom code", category: "nocode" },
  { id: "squarespace", name: "Squarespace", icon: <SiSquarespace className="h-5 w-5" />, description: "Code injection", category: "nocode" },
  { id: "carrd", name: "Carrd", icon: <Globe className="h-5 w-5" />, description: "Embed component", category: "nocode" },
  { id: "bubble", name: "Bubble", icon: <Globe className="h-5 w-5" />, description: "HTML element", category: "nocode" },
  { id: "weebly", name: "Weebly", icon: <Globe className="h-5 w-5" />, description: "Embed code element", category: "nocode" },
  { id: "framer", name: "Framer", icon: <Globe className="h-5 w-5" />, description: "Custom code component", category: "nocode" },
  { id: "react", name: "React", icon: <SiReact className="h-5 w-5" />, description: "useEffect hook", category: "frontend", popular: true },
  { id: "vue", name: "Vue.js", icon: <SiVuedotjs className="h-5 w-5" />, description: "onMounted lifecycle", category: "frontend", popular: true },
  { id: "svelte", name: "Svelte", icon: <SiSvelte className="h-5 w-5" />, description: "onMount function", category: "frontend" },
  { id: "angular", name: "Angular", icon: <SiAngular className="h-5 w-5" />, description: "ngOnInit lifecycle", category: "frontend" },
  { id: "nextjs", name: "Next.js", icon: <SiNextdotjs className="h-5 w-5" />, description: "Script component", category: "fullstack", popular: true },
  { id: "nuxt", name: "Nuxt.js", icon: <SiNuxtdotjs className="h-5 w-5" />, description: "useHead composable", category: "fullstack", popular: true },
  { id: "astro", name: "Astro", icon: <SiAstro className="h-5 w-5" />, description: "Script tag in layout", category: "fullstack" },
  { id: "remix", name: "Remix", icon: <SiRemix className="h-5 w-5" />, description: "Scripts component", category: "fullstack" },
  { id: "gatsby", name: "Gatsby", icon: <SiGatsby className="h-5 w-5" />, description: "gatsby-ssr.js", category: "fullstack" },
  { id: "sveltekit", name: "SvelteKit", icon: <SiSvelte className="h-5 w-5" />, description: "+layout.svelte", category: "fullstack" },
];

type Position = "bottom-left" | "bottom-right" | "top-left" | "top-right";
type Theme = "light" | "dark" | "gradient" | "glass" | "glass-dark" | "minimal" | "accent";

function getBaseUrl(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return "https://your-domain.com";
}

function generateScriptTag(projectId: string, position: Position, theme: Theme): string {
  const baseUrl = getBaseUrl();
  return `<script src="${baseUrl}/widget.js" data-notifyx-id="${projectId}" data-position="${position}" data-theme="${theme}"></script>`;
}

function generateCodeSnippets(projectId: string, position: Position, theme: Theme) {
  const baseUrl = getBaseUrl();
  const scriptTag = generateScriptTag(projectId, position, theme);

  return {
    html: `<!-- Add this before the closing </body> tag -->
${scriptTag}`,

    wordpress: `<!-- Add this to your theme's footer.php before </body> -->
<!-- Or use a plugin like "Insert Headers and Footers" -->
${scriptTag}

<!-- Alternative: Add to functions.php -->
<?php
function add_notifyx_widget() {
    echo '${scriptTag.replace(/'/g, "\\'")}';
}
add_action('wp_footer', 'add_notifyx_widget');
?>`,

    shopify: `<!-- Add this to your theme.liquid file before </body> -->
<!-- Go to Online Store > Themes > Edit Code > Layout > theme.liquid -->
${scriptTag}`,

    webflow: `<!-- Add this via Project Settings > Custom Code > Footer Code -->
<!-- Or use an Embed element on specific pages -->
${scriptTag}`,

    wix: `<!-- Option 1: Add via Wix Editor -->
<!-- Settings > Advanced > Custom Code > Add to Body (end) -->
${scriptTag}

<!-- Option 2: Using Velo (formerly Wix Code) -->
// Add to masterPage.js
$w.onReady(function () {
    $w('#html1').postMessage({
        type: 'loadNotifyX',
        projectId: '${projectId}'
    });
});`,

    squarespace: `<!-- Add via Settings > Advanced > Code Injection > Footer -->
${scriptTag}`,

    carrd: `<!-- Add an Embed component -->
<!-- 1. Add an Embed element to your page -->
<!-- 2. Set Type to "Code" -->
<!-- 3. Paste this code: -->
${scriptTag}`,

    bubble: `<!-- Add an HTML element to your page -->
<!-- 1. Add an HTML element -->
<!-- 2. Paste this code: -->
${scriptTag}`,

    weebly: `<!-- Add via Settings > SEO > Footer Code -->
<!-- Or use an Embed Code element -->
${scriptTag}`,

    framer: `// Add a Code component to your canvas
// Paste the script URL and attributes

<script
  src="${baseUrl}/widget.js"
  data-notifyx-id="${projectId}"
  data-position="${position}"
  data-theme="${theme}"
/>`,

    react: `// App.tsx or your root component
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '${baseUrl}/widget.js';
    script.setAttribute('data-notifyx-id', '${projectId}');
    script.setAttribute('data-position', '${position}');
    script.setAttribute('data-theme', '${theme}');
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
      window.NotifyX?.destroy();
    };
  }, []);

  return <div>{/* Your app */}</div>;
}

// TypeScript declaration
declare global {
  interface Window {
    NotifyX?: {
      init: (options: any) => void;
      destroy: () => void;
      show: () => void;
      stop: () => void;
      start: () => void;
    };
  }
}`,

    vue: `<!-- App.vue or your root component -->
<script setup>
import { onMounted, onUnmounted } from 'vue';

let script = null;

onMounted(() => {
  script = document.createElement('script');
  script.src = '${baseUrl}/widget.js';
  script.setAttribute('data-notifyx-id', '${projectId}');
  script.setAttribute('data-position', '${position}');
  script.setAttribute('data-theme', '${theme}');
  script.async = true;
  document.body.appendChild(script);
});

onUnmounted(() => {
  if (script) {
    document.body.removeChild(script);
    window.NotifyX?.destroy();
  }
});
</script>

<template>
  <div><!-- Your app --></div>
</template>`,

    svelte: `<!-- +layout.svelte or App.svelte -->
<script>
  import { onMount, onDestroy } from 'svelte';
  
  let script;
  
  onMount(() => {
    script = document.createElement('script');
    script.src = '${baseUrl}/widget.js';
    script.setAttribute('data-notifyx-id', '${projectId}');
    script.setAttribute('data-position', '${position}');
    script.setAttribute('data-theme', '${theme}');
    script.async = true;
    document.body.appendChild(script);
  });
  
  onDestroy(() => {
    if (script) {
      document.body.removeChild(script);
      window.NotifyX?.destroy();
    }
  });
</script>

<slot />`,

    angular: `// app.component.ts
import { Component, OnInit, OnDestroy, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>'
})
export class AppComponent implements OnInit, OnDestroy {
  private script: HTMLScriptElement | null = null;

  constructor(
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit() {
    this.script = this.renderer.createElement('script');
    this.script.src = '${baseUrl}/widget.js';
    this.script.setAttribute('data-notifyx-id', '${projectId}');
    this.script.setAttribute('data-position', '${position}');
    this.script.setAttribute('data-theme', '${theme}');
    this.script.async = true;
    this.renderer.appendChild(this.document.body, this.script);
  }

  ngOnDestroy() {
    if (this.script) {
      this.renderer.removeChild(this.document.body, this.script);
      (window as any).NotifyX?.destroy();
    }
  }
}`,

    nextjs: `// app/layout.tsx (App Router)
import Script from 'next/script';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="${baseUrl}/widget.js"
          data-notifyx-id="${projectId}"
          data-position="${position}"
          data-theme="${theme}"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}

// For Pages Router, use pages/_app.tsx:
// import Script from 'next/script';
// 
// export default function App({ Component, pageProps }) {
//   return (
//     <>
//       <Component {...pageProps} />
//       <Script src="${baseUrl}/widget.js" ... />
//     </>
//   );
// }`,

    nuxt: `<!-- nuxt.config.ts -->
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        {
          src: '${baseUrl}/widget.js',
          'data-notifyx-id': '${projectId}',
          'data-position': '${position}',
          'data-theme': '${theme}',
          async: true,
          body: true
        }
      ]
    }
  }
});

// Or use useHead in a component/layout:
// useHead({
//   script: [{ src: '${baseUrl}/widget.js', ... }]
// })`,

    astro: `---
// src/layouts/Layout.astro
---
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
  </head>
  <body>
    <slot />
    <script
      src="${baseUrl}/widget.js"
      data-notifyx-id="${projectId}"
      data-position="${position}"
      data-theme="${theme}"
      is:inline
    ></script>
  </body>
</html>`,

    remix: `// app/root.tsx
import { Scripts, LiveReload, Outlet } from "@remix-run/react";

export default function App() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Outlet />
        <script
          src="${baseUrl}/widget.js"
          data-notifyx-id="${projectId}"
          data-position="${position}"
          data-theme="${theme}"
          async
        />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}`,

    gatsby: `// gatsby-ssr.js
import React from "react";

export const onRenderBody = ({ setPostBodyComponents }) => {
  setPostBodyComponents([
    <script
      key="notifyx"
      src="${baseUrl}/widget.js"
      data-notifyx-id="${projectId}"
      data-position="${position}"
      data-theme="${theme}"
      async
    />
  ]);
};`,

    sveltekit: `<!-- src/routes/+layout.svelte -->
<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  
  let script;
  
  onMount(() => {
    if (browser) {
      script = document.createElement('script');
      script.src = '${baseUrl}/widget.js';
      script.setAttribute('data-notifyx-id', '${projectId}');
      script.setAttribute('data-position', '${position}');
      script.setAttribute('data-theme', '${theme}');
      script.async = true;
      document.body.appendChild(script);
    }
  });
  
  onDestroy(() => {
    if (browser && script) {
      document.body.removeChild(script);
      window.NotifyX?.destroy();
    }
  });
</script>

<slot />`,
  };
}

export default function InstallPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<string>("html");
  const [position, setPosition] = useState<Position>("bottom-left");
  const [theme, setTheme] = useState<Theme>("light");
  const { toast } = useToast();

  const codeSnippets = generateCodeSnippets(PROJECT_ID, position, theme);

  const handleCopy = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    toast({
      title: "Copied to clipboard",
      description: `${label} code copied successfully.`,
    });
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const CodeBlock = ({
    code,
    label,
  }: {
    code: string;
    label: string;
  }) => (
    <div className="relative group">
      <pre className="p-4 overflow-x-auto text-sm font-mono bg-muted/30 rounded-md border border-border whitespace-pre-wrap break-all">
        <code>{code}</code>
      </pre>
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => handleCopy(code, label)}
        data-testid={`button-copy-${label.toLowerCase().replace(/\s+/g, "-")}`}
      >
        {copiedCode === label ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </Button>
    </div>
  );

  const currentPlatform = platforms.find(p => p.id === selectedPlatform);
  const popularPlatforms = platforms.filter(p => p.popular);

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-5xl mx-auto">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Code className="h-6 w-6 text-primary" />
          <h1 className="font-bold text-2xl md:text-3xl">Install Widget</h1>
        </div>
        <p className="text-muted-foreground">
          Add NotifyX to any website in minutes - just copy, paste, and you're done
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="border-card-border bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <span className="font-semibold">Step 1</span>
            </div>
            <h3 className="font-medium mb-1">Connect Your Data</h3>
            <p className="text-sm text-muted-foreground">
              Set up webhooks or use our integrations to feed real-time data
            </p>
          </CardContent>
        </Card>
        <Card className="border-card-border bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <Copy className="h-5 w-5 text-primary" />
              </div>
              <span className="font-semibold">Step 2</span>
            </div>
            <h3 className="font-medium mb-1">Copy the Script</h3>
            <p className="text-sm text-muted-foreground">
              Choose your platform below and copy the one-line code snippet
            </p>
          </CardContent>
        </Card>
        <Card className="border-card-border bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <span className="font-semibold">Step 3</span>
            </div>
            <h3 className="font-medium mb-1">Watch It Work</h3>
            <p className="text-sm text-muted-foreground">
              Notifications start appearing automatically on your site
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-card-border border-primary/30 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">Your Project ID</h3>
              <p className="text-sm text-muted-foreground mt-1">
                This unique ID identifies your project for all notifications
              </p>
            </div>
            <div className="flex items-center gap-2">
              <code className="px-4 py-2 bg-background rounded-md border border-border text-sm font-mono">
                {PROJECT_ID}
              </code>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleCopy(PROJECT_ID, "Project ID")}
                data-testid="button-copy-project-id"
              >
                {copiedCode === "Project ID" ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
              <Badge variant="secondary">Demo</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="font-semibold text-lg mb-3">Quick Start - Popular Platforms</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {popularPlatforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setSelectedPlatform(platform.id)}
              className={`p-4 rounded-lg border text-center transition-all hover-elevate ${
                selectedPlatform === platform.id
                  ? "border-primary bg-primary/5"
                  : "border-border"
              }`}
              data-testid={`button-quick-${platform.id}`}
            >
              <div className="flex flex-col items-center gap-2">
                <div className={selectedPlatform === platform.id ? "text-primary" : "text-muted-foreground"}>
                  {platform.icon}
                </div>
                <span className="text-sm font-medium">{platform.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Card className="border-card-border">
        <CardHeader className="pb-4">
          <h3 className="font-semibold text-lg">Customize Widget Settings</h3>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Position</label>
              <Select value={position} onValueChange={(v) => setPosition(v as Position)}>
                <SelectTrigger data-testid="select-position">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bottom-left">Bottom Left</SelectItem>
                  <SelectItem value="bottom-right">Bottom Right</SelectItem>
                  <SelectItem value="top-left">Top Left</SelectItem>
                  <SelectItem value="top-right">Top Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Theme</label>
              <Select value={theme} onValueChange={(v) => setTheme(v as Theme)}>
                <SelectTrigger data-testid="select-theme">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="minimal">Minimal</SelectItem>
                  <SelectItem value="gradient">Gradient</SelectItem>
                  <SelectItem value="accent">Accent Border</SelectItem>
                  <SelectItem value="glass">Apple Glass</SelectItem>
                  <SelectItem value="glass-dark">Apple Glass Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg border border-border">
            <p className="text-sm font-medium mb-2">Your Script Tag:</p>
            <code className="text-xs font-mono text-muted-foreground break-all">
              {generateScriptTag(PROJECT_ID, position, theme)}
            </code>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => handleCopy(generateScriptTag(PROJECT_ID, position, theme), "Script tag")}
              data-testid="button-copy-script"
            >
              {copiedCode === "Script tag" ? (
                <>
                  <Check className="h-3.5 w-3.5 mr-2 text-emerald-500" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 mr-2" />
                  Copy Script
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-card-border">
        <CardHeader className="pb-4">
          <h3 className="font-semibold text-lg">All Platforms & Frameworks</h3>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs defaultValue="nocode">
            <TabsList>
              <TabsTrigger value="nocode" data-testid="tab-nocode">No-Code</TabsTrigger>
              <TabsTrigger value="frontend" data-testid="tab-frontend">Frontend</TabsTrigger>
              <TabsTrigger value="fullstack" data-testid="tab-fullstack">Full-Stack</TabsTrigger>
            </TabsList>
            <TabsContent value="nocode" className="mt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {platforms.filter(p => p.category === "nocode").map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`p-3 rounded-lg border text-left transition-all hover-elevate ${
                      selectedPlatform === platform.id
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                    data-testid={`button-platform-${platform.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="text-muted-foreground flex-shrink-0">{platform.icon}</div>
                      <span className="font-medium text-sm truncate">{platform.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="frontend" className="mt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {platforms.filter(p => p.category === "frontend").map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`p-3 rounded-lg border text-left transition-all hover-elevate ${
                      selectedPlatform === platform.id
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                    data-testid={`button-platform-${platform.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="text-muted-foreground flex-shrink-0">{platform.icon}</div>
                      <span className="font-medium text-sm">{platform.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="fullstack" className="mt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {platforms.filter(p => p.category === "fullstack").map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`p-3 rounded-lg border text-left transition-all hover-elevate ${
                      selectedPlatform === platform.id
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                    data-testid={`button-platform-${platform.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="text-muted-foreground flex-shrink-0">{platform.icon}</div>
                      <span className="font-medium text-sm">{platform.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {currentPlatform && (
        <Card className="border-card-border">
          <CardHeader className="flex flex-row items-center gap-3 pb-4">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">{currentPlatform.icon}</div>
            <div>
              <h3 className="font-semibold text-lg">{currentPlatform.name} Installation</h3>
              <p className="text-sm text-muted-foreground">{currentPlatform.description}</p>
            </div>
          </CardHeader>
          <CardContent>
            <CodeBlock
              code={codeSnippets[selectedPlatform as keyof typeof codeSnippets] || codeSnippets.html}
              label={`${currentPlatform.name} code`}
            />
          </CardContent>
        </Card>
      )}

      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center gap-3 pb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Database className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Connect Your Data</h3>
            <p className="text-sm text-muted-foreground">Feed real-time events to power your notifications</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Webhook className="h-5 w-5 text-primary" />
                  <h4 className="font-medium">Webhooks</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Send events from any backend via simple HTTP POST requests
                </p>
                <Badge variant="secondary">Any Platform</Badge>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <SiShopify className="h-5 w-5 text-[#96bf48]" />
                  <h4 className="font-medium">Shopify</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Automatic order and checkout notifications
                </p>
                <Badge variant="secondary">E-commerce</Badge>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="h-5 w-5 text-[#635bff]" />
                  <h4 className="font-medium">Stripe</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Payment and subscription notifications
                </p>
                <Badge variant="secondary">Payments</Badge>
              </CardContent>
            </Card>
          </div>
          <Button variant="outline" asChild>
            <a href="/dashboard/integrations" data-testid="link-integrations">
              View All Integrations
              <ArrowRight className="h-4 w-4 ml-2" />
            </a>
          </Button>
        </CardContent>
      </Card>

      <Card className="border-card-border">
        <CardHeader className="pb-4">
          <h3 className="font-semibold text-lg">Manual Initialization (Advanced)</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            For more control, manually initialize the widget with custom options:
          </p>
          <CodeBlock
            code={`<script src="${getBaseUrl()}/widget.js"></script>
<script>
  NotifyX.init({
    projectId: '${PROJECT_ID}',
    position: '${position}',
    theme: '${theme}',
    delay: 3000,        // Initial delay before first notification (ms)
    duration: 5000,     // How long each notification shows (ms)
    interval: 8000,     // Time between notifications (ms)
    mobileEnabled: true // Show on mobile devices
  });
  
  // API Methods
  // NotifyX.stop()   - Pause notifications
  // NotifyX.start()  - Resume notifications  
  // NotifyX.show()   - Manually trigger next notification
</script>`}
            label="Manual initialization"
          />
        </CardContent>
      </Card>

      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center gap-3 pb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Smartphone className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Mobile Responsive</h3>
            <p className="text-sm text-muted-foreground">Optimized for all screen sizes</p>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            NotifyX automatically adapts to mobile devices with touch-friendly interactions
            and responsive layouts. Control mobile visibility per-notification in your dashboard.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Responsive Design</Badge>
            <Badge variant="secondary">Touch Friendly</Badge>
            <Badge variant="secondary">Mobile Toggle</Badge>
          </div>
        </CardContent>
      </Card>

      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center gap-3 pb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Download className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Self-Host Option</h3>
            <p className="text-sm text-muted-foreground">Download and run on your own infrastructure</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="border-border">
              <CardContent className="p-4 flex items-start gap-4">
                <FolderDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Download ZIP</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Files panel → three dots → Download as zip
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="p-4 flex items-start gap-4">
                <SiGithub className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Push to GitHub</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Connect via Version Control tab
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Requires Node.js 20+ and PostgreSQL</span>
          </div>
        </CardContent>
      </Card>

      <Card className="border-card-border border-emerald-500/30 bg-emerald-500/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold">You're All Set!</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Once you've added the script and connected your data source, notifications
                will start appearing automatically. Create custom notification styles in
                the Notifications tab.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

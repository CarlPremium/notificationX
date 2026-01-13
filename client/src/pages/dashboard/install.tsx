import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, Copy, Code, Globe, Zap, Settings, Download, FolderDown, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { SiWordpress, SiShopify, SiWebflow, SiWix, SiNextdotjs, SiReact, SiGithub } from "react-icons/si";

const PROJECT_ID = "px_demo_123abc";

interface Platform {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  category: "nocode" | "code";
}

const platforms: Platform[] = [
  { id: "html", name: "HTML / Any Website", icon: <Code className="h-5 w-5" />, description: "Works with any HTML website", category: "nocode" },
  { id: "wordpress", name: "WordPress", icon: <SiWordpress className="h-5 w-5" />, description: "Add to theme or plugin", category: "nocode" },
  { id: "shopify", name: "Shopify", icon: <SiShopify className="h-5 w-5" />, description: "Add to theme.liquid", category: "nocode" },
  { id: "webflow", name: "Webflow", icon: <SiWebflow className="h-5 w-5" />, description: "Custom code embed", category: "nocode" },
  { id: "wix", name: "Wix", icon: <SiWix className="h-5 w-5" />, description: "Add via Velo or custom code", category: "nocode" },
  { id: "carrd", name: "Carrd", icon: <Globe className="h-5 w-5" />, description: "Embed component", category: "nocode" },
  { id: "bubble", name: "Bubble", icon: <Globe className="h-5 w-5" />, description: "HTML element", category: "nocode" },
  { id: "nextjs", name: "Next.js", icon: <SiNextdotjs className="h-5 w-5" />, description: "Script component", category: "code" },
  { id: "react", name: "React", icon: <SiReact className="h-5 w-5" />, description: "useEffect hook", category: "code" },
];

type Position = "bottom-left" | "bottom-right" | "top-left" | "top-right";
type Theme = "light" | "dark" | "gradient" | "glass" | "glass-dark";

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

    carrd: `<!-- Add an Embed component -->
<!-- 1. Add an Embed element to your page -->
<!-- 2. Set Type to "Code" -->
<!-- 3. Paste this code: -->
${scriptTag}`,

    bubble: `<!-- Add an HTML element to your page -->
<!-- 1. Add an HTML element -->
<!-- 2. Paste this code: -->
${scriptTag}`,

    nextjs: `// app/layout.tsx (App Router) or pages/_app.tsx (Pages Router)
import Script from 'next/script';

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
}`,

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
      if (window.NotifyX) {
        window.NotifyX.destroy();
      }
    };
  }, []);

  return (
    <div>
      {/* Your app content */}
    </div>
  );
}

// Don't forget to add type declaration if using TypeScript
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
        className="absolute top-2 right-2 h-7 px-2 opacity-0 group-hover:opacity-100 transition-opacity"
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

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="font-bold text-2xl md:text-3xl">Install Widget</h1>
        <p className="text-muted-foreground">
          Add NotifyX to any website with a simple script tag
        </p>
      </div>

      <Card className="border-card-border bg-primary/5">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">Your Project ID</h3>
              <p className="text-sm text-muted-foreground mt-1">
                This ID identifies your project for all notifications.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <code className="px-3 py-2 bg-background rounded-md border border-border text-sm font-mono">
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
              <Badge variant="secondary">Demo Mode</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="border-card-border hover-elevate">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">One-Line Setup</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Just paste one script tag - no coding required
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-card-border hover-elevate">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Works Everywhere</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Compatible with all major platforms
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-card-border hover-elevate">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Settings className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Customizable</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Position, theme, and timing options
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
          <h3 className="font-semibold text-lg">Customize Your Widget</h3>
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
                  <SelectItem value="gradient">Gradient</SelectItem>
                  <SelectItem value="glass">Apple Glass</SelectItem>
                  <SelectItem value="glass-dark">Apple Glass Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg border border-border">
            <p className="text-sm font-medium mb-2">Preview Script Tag:</p>
            <code className="text-xs font-mono text-muted-foreground break-all">
              {generateScriptTag(PROJECT_ID, position, theme)}
            </code>
          </div>
        </CardContent>
      </Card>

      <Card className="border-card-border">
        <CardHeader className="pb-4">
          <h3 className="font-semibold text-lg">Choose Your Platform</h3>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs defaultValue="nocode">
            <TabsList>
              <TabsTrigger value="nocode">No-Code Platforms</TabsTrigger>
              <TabsTrigger value="code">Developer Frameworks</TabsTrigger>
            </TabsList>
            <TabsContent value="nocode" className="mt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {platforms.filter(p => p.category === "nocode").map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`p-4 rounded-lg border text-left transition-all hover-elevate ${
                      selectedPlatform === platform.id
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                    data-testid={`button-platform-${platform.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-muted-foreground">{platform.icon}</div>
                      <div>
                        <div className="font-medium text-sm">{platform.name}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="code" className="mt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {platforms.filter(p => p.category === "code").map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`p-4 rounded-lg border text-left transition-all hover-elevate ${
                      selectedPlatform === platform.id
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                    data-testid={`button-platform-${platform.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-muted-foreground">{platform.icon}</div>
                      <div>
                        <div className="font-medium text-sm">{platform.name}</div>
                      </div>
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
            <div className="p-2 rounded-lg bg-muted">{currentPlatform.icon}</div>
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
        <CardHeader className="pb-4">
          <h3 className="font-semibold text-lg">Advanced: Manual Initialization</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            For more control, you can manually initialize the widget with custom options:
          </p>
          <CodeBlock
            code={`<script src="${getBaseUrl()}/widget.js"></script>
<script>
  // Initialize with custom options
  NotifyX.init({
    projectId: '${PROJECT_ID}',
    position: '${position}',
    theme: '${theme}',
    delay: 3000,        // Initial delay before first notification (ms)
    duration: 5000,     // How long each notification shows (ms)
    interval: 8000      // Time between notifications (ms)
  });
</script>`}
            label="Manual initialization"
          />
        </CardContent>
      </Card>

      <Card className="border-card-border">
        <CardHeader className="flex flex-row items-center gap-3 pb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Download className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Download Project Code</h3>
            <p className="text-sm text-muted-foreground">Get the full source code for self-hosting</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Want to host NotifyX yourself? Download the complete source code:
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="border-border">
              <CardContent className="p-4 flex items-start gap-4">
                <div className="p-2 rounded-lg bg-muted">
                  <FolderDown className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Download as ZIP</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    In Replit, click the three dots menu in the Files panel and select "Download as zip"
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border">
              <CardContent className="p-4 flex items-start gap-4">
                <div className="p-2 rounded-lg bg-muted">
                  <SiGithub className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Push to GitHub</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Connect your GitHub account in the Version Control tab
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="p-4 bg-muted/30 rounded-lg border border-border space-y-3">
            <p className="text-sm font-medium">Quick Download Steps:</p>
            <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
              <li>Click the <strong>Files</strong> panel in the left sidebar</li>
              <li>Click the <strong>three dots menu (⋮)</strong> at the top of the file tree</li>
              <li>Select <strong>"Download as zip"</strong></li>
              <li>Extract and run locally with <code className="px-1 py-0.5 bg-muted rounded text-xs">npm install && npm run dev</code></li>
            </ol>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Self-hosting requires Node.js 20+ and PostgreSQL</span>
          </div>
        </CardContent>
      </Card>

      <Card className="border-card-border border-emerald-500/30 bg-emerald-500/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold">That's it!</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Once you've added the script to your website, notifications will start appearing
                automatically. Head to the Dashboard to create custom notifications and connect
                integrations for real-time data.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

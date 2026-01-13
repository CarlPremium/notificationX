import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Copy, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const installationSteps = [
  {
    step: 1,
    title: "Install the package",
    description: "Add NotifyX to your project using your preferred package manager.",
  },
  {
    step: 2,
    title: "Add the component",
    description: "Initialize NotifyX in your application's root component.",
  },
  {
    step: 3,
    title: "Track events",
    description: "Start tracking purchases, sign-ups, and custom events.",
  },
];

const codeExamples = {
  install: {
    npm: "npm install @notifyx/react",
    yarn: "yarn add @notifyx/react",
    pnpm: "pnpm add @notifyx/react",
  },
  nextjs: `// app/layout.tsx or pages/_app.tsx
import { NotifyX } from '@notifyx/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <NotifyX projectId="px_demo_123abc" />
        {children}
      </body>
    </html>
  );
}`,
  react: `// App.tsx or index.tsx
import { NotifyX } from '@notifyx/react';

function App() {
  return (
    <>
      <NotifyX projectId="px_demo_123abc" />
      {/* Your app components */}
    </>
  );
}`,
  tracking: `// Track a purchase event
import { notifyx } from '@notifyx/react';

async function handlePurchase(order) {
  // After successful payment
  await notifyx.track('purchase', {
    name: order.customerName,
    location: order.city,
    product: order.productName,
    value: order.total
  });
}

// Track a sign-up event
await notifyx.track('signup', {
  name: 'John Doe',
  location: 'San Francisco'
});

// Track a custom event
await notifyx.track('custom', {
  title: 'New Feature Launch',
  message: 'Check out our latest update!'
});`,
  backend: `// Node.js / Express backend
const { NotifyX } = require('@notifyx/node');

const notifyx = new NotifyX({
  projectId: 'px_demo_123abc',
  apiKey: process.env.NOTIFYX_API_KEY
});

// Track events from your backend
app.post('/api/checkout', async (req, res) => {
  const order = await processPayment(req.body);
  
  await notifyx.track('purchase', {
    name: order.customer.name,
    location: order.customer.city,
    product: order.items[0].name
  });
  
  res.json({ success: true });
});`,
};

export default function InstallPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [installMethod, setInstallMethod] = useState<"npm" | "yarn" | "pnpm">("npm");
  const { toast } = useToast();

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
    language = "javascript",
  }: {
    code: string;
    label: string;
    language?: string;
  }) => (
    <div className="relative group">
      <pre className="p-4 overflow-x-auto text-sm font-mono bg-muted/30 rounded-md border border-border">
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

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="font-bold text-2xl md:text-3xl">Install Code</h1>
        <p className="text-muted-foreground">
          Add NotifyX to your application in just a few steps
        </p>
      </div>

      <Card className="border-card-border bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <h3 className="font-semibold">Your Project ID</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Use this ID to initialize NotifyX in your application.
              </p>
              <div className="mt-4 p-3 bg-background rounded-md border border-border flex items-center justify-between gap-4">
                <code className="text-sm font-mono">px_demo_123abc</code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy("px_demo_123abc", "Project ID")}
                  data-testid="button-copy-project-id"
                >
                  {copiedCode === "Project ID" ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
            <Badge variant="secondary">Demo Mode</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {installationSteps.map((item) => (
          <Card key={item.step} className="border-card-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold">{item.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-card-border">
        <CardHeader className="pb-4">
          <h3 className="font-semibold text-lg">Step 1: Install Package</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs value={installMethod} onValueChange={(v) => setInstallMethod(v as any)}>
            <TabsList>
              <TabsTrigger value="npm">npm</TabsTrigger>
              <TabsTrigger value="yarn">yarn</TabsTrigger>
              <TabsTrigger value="pnpm">pnpm</TabsTrigger>
            </TabsList>
            <TabsContent value="npm" className="mt-4">
              <CodeBlock code={codeExamples.install.npm} label="npm install" />
            </TabsContent>
            <TabsContent value="yarn" className="mt-4">
              <CodeBlock code={codeExamples.install.yarn} label="yarn install" />
            </TabsContent>
            <TabsContent value="pnpm" className="mt-4">
              <CodeBlock code={codeExamples.install.pnpm} label="pnpm install" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="border-card-border">
        <CardHeader className="pb-4">
          <h3 className="font-semibold text-lg">Step 2: Initialize NotifyX</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="nextjs">
            <TabsList>
              <TabsTrigger value="nextjs">Next.js</TabsTrigger>
              <TabsTrigger value="react">React</TabsTrigger>
            </TabsList>
            <TabsContent value="nextjs" className="mt-4">
              <CodeBlock code={codeExamples.nextjs} label="Next.js setup" />
            </TabsContent>
            <TabsContent value="react" className="mt-4">
              <CodeBlock code={codeExamples.react} label="React setup" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="border-card-border">
        <CardHeader className="pb-4">
          <h3 className="font-semibold text-lg">Step 3: Track Events</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="frontend">
            <TabsList>
              <TabsTrigger value="frontend">Frontend</TabsTrigger>
              <TabsTrigger value="backend">Backend (Node.js)</TabsTrigger>
            </TabsList>
            <TabsContent value="frontend" className="mt-4">
              <CodeBlock code={codeExamples.tracking} label="Frontend tracking" />
            </TabsContent>
            <TabsContent value="backend" className="mt-4">
              <CodeBlock code={codeExamples.backend} label="Backend tracking" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="border-card-border border-emerald-500/30 bg-emerald-500/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold">You're all set!</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Once you've completed these steps, your notifications will start appearing
                automatically. Head to the Dashboard to monitor your performance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

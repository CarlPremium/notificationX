import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const codeExamples = {
  nextjs: `// pages/_app.js or app/layout.js
import { NotifyX } from '@notifyx/react';

export default function App({ Component, pageProps }) {
  return (
    <>
      <NotifyX projectId="your-project-id" />
      <Component {...pageProps} />
    </>
  );
}

// Track events anywhere
import { notifyx } from '@notifyx/react';

notifyx.track('purchase', {
  name: 'Sarah',
  location: 'New York',
  product: 'Pro Plan'
});`,
  nodejs: `// Express.js / Node.js
const { NotifyX } = require('@notifyx/node');

const notifyx = new NotifyX({
  projectId: 'your-project-id',
  apiKey: process.env.NOTIFYX_API_KEY
});

// Track events from your backend
app.post('/api/purchase', async (req, res) => {
  await notifyx.track('purchase', {
    name: req.body.customerName,
    location: req.body.location,
    product: req.body.productName
  });
  res.json({ success: true });
});`,
  html: `<!-- Add to your HTML -->
<script src="https://cdn.notifyx.dev/v1.js"></script>
<script>
  window.NotifyX.init('your-project-id');
  
  // Track custom events
  window.NotifyX.track('signup', {
    name: 'John Doe',
    email: 'john@example.com'
  });
</script>`,
};

export function CodeSection() {
  const [activeTab, setActiveTab] = useState("nextjs");
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExamples[activeTab as keyof typeof codeExamples]);
    setCopied(true);
    toast({
      title: "Copied to clipboard",
      description: "Code snippet copied successfully.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 md:py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-6">
            <Badge variant="secondary">Quick Integration</Badge>
            <h2 className="font-semibold text-3xl md:text-4xl">
              Setup in
              <br />
              <span className="text-primary">Under 2 Minutes</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Simple integration that works with any JavaScript framework. Just add one line of code and start showing social proof notifications.
            </p>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <p className="font-medium">Install the package</p>
                  <p className="text-sm text-muted-foreground">npm install @notifyx/react</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <p className="font-medium">Add the component</p>
                  <p className="text-sm text-muted-foreground">Initialize NotifyX in your app</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <p className="font-medium">Track events</p>
                  <p className="text-sm text-muted-foreground">Start tracking purchases, signups, and more</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="border-card-border overflow-hidden">
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="flex items-center justify-between px-4 py-2 border-b border-card-border bg-muted/30">
                  <TabsList className="bg-transparent gap-1 p-0 h-auto">
                    <TabsTrigger
                      value="nextjs"
                      className="data-[state=active]:bg-background px-3 py-1.5 text-xs"
                      data-testid="tab-nextjs"
                    >
                      Next.js
                    </TabsTrigger>
                    <TabsTrigger
                      value="nodejs"
                      className="data-[state=active]:bg-background px-3 py-1.5 text-xs"
                      data-testid="tab-nodejs"
                    >
                      Node.js
                    </TabsTrigger>
                    <TabsTrigger
                      value="html"
                      className="data-[state=active]:bg-background px-3 py-1.5 text-xs"
                      data-testid="tab-html"
                    >
                      HTML
                    </TabsTrigger>
                  </TabsList>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="h-7 px-2"
                    data-testid="button-copy-code"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </Button>
                </div>
                
                {Object.entries(codeExamples).map(([key, code]) => (
                  <TabsContent key={key} value={key} className="m-0">
                    <pre className="p-4 overflow-x-auto text-sm font-mono bg-muted/20">
                      <code className="text-foreground">{code}</code>
                    </pre>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

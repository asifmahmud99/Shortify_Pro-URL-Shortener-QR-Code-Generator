"use client";
import { toast } from "sonner";
import QRCodeDisplay from "@/components/QRCodeDisplay";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Copy, Check, Link as LinkIcon } from "lucide-react";

export default function UrlShortener() {
  const [url, setUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShorten = async () => {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      toast.error("Please enter a valid URL starting with http:// or https://");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://ggwselfqfbwckxtwbjpx.supabase.co/functions/v1/shorten_url",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ url, customCode }),
        },
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Failed to shorten URL");

      const shortCode = data.shortUrl.split("/").pop();
      setShortUrl(`${window.location.origin}/${shortCode}`);

      toast.success("URL shortened successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to shorten URL");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      toast.success("copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Failed to copy");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="border-2 border-neutral-200 shadow-lg">
        <CardContent className="p-6 space-y-4">
          <div>
            <Label
              htmlFor="url"
              className="text-sm font-medium text-neutral-700"
            >
              Enter URL
            </Label>
            <div className="mt-2 relative">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
              <Input
                id="url"
                type="url"
                placeholder="https://example.com/very-long-url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-10 h-12 border-neutral-300 focus:border-green-500 focus:ring-green-500"
              />
            </div>
          </div>

          <div>
            <Label
              htmlFor="custom"
              className="text-sm font-medium text-neutral-700"
            >
              Custom URL (Optional)
            </Label>
            <div className="mt-2">
              <Input
                id="custom"
                type="text"
                placeholder="my-custom-link"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
                className="h-12 rounded-lg border-neutral-300 focus:border-green-500 focus:ring-green-500"
              />
            </div>
          </div>

          <Button
            onClick={handleShorten}
            disabled={loading}
            className="w-full h-12 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
          >
            {" "}
            {loading ? "Shortening..." : "Shorten URL"}
          </Button>

          {shortUrl && (
            <div className="mt-6 p-4 bg-green-50 border-green-200 rounded-lg">
              <Label className="text-sm font-medium text-neutral-700 mb-2 block">
                Your shortened URL
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  value={shortUrl}
                  readOnly
                  className="flex-1 h-10 bg-white border-green-300"
                />
                <Button
                  onClick={handleCopy}
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 border-green-300 hover:bg-green-100"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <Copy className="h-4 w-4 text-neutral-600" />
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {shortUrl && <QRCodeDisplay url={shortUrl} />}
    </div>
  );
}

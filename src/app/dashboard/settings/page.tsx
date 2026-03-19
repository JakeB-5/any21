"use client";

import { useState } from "react";
import { Copy, Check, Eye, EyeOff, Plus, Trash2, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

const SDK_EXAMPLE = `import { Any21 } from 'any21'
const any21 = new Any21({ apiKey: 'any21_...' })

const run = await any21.runs.create({ name: 'My Agent' })
await any21.runs.addEvent(run.id, {
  type: 'llm', name: 'Planning', model: 'gpt-4o',
  tokens: 1500, cost: 0.0089
})
await any21.runs.end(run.id, { status: 'completed' })`;

interface ApiKey {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  active: boolean;
}

const MOCK_KEYS: ApiKey[] = [
  {
    id: "key_1",
    name: "Production",
    key: "any21_prod_sk_9f2a3b4c5d6e7f8a9b0c",
    createdAt: "2026-03-01",
    active: true,
  },
  {
    id: "key_2",
    name: "Development",
    key: "any21_dev_sk_1a2b3c4d5e6f7a8b9c0d",
    createdAt: "2026-03-15",
    active: true,
  },
];

function maskKey(key: string): string {
  if (key.length <= 12) return key;
  return key.slice(0, 12) + "•".repeat(8) + key.slice(-4);
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded hover:bg-slate-700 transition-colors text-slate-400 hover:text-slate-200"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-emerald-400" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );
}

function ApiKeyRow({
  apiKey,
  onRevoke,
}: {
  apiKey: ApiKey;
  onRevoke: (id: string) => void;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
      <Key className="w-4 h-4 text-slate-400 shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-800">
            {apiKey.name}
          </span>
          <Badge variant="outline" className="text-xs text-emerald-600 border-emerald-200">
            Active
          </Badge>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <code className="text-xs text-slate-500 font-mono">
            {visible ? apiKey.key : maskKey(apiKey.key)}
          </code>
          <button
            onClick={() => setVisible((v) => !v)}
            className="p-0.5 text-slate-400 hover:text-slate-600"
          >
            {visible ? (
              <EyeOff className="w-3 h-3" />
            ) : (
              <Eye className="w-3 h-3" />
            )}
          </button>
          <CopyButton text={apiKey.key} />
        </div>
        <p className="text-xs text-slate-400 mt-0.5">
          Created {apiKey.createdAt}
        </p>
      </div>
      <Button
        variant="ghost"
        size="icon-sm"
        className="text-slate-400 hover:text-red-500"
        onClick={() => onRevoke(apiKey.id)}
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}

export default function SettingsPage() {
  const [keys, setKeys] = useState<ApiKey[]>(MOCK_KEYS);
  const [newKeyName, setNewKeyName] = useState("");
  const [createdKey, setCreatedKey] = useState<string | null>(null);
  const [codeCopied, setCodeCopied] = useState(false);

  const handleCreate = () => {
    if (!newKeyName.trim()) return;
    // Use crypto.getRandomValues for cryptographically secure key generation
    const bytes = new Uint8Array(24);
    crypto.getRandomValues(bytes);
    const generated = "any21_" + Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join("");
    const newKey: ApiKey = {
      id: "key_" + Date.now(),
      name: newKeyName.trim(),
      key: generated,
      createdAt: new Date().toISOString().split("T")[0],
      active: true,
    };
    setKeys((prev) => [...prev, newKey]);
    setCreatedKey(generated);
    setNewKeyName("");
  };

  const handleRevoke = (id: string) => {
    setKeys((prev) => prev.filter((k) => k.id !== id));
  };

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(SDK_EXAMPLE);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your API keys and integrations.</p>
      </div>

      {/* API Keys */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">API Keys</CardTitle>
          <CardDescription>
            Use these keys to authenticate with the Any21 API.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Existing keys */}
          <div className="rounded-lg border border-slate-200 divide-y divide-slate-100 px-4">
            {keys.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">
                No API keys yet.
              </p>
            ) : (
              keys.map((k) => (
                <ApiKeyRow key={k.id} apiKey={k} onRevoke={handleRevoke} />
              ))
            )}
          </div>

          {/* Created key reveal */}
          {createdKey && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-sm font-medium text-emerald-700 mb-1">
                New API key created — copy it now, it won&apos;t be shown again.
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs font-mono text-emerald-800 bg-white border border-emerald-200 rounded px-2 py-1.5 overflow-x-auto">
                  {createdKey}
                </code>
                <CopyButton text={createdKey} />
              </div>
            </div>
          )}

          {/* Create new key */}
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="key-name" className="sr-only">
                Key name
              </Label>
              <Input
                id="key-name"
                placeholder="Key name (e.g. Production)"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              />
            </div>
            <Button onClick={handleCreate} disabled={!newKeyName.trim()}>
              <Plus className="w-4 h-4 mr-1" />
              Create Key
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* SDK Integration Guide */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">SDK Integration</CardTitle>
          <CardDescription>
            Install the SDK and start tracking agent runs in minutes.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-slate-950 border border-slate-800 overflow-hidden">
            {/* Code header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800">
              <span className="text-xs text-slate-400 font-mono">
                TypeScript
              </span>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors"
              >
                {codeCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            {/* Code body */}
            <pre className="px-4 py-4 text-sm text-slate-100 font-mono overflow-x-auto leading-relaxed">
              <code>{SDK_EXAMPLE}</code>
            </pre>
          </div>

          <div className="text-sm text-slate-500 space-y-1">
            <p>
              <span className="font-medium text-slate-700">Install:</span>{" "}
              <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">
                npm install any21
              </code>
            </p>
            <p>
              <span className="font-medium text-slate-700">Docs:</span>{" "}
              <a
                href="https://docs.any21.dev"
                className="text-violet-600 hover:underline"
              >
                docs.any21.dev
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

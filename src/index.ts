import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class AgentkitPlugin extends BasePlugin {
  name = "agentkit";
  version = "2.0.0";
  description = "AgentKit integration plugin for Phantasy automations.";

  protected displayName = "AgentKit";
  protected category = "automation";
  protected tags = ["agentkit","automation","agents","tooling"];
  protected permissions = ["internet"];
  protected workspace = "automations" as const;
  protected extensionKind = "capability" as const;
  protected adminSurface =   {
    "tabId": "agentkit",
    "label": "AgentKit",
    "section": "automations",
    "workspace": "automations",
    "kind": "generic",
    "keywords": [
      "agentkit",
      "automation",
      "agents",
      "tooling"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default AgentkitPlugin;

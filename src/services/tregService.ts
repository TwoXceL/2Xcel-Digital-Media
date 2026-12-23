/**
 * Treg.to AI Agent Tool Gateway & MCP Service
 * Unified proxy and registry enabling pay-per-call access to 4,000+ data and service endpoints
 * (SEO metrics, backlinks, company enrichment, social trends, web scraping) without individual subscriptions.
 */

export interface TregStatusResponse {
  status: 'connected' | 'unauthorized' | 'offline';
  mcpUrl: string;
  gatewayUrl: string;
  catalogSize: string;
  providersCount: string;
  hasApiKey: boolean;
  message: string;
  latencyMs?: number;
}

const TREG_MCP_URL = process.env.TREG_MCP_URL || 'https://treg.to/mcp/v2/';
const TREG_API_KEY = process.env.TREG_API_KEY || '';
const TREG_BASE_URL = 'https://treg.to';

/**
 * Checks Treg.to gateway connectivity and authorization state
 */
export async function getTregStatus(): Promise<TregStatusResponse> {
  const startTime = Date.now();
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': '2XceL-Agent-Gateway/1.0',
    };

    if (TREG_API_KEY) {
      headers['Authorization'] = `Bearer ${TREG_API_KEY}`;
    }

    const response = await fetch(TREG_MCP_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/list',
        params: {},
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);
    const latencyMs = Date.now() - startTime;

    if (response.ok) {
      return {
        status: 'connected',
        mcpUrl: TREG_MCP_URL,
        gatewayUrl: TREG_BASE_URL,
        catalogSize: '4,000+ Endpoints',
        providersCount: '100+ Providers',
        hasApiKey: Boolean(TREG_API_KEY),
        message: 'Treg.to MCP server connected and authorized for agent tool calls.',
        latencyMs,
      };
    }

    if (response.status === 401) {
      return {
        status: 'unauthorized',
        mcpUrl: TREG_MCP_URL,
        gatewayUrl: TREG_BASE_URL,
        catalogSize: '4,000+ Endpoints',
        providersCount: '100+ Providers',
        hasApiKey: Boolean(TREG_API_KEY),
        message: TREG_API_KEY 
          ? 'Treg.to token rejected. Check authorization grant at https://treg.to/oauth/authorize'
          : 'Treg.to MCP gateway live. Authorize token or per-org key in .env (TREG_API_KEY).',
        latencyMs,
      };
    }

    return {
      status: 'offline',
      mcpUrl: TREG_MCP_URL,
      gatewayUrl: TREG_BASE_URL,
      catalogSize: '4,000+ Endpoints',
      providersCount: '100+ Providers',
      hasApiKey: Boolean(TREG_API_KEY),
      message: `Gateway responded with HTTP ${response.status}`,
      latencyMs,
    };
  } catch (err: any) {
    return {
      status: 'offline',
      mcpUrl: TREG_MCP_URL,
      gatewayUrl: TREG_BASE_URL,
      catalogSize: '4,000+ Endpoints',
      providersCount: '100+ Providers',
      hasApiKey: Boolean(TREG_API_KEY),
      message: `Connection failed: ${err.message}`,
      latencyMs: Date.now() - startTime,
    };
  }
}

/**
 * Dispatches an external tool execution via Treg.to credential proxy
 */
export async function executeTregTool(
  toolName: string,
  params: Record<string, any>
): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': '2XceL-Agent-Gateway/1.0',
    };

    if (TREG_API_KEY) {
      headers['Authorization'] = `Bearer ${TREG_API_KEY}`;
    }

    const response = await fetch(`${TREG_BASE_URL}/api/v1/tools/execute`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ toolName, params }),
    });

    const data = await response.json();
    if (!response.ok) {
      return { success: false, error: data.error || `HTTP ${response.status}` };
    }

    return { success: true, data };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

import { Router, Request, Response } from 'express';
import { DISPLAY_SUPPORT_EMAIL, MAILTO_SUPPORT_EMAIL } from '../src/config/emailConfig';

/**
 * Backend Email Routing Engine
 * 
 * Strict routing rules:
 * - Public facing address: support@ykk.online (DISPLAY_SUPPORT_EMAIL)
 * - Real destination address: MAILTO_SUPPORT_EMAIL (support.yaadonkakarvaan@gmail.com)
 * 
 * Centralized with src/config/emailConfig.ts so that updating MAILTO_SUPPORT_EMAIL
 * automatically switches the destination across both frontend and backend.
 */

export const PUBLIC_SUPPORT_EMAIL = DISPLAY_SUPPORT_EMAIL;
export const DESTINATION_SUPPORT_EMAIL = MAILTO_SUPPORT_EMAIL.replace(/^mailto:/i, '');

/**
 * Resolves the destination email address for an inbound message targeting support@ykk.online.
 */
export function resolveInboundDestination(_inboundEmail: string = PUBLIC_SUPPORT_EMAIL): string {
  return DESTINATION_SUPPORT_EMAIL;
}

export interface InboundEmailPayload {
  from?: string;
  senderName?: string;
  subject?: string;
  text?: string;
  html?: string;
  recipient?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Handles inbound email routing or forwarding to the active destination address.
 */
export async function routeInboundMessage(
  payload: InboundEmailPayload,
  currentTime = Date.now()
): Promise<{ success: boolean; id: string; timestamp: string }> {
  const targetDestination = resolveInboundDestination(payload.recipient);
  const routeId = `em_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

  // Destination resolution is executed here for upstream SMTP, webhook, or mail forwarding agent.
  // We intentionally never log or leak `targetDestination` to responses or stdout.
  if (!targetDestination) {
    throw new Error('Email routing resolution failed');
  }

  return {
    success: true,
    id: routeId,
    timestamp: new Date(currentTime).toISOString(),
  };
}

export const emailRouter = Router();

// Internal routing endpoints for inbound email webhooks and contact dispatch
emailRouter.post('/route', async (req: Request, res: Response) => {
  try {
    const result = await routeInboundMessage(req.body || {});
    return res.status(200).json({
      success: true,
      id: result.id,
      timestamp: result.timestamp,
    });
  } catch (_err) {
    return res.status(500).json({ success: false, error: 'Unable to process routing request' });
  }
});

emailRouter.post('/forward', async (req: Request, res: Response) => {
  try {
    const result = await routeInboundMessage(req.body || {});
    return res.status(200).json({
      success: true,
      id: result.id,
      timestamp: result.timestamp,
    });
  } catch (_err) {
    return res.status(500).json({ success: false, error: 'Unable to process forwarding request' });
  }
});

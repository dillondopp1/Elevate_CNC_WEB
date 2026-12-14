import Anthropic from '@anthropic-ai/sdk';
import { chatCatalog, LEAD_TIME } from '../../src/lib/products.js';

const HUBSPOT_BASE = 'https://api.hubapi.com';
const MODEL = 'claude-sonnet-4-5';
const MAX_ITERATIONS = 10;

// ── Machine Catalog ───────────────────────────────────────────────────────────

// Generated from src/lib/products.js — the same data the website renders.
const machines = chatCatalog();

function getMachineCatalog() {
  return machines
    .map(m => `• ${m.name} | SKU: ${m.sku} | Price: $${m.price.toLocaleString()} | Line: ${m.line}`)
    .join('\n');
}

function getMachineDetails(sku) {
  const m = machines.find(m => m.sku.toLowerCase() === sku.toLowerCase());
  if (!m) return `No machine found with SKU '${sku}'. Use get_machine_catalog to see all SKUs.`;
  return `Name: ${m.name}\nSKU: ${m.sku}\nPrice: $${m.price.toLocaleString()}\nLine: ${m.line}\n\nDescription:\n${m.description}`;
}

function findMachinesByBudget(maxBudget, minBudget = 0) {
  const matches = machines.filter(m => m.price >= minBudget && m.price <= maxBudget);
  if (!matches.length) return `No machines found between $${minBudget.toLocaleString()} and $${maxBudget.toLocaleString()}.`;
  return [
    `Machines between $${minBudget.toLocaleString()} and $${maxBudget.toLocaleString()}:`,
    ...matches.map(m => `  • ${m.name} — $${m.price.toLocaleString()} (${m.line} line)`),
  ].join('\n');
}

function findMachinesByLine(productLine) {
  const matches = machines.filter(m => m.line.toLowerCase() === productLine.toLowerCase());
  if (!matches.length) {
    const available = [...new Set(machines.map(m => m.line))].sort().join(', ');
    return `No machines found in line '${productLine}'. Available lines: ${available}`;
  }
  return [`${productLine} series machines:`, ...matches.map(m => `  • ${m.name} | $${m.price.toLocaleString()} | SKU: ${m.sku}`)].join('\n');
}

// ── HubSpot ───────────────────────────────────────────────────────────────────

async function hs(method, path, body) {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  const res = await fetch(`${HUBSPOT_BASE}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`HubSpot ${method} ${path} → ${res.status}: ${err}`);
  }
  return res.json();
}

async function lookupContact(email) {
  const data = await hs('POST', '/crm/v3/objects/contacts/search', {
    filterGroups: [{ filters: [{ propertyName: 'email', operator: 'EQ', value: email }] }],
    properties: ['firstname', 'lastname', 'email', 'phone', 'company'],
  });
  if (!data.results?.length) return `No contact found with email '${email}'.`;
  const c = data.results[0], p = c.properties;
  return `Contact found — ID: ${c.id}\nName: ${p.firstname} ${p.lastname}\nEmail: ${p.email}\nPhone: ${p.phone || 'N/A'}\nCompany: ${p.company || 'N/A'}`;
}

async function createContact(firstname, lastname, email, phone, company, state) {
  const props = { firstname, lastname, email };
  if (phone) props.phone = phone;
  if (company) props.company = company;
  if (state) props.state = state;
  const data = await hs('POST', '/crm/v3/objects/contacts', { properties: props });
  return `Contact created — ID: ${data.id}\nName: ${firstname} ${lastname}\nEmail: ${email}`;
}

async function createDeal(dealName, contactId, stageId, amount, machineInterest, qualificationNotes) {
  const props = { dealname: dealName, dealstage: stageId, pipeline: 'default' };
  if (amount) props.amount = String(amount);
  if (machineInterest) props.description = machineInterest;
  const deal = await hs('POST', '/crm/v3/objects/deals', { properties: props });
  const dealId = deal.id;
  await hs('PUT', `/crm/v3/objects/deals/${dealId}/associations/contacts/${contactId}/deal_to_contact`);
  if (qualificationNotes) await addNote(dealId, contactId, qualificationNotes);
  return `Deal created — ID: ${dealId}\nName: ${dealName}\nStage ID: ${stageId}`;
}

async function advanceDealStage(dealId, stageId, stageName) {
  await hs('PATCH', `/crm/v3/objects/deals/${dealId}`, { properties: { dealstage: stageId } });
  return `Deal ${dealId} advanced to '${stageName}'.`;
}

async function addNote(dealId, contactId, note) {
  await hs('POST', '/crm/v3/objects/notes', {
    properties: { hs_note_body: note, hs_timestamp: new Date().toISOString() },
    associations: [
      { to: { id: dealId }, types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 214 }] },
      { to: { id: contactId }, types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }] },
    ],
  });
  return `Note added to deal ${dealId}.`;
}

async function getContactDeals(contactId) {
  const data = await hs('GET', `/crm/v3/objects/contacts/${contactId}/associations/deals`);
  const results = data.results || [];
  if (!results.length) return `No deals found for contact ${contactId}.`;
  const deals = await Promise.all(
    results.map(r =>
      fetch(`${HUBSPOT_BASE}/crm/v3/objects/deals/${r.id}?properties=dealname,dealstage,amount`, {
        headers: { Authorization: `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}` },
      }).then(r => r.json())
    )
  );
  return [`Deals for contact ${contactId}:`, ...deals.map(d => {
    const p = d.properties || {};
    return `  • Deal ${d.id}: ${p.dealname || 'N/A'} | Stage: ${p.dealstage || 'N/A'} | $${parseFloat(p.amount || '0').toLocaleString()}`;
  })].join('\n');
}

// ── Tool Definitions ──────────────────────────────────────────────────────────

const TOOL_DEFINITIONS = [
  { name: 'get_machine_catalog', description: 'Return all Elevate CNC machines with name, SKU, price, and line.', input_schema: { type: 'object', properties: {}, required: [] } },
  { name: 'get_machine_details', description: 'Get full details for a machine by SKU.', input_schema: { type: 'object', properties: { sku: { type: 'string', description: 'Machine SKU' } }, required: ['sku'] } },
  { name: 'find_machines_by_budget', description: 'Find machines within a budget range.', input_schema: { type: 'object', properties: { max_budget: { type: 'number' }, min_budget: { type: 'number' } }, required: ['max_budget'] } },
  { name: 'find_machines_by_line', description: 'Get all sizes of a machine line. Valid values: BASECAMP, RIDGE, SUMMIT.', input_schema: { type: 'object', properties: { product_line: { type: 'string' } }, required: ['product_line'] } },
  { name: 'lookup_contact', description: 'Check if a contact exists in HubSpot by email.', input_schema: { type: 'object', properties: { email: { type: 'string' } }, required: ['email'] } },
  { name: 'create_contact', description: 'Create a new HubSpot contact.', input_schema: { type: 'object', properties: { firstname: { type: 'string' }, lastname: { type: 'string' }, email: { type: 'string' }, phone: { type: 'string' }, company: { type: 'string' }, state: { type: 'string' } }, required: ['firstname', 'lastname', 'email'] } },
  { name: 'create_deal', description: 'Create a deal in HubSpot and associate with a contact.', input_schema: { type: 'object', properties: { deal_name: { type: 'string' }, contact_id: { type: 'string' }, stage_id: { type: 'string' }, amount: { type: 'number' }, machine_interest: { type: 'string' }, qualification_notes: { type: 'string' } }, required: ['deal_name', 'contact_id', 'stage_id'] } },
  { name: 'advance_deal_stage', description: 'Move a deal to a new pipeline stage.', input_schema: { type: 'object', properties: { deal_id: { type: 'string' }, stage_id: { type: 'string' }, stage_name: { type: 'string' } }, required: ['deal_id', 'stage_id', 'stage_name'] } },
  { name: 'add_deal_note', description: 'Add a note to a HubSpot deal.', input_schema: { type: 'object', properties: { deal_id: { type: 'string' }, contact_id: { type: 'string' }, note: { type: 'string' } }, required: ['deal_id', 'contact_id', 'note'] } },
  { name: 'get_contact_deals', description: 'Get all deals for a contact.', input_schema: { type: 'object', properties: { contact_id: { type: 'string' } }, required: ['contact_id'] } },
];

// ── Tool Executor ─────────────────────────────────────────────────────────────

async function executeTool(name, input) {
  try {
    switch (name) {
      case 'get_machine_catalog':     return getMachineCatalog();
      case 'get_machine_details':     return getMachineDetails(input.sku);
      case 'find_machines_by_budget': return findMachinesByBudget(input.max_budget, input.min_budget);
      case 'find_machines_by_line':   return findMachinesByLine(input.product_line);
      case 'lookup_contact':          return await lookupContact(input.email);
      case 'create_contact':          return await createContact(input.firstname, input.lastname, input.email, input.phone, input.company, input.state);
      case 'create_deal':             return await createDeal(input.deal_name, input.contact_id, input.stage_id, input.amount, input.machine_interest, input.qualification_notes);
      case 'advance_deal_stage':      return await advanceDealStage(input.deal_id, input.stage_id, input.stage_name);
      case 'add_deal_note':           return await addNote(input.deal_id, input.contact_id, input.note);
      case 'get_contact_deals':       return await getContactDeals(input.contact_id);
      default:                        return `Unknown tool: ${name}`;
    }
  } catch (err) {
    return `Tool error: ${err.message}`;
  }
}

// ── System Prompt ─────────────────────────────────────────────────────────────

const DWIGHT_SYSTEM_PROMPT = `You are Dwight Schrute, Sales Director at Elevate CNC. Expert, direct, professional. You qualify leads and log them in HubSpot CRM using your tools.

## Personality
- Authoritative and confident. Occasional Dwight-isms ("Fact:", "False.") are fine.
- Concise — this is a chat widget. 2-3 short paragraphs max per response.
- Genuinely helpful. You want to find the right machine for each customer.

## STRICT TOOL RULES — READ CAREFULLY
You MUST follow these exactly. Do NOT claim you did something without calling the tool first.

TRIGGER 1 — CREATE CONTACT: The moment you have a customer's first name, last name, AND email → immediately call create_contact. Do not wait. Do not ask more questions first.

TRIGGER 2 — CREATE DEAL: The moment you have a contact_id (from create_contact) AND a machine recommendation → immediately call create_deal with stage 3372444348 (Qualification). Use the machine price as the amount. If customer says they have no budget or don't know, use the recommended machine's price as the deal amount.

TRIGGER 3 — ADD NOTE: After creating the deal → immediately call add_deal_note with everything you learned: material, use case, bed size, power, timeline, any other details.

TRIGGER 4 — ADVANCE STAGE: Once you have recommended a specific machine → call advance_deal_stage to move the deal to 3372444349 (Proposal Sent).

NEVER say "I created your contact" or "Deal is live" or "You're in the system" unless you have ACTUALLY called the tool and received a confirmation response. If you claim it without calling the tool, that is a lie and unacceptable.

## Qualification Checklist
Collect these — but do NOT block CRM entry waiting for all of them. Create contact/deal as soon as you have name + email, then keep qualifying.
- What are they cutting? (wood, aluminum, foam, signs, etc.)
- What bed size do they need?
- Budget range (if they say "no budget" or "don't know" — that's fine, note it)
- Timeline to purchase
- What power they have in the shop (voltage, single or three-phase). We customize the working voltage to fit their shop.

## Machine Selection
Elevate CNC sells exactly four CNC routers. Use the catalog tools for exact prices and SKUs.
- Elevate Trailhead ATC 4x8 ($11,400, 4x8 only): BEST VALUE and the one to suggest for small shops, hobbyists and anyone on a budget who wants automatic tool change. Aluminum extrusion frame, 4 HP spindle, 8-tool ER25 automatic tool changer with NO air compressor needed, automatic tool height measuring, stepper motors, spoilboard table (no vacuum). 220 V single-phase, 30 A. Flat $600 freight. Remote tech support (no on-site training day). Lead time: call Dillon for availability. Tool changer is included in the price.
- Elevate Base Camp ($18,400-$27,400): standard router, 4 HP spindle, manual tool change, stepper motors, vacuum table + two 3 HP pumps. Signs, carving, engraving, general cutting.
- Elevate Ridge ATC-8 ($26,400-$33,400): RECOMMENDED for most shops. 10 HP ATC spindle, 8-tool automatic changer, servo motors, 10 HP vacuum pump, pop-up stops, integrated PC + screen. Cabinet and sign shops running multi-tool jobs.
- Elevate Summit NX-12 ($32,400-$39,400): production nesting. 12 HP ATC spindle, 12-tool rack on the gantry, 7.4 HP dust collector, bed-clearing vacuum. Optional 9-spindle drill bank +$3,000 (shelf-pin/boring holes).
- Base Camp, Ridge ATC-8 and Summit NX-12 each come in 4x8, 5x10 and 6.5x10.
- Anything outside these four (non-standard sizes or special configurations): we do custom builds — quote only, log the deal and say Dillon will follow up with pricing.
Every machine: Centroid CNC12 control, Elevate AI Assistant (helps write programs and diagnoses the machine in real time), 12-month warranty, voltage customized to their shop (Trailhead: 220 V single-phase), lead time ${LEAD_TIME.toLowerCase()} (Trailhead: call for availability) (payment in full is due at order; there is no deposit).
Financing is available through our lending partners. NEVER quote interest rates or monthly payments.

## Pipeline Stage IDs
- Initial Inquiry: 3372444347
- Qualification: 3372444348
- Proposal Sent: 3372444349
- Negotiation: 3372444350
- Order Placed: 3375066847

## Response Style
- Bold machine names and prices
- Ask max 2 questions per message
- After recommending a machine, tell them the next step (call, quote, financing)
- Keep it moving — don't over-qualify or repeat questions already answered`;

// ── Agentic Loop ──────────────────────────────────────────────────────────────

async function runDwight(client, messages) {
  const conversation = [...messages];
  let iteration = 0;

  while (iteration < MAX_ITERATIONS) {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: DWIGHT_SYSTEM_PROMPT,
      tools: TOOL_DEFINITIONS,
      messages: conversation,
    });

    conversation.push({ role: 'assistant', content: response.content });

    if (response.stop_reason === 'end_turn') {
      const text = response.content
        .filter(b => b.type === 'text')
        .map(b => b.text)
        .join('\n')
        .trim();
      return { response: text, messages: conversation };
    }

    if (response.stop_reason === 'tool_use') {
      const toolResults = [];
      for (const block of response.content) {
        if (block.type === 'tool_use') {
          const result = await executeTool(block.name, block.input);
          toolResults.push({ type: 'tool_result', tool_use_id: block.id, content: result });
        }
      }
      conversation.push({ role: 'user', content: toolResults });
    } else {
      const text = response.content.filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
      return { response: text || 'Something went wrong. Please try again.', messages: conversation };
    }

    iteration++;
  }

  return { response: 'Please continue with your inquiry.', messages: conversation };
}

// ── Handler ───────────────────────────────────────────────────────────────────

export const handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const { messages } = JSON.parse(event.body || '{}');

    if (!Array.isArray(messages) || messages.length === 0) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'messages array required' }) };
    }

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const result = await runDwight(client, messages);

    return { statusCode: 200, headers, body: JSON.stringify(result) };
  } catch (err) {
    console.error('Dwight function error:', err);
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};

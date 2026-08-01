import React from 'react'
import { motion } from 'framer-motion'
import { Code2, FileText, MessageSquare, Activity, Zap } from 'lucide-react'

export const SAMPLE_PRESETS = [
  {
    id: 'codebase',
    title: 'Full-Stack Codebase Context',
    domain: 'Software Engineering',
    tokensApprox: '~1,200 tokens',
    icon: Code2,
    description: 'Dense Python backend & React frontend codebase context with heavy boilerplate and redundant functions.',
    text: `// NexusZip Server Architecture Overview
// Copyright (c) 2026 NexusZip Inc. All rights reserved.
// Confidential and Proprietary Information. Do not distribute.
// ==============================================================================

import os
import time
import asyncio
import logging
from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field

# Setup detailed verbose logging configuration for development debugging
logging.basicConfig(level=logging.DEBUG, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger("NexusZipCoreEngineLoggerV2")

# ==============================================================================
# DATA MODELS & SCHEMA DEFINITIONS
# ==============================================================================

class CompressionMetadataSchema(BaseModel):
    version: str = "2.0.0"
    created_at: float = Field(default_factory=time.time)
    environment: str = "production"
    debug_mode: bool = False

class RawTokenPayload(BaseModel):
    raw_prompt_text: str
    target_compression_ratio: float = 0.35
    model_identifier: str = "gpt-4"
    enable_entity_preservation: bool = True
    metadata: Optional[CompressionMetadataSchema] = None

# ==============================================================================
# CORE COMPRESSION ENGINE IMPLEMENTATION
# ==============================================================================

def initialize_compression_subsystem():
    """Utility helper function to warm up models and initialize tokenizers."""
    logger.info("Initializing compression subsystem resources...")
    time.sleep(0.01)
    logger.info("Subsystem warm-up complete and ready for request ingestion.")
    return True

def prune_syntactic_redundancy(text: str) -> str:
    """Strips filler characters, decorative banners, and unnecessary whitespace."""
    if not text:
        return ""
    # Process text line by line to remove repetitive log lines and empty comments
    lines = text.splitlines()
    clean_lines = []
    for line in lines:
        stripped = line.strip()
        if stripped.startswith("// ==================") or stripped.startswith("# =================="):
            continue
        if "Confidential and Proprietary" in stripped:
            continue
        if stripped.startswith("logger.debug") or stripped.startswith("logger.info"):
            continue
        clean_lines.append(line)
    return "\\n".join(clean_lines)

# Main entrypoint execution handler
if __name__ == "__main__":
    initialize_compression_subsystem()
    sample_code = "print('Hello NexusZip Engine')"
    processed = prune_syntactic_redundancy(sample_code)
    print(f"Processed result: {processed}")`
  },
  {
    id: 'legal',
    title: 'Enterprise SLA & Contract',
    domain: 'Legal & Compliance',
    tokensApprox: '~950 tokens',
    icon: FileText,
    description: 'Long-form corporate Master Services Agreement containing repetitive legalese and standard disclaimer clauses.',
    text: `MASTER SERVICES AGREEMENT AND SERVICE LEVEL TERMS (v4.2 - 2026 REVISION)

THIS MASTER SERVICES AGREEMENT ("AGREEMENT") IS ENTERED INTO BY AND BETWEEN NEXUSZIP TECHNOLOGIES INC. ("PROVIDER") AND THE CLIENT REFERRED TO IN THE APPLICABLE ORDER FORM ("CUSTOMER"). 

1. DEFINITIONS AND INTERPRETATION
1.1 "Services" shall mean the cloud-based token compression, context preprocessing, API endpoints, and associated software tools provided by Provider under this Agreement.
1.2 "Customer Data" shall mean any input text, prompt context, vectors, embeddings, or queries uploaded or processed by Customer through the API endpoints.
1.3 "Service Availability Level" shall mean 99.9% uptime during any calendar month, excluding scheduled maintenance windows announced at least 48 hours in advance.

2. SERVICE AVAILABILITY AND PERFORMANCE COMMITMENTS
2.1 Provider agrees to maintain an overall Uptime Commitment of 99.9% across all core production endpoints.
2.2 In the event that Service Availability falls below 99.9% in a given billing cycle, Customer shall be eligible for Service Credits according to the following tier schedule:
- 99.0% to 99.8% Uptime: 10% credit applied to next monthly bill.
- 95.0% to 98.9% Uptime: 25% credit applied to next monthly bill.
- Below 95.0% Uptime: 50% credit applied to next monthly bill.

3. DATA PRIVACY AND SECURITY GUARANTEES
3.1 Provider shall store and process Customer Data strictly in accordance with SOC2 Type II, ISO 27001, and HIPAA compliance standards.
3.2 Provider explicitly covenants and agrees that Customer Data shall never be used for training, fine-tuning, or evaluating foundational third-party language models.
3.3 All Customer Data in transit is encrypted using TLS 1.3 encryption protocols, and data at rest is encrypted using AES-256 bit encryption keys.

4. LIMITATION OF LIABILITY
4.1 To the maximum extent permitted by applicable law, neither party shall be liable for indirect, incidental, consequential, special, or punitive damages.
4.2 Provider's aggregate total liability arising out of or related to this Agreement shall not exceed the total fees paid by Customer in the 12 months preceding the incident.`
  },
  {
    id: 'support',
    title: 'Customer Support Transcript',
    domain: 'Customer Operations',
    tokensApprox: '~850 tokens',
    icon: MessageSquare,
    description: 'Verbose transcript with automated greeting bot boilerplate, repeated greetings, and agent signatures.',
    text: `[SYSTEM BOT] 2026-08-01 10:14:02 UTC: Thank you for contacting Enterprise Cloud Support. Your ticket number is #TK-89412. An agent will be assigned to your chat shortly. Please remain on the line.
[SYSTEM BOT] 2026-08-01 10:14:05 UTC: Agent Sarah M. has joined the conversation.

Agent Sarah M.: Hi there! Thank you for contacting Enterprise Support today! My name is Sarah. I hope you are having a wonderful afternoon. How can I help you today?

Customer Mark: Hi Sarah. We are experiencing intermittent 504 Gateway Timeout errors on our production payment gateway cluster starting around 09:30 UTC. 

Agent Sarah M.: Thank you so much for providing that information, Mark! I completely understand how frustrating gateway timeouts can be, and I am here to help you resolve this right away. Let me check our system status dashboard for you. Could you please confirm your account ID and region?

Customer Mark: Account ID is ACC-994821. Region is US-East-1 (N. Virginia).

Agent Sarah M.: Thank you for verifying those details! Please hold on for 1-2 minutes while I investigate our regional telemetry logs.

[SYSTEM BOT] 2026-08-01 10:16:30 UTC: System status notice - Regional maintenance active in US-East-1 availability zone 2.

Agent Sarah M.: Thank you for waiting Mark! I checked our infrastructure status and there is an ongoing regional network degraded state in US-East-1 AZ-2. Our engineering team is redirecting traffic to AZ-3. Expected resolution time is 15 minutes.

Customer Mark: Great, thanks for confirming. We will monitor our end and re-test in 15 minutes.`
  },
  {
    id: 'medical',
    title: 'Clinical Trial Abstract',
    domain: 'Healthcare & Research',
    tokensApprox: '~1,100 tokens',
    icon: Activity,
    description: 'Complex medical publication abstract with clinical efficacy statistics, dosage info, and trial parameters.',
    text: `CLINICAL EFFICACY AND SAFETY ANALYSIS OF NOVEL KINASE INHIBITOR NZ-409 IN ADVANCED SOLID TUMORS: A PHASE II MULTICENTER RANDOMIZED CONTROLLED TRIAL

BACKGROUND AND RATIONALE:
Hyperactivation of the MAPK/ERK signaling pathway remains a key driver of resistance in refractory solid malignancies. NZ-409 is a potent, highly selective ATP-competitive dual RAF/MEK inhibitor designed to overcome acquired resistance mutations.

STUDY DESIGN AND METHODS:
In this randomized, double-blind, placebo-controlled Phase II clinical trial (NCT-04829102), 342 patients with histologically confirmed metastatic adenocarcinoma were enrolled across 18 medical academic centers. Patients were randomized 1:1 to receive either oral NZ-409 (150 mg twice daily) or matching placebo in 28-day continuous cycles until disease progression or unmanageable toxicity. Primary endpoint was progression-free survival (PFS). Secondary endpoints included overall response rate (ORR), duration of response (DoR), and overall survival (OS).

RESULTS AND CLINICAL FINDINGS:
At the median follow-up of 14.2 months, the primary endpoint was met with high statistical significance. Median progression-free survival (PFS) was 11.8 months in the NZ-409 cohort compared to 4.2 months in the placebo cohort (Hazard Ratio HR = 0.38, 95% Confidence Interval CI: 0.28-0.51, p < 0.001). Overall response rate (ORR) was 54.2% in the treatment group vs 12.1% in the placebo group. Treatment-emergent adverse events (TEAEs) were predominantly Grade 1 or 2 rash (38%) and transient diarrhea (29%), with minimal discontinuation due to toxicity (3.2%).

CONCLUSION:
NZ-409 demonstrated statistically significant and clinically meaningful improvements in progression-free survival and overall response rates with a manageable safety profile in patients with advanced solid tumors.`
  }
]

export default function SamplePresets({ onSelectPreset }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-600" />
            <span>Quick-Load Test Datasets</span>
            <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100 font-semibold uppercase tracking-wider">
              Hackathon Ready
            </span>
          </h3>
          <p className="text-gray-500 text-xs mt-0.5">Click any enterprise domain sample below to test 70%+ context compression in 1 click.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SAMPLE_PRESETS.map((preset) => {
          const Icon = preset.icon
          return (
            <motion.button
              key={preset.id}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectPreset(preset.text)}
              className="flex flex-col text-left p-3.5 rounded-xl border border-gray-100 bg-surface/30 hover:bg-blue-50/50 hover:border-blue-200 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] text-blue-600 font-semibold bg-blue-50/60 px-1.5 py-0.5 rounded">
                  {preset.tokensApprox}
                </span>
              </div>
              <span className="font-bold text-xs text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                {preset.title}
              </span>
              <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed mb-3">
                {preset.description}
              </p>
              <div className="mt-auto flex items-center justify-between text-[10px] text-gray-400 border-t border-gray-100 pt-2 w-full">
                <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 font-medium">{preset.domain}</span>
                <span className="text-blue-600 font-semibold group-hover:underline">Load Dataset →</span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

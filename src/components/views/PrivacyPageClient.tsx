'use client';

import React from 'react';
import { Container, Box, Typography, Divider, Grid, Chip } from '@mui/material';
import ShieldIcon from '@mui/icons-material/Shield';
import LockIcon from '@mui/icons-material/Lock';
import GavelIcon from '@mui/icons-material/Gavel';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  const sections = [
    {
      id: 'section-1',
      title: '1. INTRODUCTION & SCOPE OF POLICY',
      content: `Code Minerals ("we," "our," "us," or the "Agency") operates as a premier full-stack software development agency, SaaS engineering studio, AI integration partner, and digital design firm accessible via https://www.codeminerals.com and its affiliated APIs, client portals, and communications channels.

This Privacy Policy governs the collection, processing, storage, disclosure, and protection of personal data and business technical data obtained from visitors, prospective clients, active software clients, and platform users ("User," "you," or "your"). By interacting with our website, submitting project intake forms, executing Statements of Work (SOWs), or utilizing our digital infrastructure, you consent to the data practices described herein.`,
    },
    {
      id: 'section-2',
      title: '2. CATEGORIES OF INFORMATION WE COLLECT',
      content: `We collect information across three distinct categories to evaluate project requirements, deliver custom software applications, and maintain technical infrastructure:

A. Voluntarily Provided Personal & Commercial Data:
• Contact Identifiers: Full name, professional title, corporate email address, business telephone number, and physical office location.
• Inquiry & Project Briefs: Business model documentation, feature requirements, budget allocations, technical specifications, and uploaded assets.
• Financial & Billing Data: Invoicing addresses, tax identification numbers, and transactional logs processed via secure third-party payment gateways (we do not store raw credit card numbers).

B. Automated Technical & Telemetry Data:
• System Logs: IP addresses, browser engine types, operating system versions, referral URLs, time zone configurations, and language preferences.
• Interaction Metrics: Clickstream pathways, time spent per service module, viewport dimensions, and interface interaction telemetry.

C. Client Technical Assets & Credential Vaulting:
• During active software engineering engagements, clients may provide access keys, repository credentials, cloud deployment tokens (AWS/Vercel/Docker), and API secrets. All such credentials are stored in zero-trust encrypted secret vaults and used exclusively for authorized project scope execution.`,
    },
    {
      id: 'section-3',
      title: '3. LEGAL BASES FOR DATA PROCESSING (GDPR & CCPA COMPLIANCE)',
      content: `Under applicable global data protection frameworks—including the EU General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA/CPRA), and international privacy statutes—Code Minerals processes personal data under the following lawful bases:

• Performance of a Contract: Processing necessary to execute project intake agreements, deliver custom web/mobile software, fulfill Statements of Work, and provide technical support.
• Legitimate Business Interests: Processing necessary for vulnerability monitoring, preventing unauthorized access, improving software performance, conducting business analytics, and defending against fraud.
• Legal Obligations: Retention of financial ledgers, tax compliance records, and response to valid law enforcement subpoenas or court orders.
• Explicit Consent: Where you have granted explicit consent for direct technical newsletters or optional marketing communications, which may be revoked at any time.`,
    },
    {
      id: 'section-4',
      title: '4. PURPOSE & UTILIZATION OF COLLECTED DATA',
      content: `Collected information is utilized strictly for professional software engineering and corporate business operations:

1. Project Architecture & Proposal Generation: Evaluating technical feasibility, estimating sprint timelines, and modeling custom software proposals.
2. End-to-End Service Delivery: Building, testing, and deploying Next.js web applications, SaaS multi-tenant platforms, custom AI/LLM pipelines, and native mobile apps.
3. System Diagnostics & Security Auditing: Monitoring server stability, detecting DDoS attacks, patching vulnerability vectors, and maintaining sub-second application responsiveness.
4. Client Account Management: Issuing milestone invoices, delivering progress reports, facilitating code repository transfers, and providing SLA support.`,
    },
    {
      id: 'section-5',
      title: '5. COOKIES, ANALYTICS & TRACKING MECHANISMS',
      content: `Code Minerals utilizes minimal, privacy-first session cookies and local storage tokens to enhance platform usability:

• Essential Cookies: Necessary for security authentication, CSRF token validation, and administrative session management.
• Performance & Telemetry Cookies: Anonymous analytics to monitor server request loads, static page hydration speeds, and navigation paths.
• Opt-Out Control: You can modify your browser settings to reject non-essential cookies. However, disabling essential cookies may impact functional client portal authentication.`,
    },
    {
      id: 'section-6',
      title: '6. THIRD-PARTY DISCLOSURE & SERVICE PROCESSORS',
      content: `Code Minerals DOES NOT sell, lease, trade, or rent personal data, project briefs, or proprietary client source code to third-party advertisers or data brokers under any circumstances.

We disclose necessary data strictly to vetted sub-processors essential for service operations:
• Cloud Infrastructure Providers: Amazon Web Services (AWS), Vercel Inc., Cloudflare, and MongoDB Atlas (encrypted database clusters).
• Communication Infrastructure: Transactional email gateways (Nodemailer / SendGrid) for inquiry confirmation.
• Legal & Regulatory Mandates: When required by law, legal process, or court order to protect intellectual property, prevent imminent fraud, or defend legal claims.`,
    },
    {
      id: 'section-7',
      title: '7. DATA RETENTION & PURGING SCHEDULES',
      content: `We retain personal and project data only for as long as required to fulfill the purposes for which it was collected:

• Prospective Client Briefs: Retained for up to 24 months from inquiry submission, after which non-converting briefs are automatically archived or purged.
• Active Project & Financial Records: Retained for 7 years post-contract completion to satisfy statutory tax, accounting, and audit mandates.
• Client Access Credentials & API Secrets: Immediately revoked and purged from secure vaults within 30 business days following formal project sign-off and code handover, unless an ongoing maintenance retainer is active.`,
    },
    {
      id: 'section-8',
      title: '8. CROSS-BORDER DATA TRANSFERS & INTERNATIONAL SAFEGUARDS',
      content: `Code Minerals operates globally. Personal data and project technical assets may be processed on servers located outside your jurisdiction. When data transfers occur across international borders, we enforce strict protection standards:

• End-to-End Encryption: TLS 1.3 encryption for data in transit and AES-256 encryption for data at rest.
• Standard Contractual Clauses (SCCs): Incorporation of EU-approved Standard Contractual Clauses for transfers outside the European Economic Area (EEA).`,
    },
    {
      id: 'section-9',
      title: '9. YOUR PRIVACY RIGHTS (GDPR / CCPA RIGHTS)',
      content: `Depending on your regional jurisdiction, you possess specific statutory privacy rights:

• Right of Access: Request a copy of all personal data held by Code Minerals concerning you.
• Right to Rectification: Request correction of inaccurate or incomplete personal records.
• Right to Erasure ("Right to be Forgotten"): Request deletion of your personal data where legal retention obligations no longer apply.
• Right to Data Portability: Request transfer of your personal data in a structured, machine-readable JSON format.
• Right to Object & Restrict Processing: Object to data processing based on legitimate interests or revoke marketing consent.

To exercise any of these rights, submit a written request to hello@codeminerals.com. We respond to all verified privacy requests within 30 business calendar days.`,
    },
    {
      id: 'section-10',
      title: '10. SECURITY INFRASTRUCTURE & DISASTER RECOVERY',
      content: `Code Minerals enforces enterprise-grade physical, technical, and managerial security controls:

• Encryption Standards: All sensitive database fields, API credentials, and client uploads are encrypted using military-grade AES-256 algorithms.
• Access Control & Isolation: Strict Role-Based Access Control (RBAC) and mandatory Multi-Factor Authentication (MFA) across all administrative tools.
• Incident Response: In the event of a confirmed data security breach affecting your records, Code Minerals will notify affected parties and supervisory regulatory bodies within 72 hours of verification.`,
    },
    {
      id: 'section-11',
      title: '11. PROTECTION OF MINORS',
      content: `Code Minerals provides enterprise B2B software engineering services and does not knowingly solicit or collect personal information from individuals under the age of 18. If we learn that we have inadvertently collected data from a minor without verified parental consent, we will take immediate steps to delete such data from our records.`,
    },
    {
      id: 'section-12',
      title: '12. POLICY AMENDMENTS & CONTACT OFFICERS',
      content: `Code Minerals reserves the right to amend or update this Privacy Policy periodically to reflect technological advancements, legal revisions, or organizational shifts. Amendments become effective immediately upon posting to this URL.

For privacy enquiries, statutory rights requests, or data protection questions:

• Data Privacy Desk: Code Minerals
• Direct Email: hello@codeminerals.com
• Official Domain: https://www.codeminerals.com`,
    },
  ];

  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          {/* Header Banner */}
          <Box
            sx={{
              backgroundColor: '#1040C0',
              color: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              p: { xs: 4, md: 6 },
              mb: 6,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <ShieldIcon sx={{ fontSize: '2.2rem', color: '#F0C020' }} />
              <Chip
                label="LEGAL & DATA GOVERNANCE"
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  fontWeight: 900,
                  border: '2px solid #121212',
                }}
              />
            </Box>
            <Typography variant="h2" component="h1" sx={{ color: '#ffffff', fontWeight: 900, mb: 1, textShadow: '2px 2px 0px #121212' }}>
              PRIVACY POLICY
            </Typography>
            <Typography variant="subtitle1" sx={{ color: '#E0E0E0', fontWeight: 600 }}>
              COMPREHENSIVE GLOBAL DATA PROTECTION & PRIVACY CHARTER • LAST REVISED: AUGUST 2026
            </Typography>
          </Box>

          <Grid container spacing={5}>
            {/* Quick Index Sidebar */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  backgroundColor: '#ffffff',
                  border: '4px solid #121212',
                  boxShadow: '6px 6px 0px #121212',
                  p: 3.5,
                  position: 'sticky',
                  top: 100,
                }}
              >
                <Typography variant="h6" component="h2" sx={{ fontWeight: 900, mb: 2, color: '#D02020' }}>
                  CLAUSE NAVIGATION
                </Typography>
                <Divider sx={{ mb: 2, borderBottomWidth: 2, borderColor: '#121212' }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {sections.map((sec) => (
                    <Typography
                      key={sec.id}
                      component="a"
                      href={`#${sec.id}`}
                      sx={{
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: '#121212',
                        textDecoration: 'none',
                        py: 0.5,
                        px: 1,
                        borderRadius: 0,
                        transition: 'all 0.15s ease',
                        '&:hover': {
                          backgroundColor: '#F0C020',
                          color: '#121212',
                          transform: 'translateX(4px)',
                        },
                      }}
                    >
                      {sec.title}
                    </Typography>
                  ))}
                </Box>

                <Box
                  sx={{
                    mt: 4,
                    p: 2,
                    backgroundColor: '#FFF59D',
                    border: '2px solid #121212',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                  }}
                >
                  <LockIcon sx={{ color: '#D02020' }} />
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#121212', lineHeight: 1.4 }}>
                    AES-256 TLS 1.3 ENCRYPTED INFRASTRUCTURE
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Main Content Area */}
            <Grid size={{ xs: 12, md: 8 }}>
              <Box
                sx={{
                  backgroundColor: '#ffffff',
                  border: '4px solid #121212',
                  boxShadow: '6px 6px 0px #121212',
                  p: { xs: 4, md: 6 },
                }}
              >
                {sections.map((sec, idx) => (
                  <Box key={sec.id} id={sec.id} sx={{ mb: idx === sections.length - 1 ? 0 : 5 }}>
                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{
                        fontWeight: 900,
                        color: '#1040C0',
                        mb: 2,
                        pb: 1,
                        borderBottom: '2px solid #121212',
                      }}
                    >
                      {sec.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        whiteSpace: 'pre-line',
                        lineHeight: 1.8,
                        color: '#222222',
                        fontSize: '1.025rem',
                        fontWeight: 500,
                      }}
                    >
                      {sec.content}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}


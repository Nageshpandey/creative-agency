'use client';

import React from 'react';
import { Container, Box, Typography, Divider, Grid, Chip } from '@mui/material';
import GavelIcon from '@mui/icons-material/Gavel';
import DescriptionIcon from '@mui/icons-material/Description';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const sections = [
    {
      id: 'term-1',
      title: '1. BINDING ACCEPTANCE & ELECTRONIC CONTRACTING',
      content: `These Terms and Conditions ("Terms," "Agreement") constitute a legally binding agreement between you (whether individually or on behalf of a corporate entity, "Client," "User," or "you") and Code Minerals ("Agency," "we," "our," or "us").

By accessing https://www.codeminerals.com, executing a Statement of Work (SOW), authorizing a project deposit, or receiving custom software engineering, SaaS architecture, mobile app development, graphic design, or consulting services from Code Minerals, you acknowledge that you have read, understood, and agreed to be bound by all terms, covenants, and conditions set forth herein. If you do not agree with these Terms, you must immediately cease all usage of our website and services.`,
    },
    {
      id: 'term-2',
      title: '2. SCOPE OF DIGITAL & SOFTWARE ENGINEERING SERVICES',
      content: `Code Minerals provides custom digital product engineering, including but not limited to:

• Web Application Engineering: Custom Next.js, React, TypeScript, and Node.js web portals built for sub-second hydration and high concurrency.
• SaaS Platform Architecture: Multi-tenant cloud systems, subscription engines, RBAC security, and automated database sharding.
• Custom AI & LLM Integrations: OpenAI, Anthropic, Vector DB indexing, RAG pipelines, and automated business process agents.
• Native & Cross-Platform Mobile Applications: Android (Kotlin) and React Native application development.
• Brand Identity & Graphic Systems: Modern visual design kits, UI/UX design systems, vector logo design, and marketing collateral.
• Search & Growth Engineering: Technical Search Engine Optimization (SEO), Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO).

All specific project scopes, deliverables, timelines, milestone schedules, and fee structures are governed by individually executed Statements of Work (SOWs) or Master Services Agreements (MSAs) which incorporate these Terms by reference.`,
    },
    {
      id: 'term-3',
      title: '3. STATEMENTS OF WORK (SOW) & CHANGE REQUEST PROTOCOL (CRP)',
      content: `A. Execution of SOWs: Each project engagement commences upon execution of a formal Statement of Work detailing scope boundaries, sprint milestones, and deliverables.

B. Change Request Protocol (CRP): Any requested modification, addition, feature expansion, or structural deviation from an executed SOW requires a formal Change Request Protocol. Code Minerals will evaluate the impact of requested changes on project cost and delivery timelines. Change Requests become binding only upon mutual written sign-off and payment of adjusted fees. Code Minerals is not obligated to execute out-of-scope work prior to Change Request approval.`,
    },
    {
      id: 'term-4',
      title: '4. CLIENT OBLIGATIONS & FEEDBACK TIMELINES',
      content: `A. Timely Provision of Assets: The Client agrees to provide necessary brand assets, API credentials, copy, domain access, and feedback within three (3) business days of an Agency request.

B. Impact of Client Delays: Delays in client feedback or asset delivery exceeding five (5) consecutive business days will result in an automatic extension of project milestone completion dates. Code Minerals reserves the right to re-allocate engineering squad resources or apply a project reactivation fee for projects paused due to client inactivity exceeding thirty (30) days.`,
    },
    {
      id: 'term-5',
      title: '5. FINANCIAL TERMS, 30–40–30 MILESTONE BILLING & REFUNDS',
      content: `A. 30–40–30 Milestone Payment Schedule: Unless otherwise specified in an individual SOW, standard fixed-price software engineering sprints follow our transparent milestone structure:
  • Milestone 1 (30% Kickoff Deposit): Due prior to sprint commencement; covers technical architecture audit, schema design, and interactive UI/UX prototyping.
  • Milestone 2 (40% Staging Demo Sign-off): Invoiced ONLY after Client tests and approves the working staging environment demonstration on a test URL.
  • Milestone 3 (30% Production & Handover): Due upon live production deployment, verified 95+ PageSpeed audit, and final source code repository transfer.

B. Invoicing Terms: Invoices issued by Code Minerals are payable within Net-15 calendar days from the invoice issuance date. Tax-compliant GST invoices are provided for Indian registered entities.

C. Guarantees & Fair Refund Protocol: All engagements are backed by our written Guarantee & Refund Policy (accessible at /guarantee-and-refund-policy), including the 95+ PageSpeed Guarantee, 3-Week SaaS MVP Delivery Commitment, and 30-Day Post-Launch Bug Warranty. In the event of an approved refund, funds are returned within five (5) business days via the original payment channel.

D. Late Payment & Suspension: Invoices unpaid after Net-15 days shall accrue late interest at the rate of 1.5% per month. Code Minerals reserves the right to suspend active staging access or pause sprint engineering in the event of an overdue milestone balance until settled.`,
    },
    {
      id: 'term-6',
      title: '6. INTELLECTUAL PROPERTY RIGHTS & CODE OWNERSHIP TRANSFER',
      content: `A. Background Intellectual Property: Code Minerals retains exclusive ownership of all pre-existing software libraries, reusable code components, boilerplate templates, proprietary algorithms, design frameworks, and internal tools ("Background IP") utilized during development. Code Minerals grants Client a non-exclusive, perpetual, royalty-free license to use such Background IP solely as embedded within the delivered software.

B. Foreground Client Deliverables: Subject to FULL AND FINAL PAYMENT of all contractual invoices and fees, Code Minerals assigns and transfers to the Client all right, title, and interest in and to the custom source code, custom graphic designs, database schemas, and unique deliverables ("Foreground IP") created specifically for Client under the applicable SOW.

C. Retained Portfolio Showcase Rights: Unless explicitly restricted by a signed Non-Disclosure Agreement (NDA), Code Minerals retains the non-exclusive right to display completed project designs, non-confidential screenshots, and agency case studies in its corporate portfolio and promotional collateral.`,
    },
    {
      id: 'term-7',
      title: '7. CONFIDENTIALITY & MUTUAL NON-DISCLOSURE',
      content: `A. Definition of Confidential Information: "Confidential Information" encompasses all non-public technical data, source code, database architectures, client lists, business strategies, financial records, and trade secrets disclosed by either party during the engagement.

B. Obligations: Both parties agree to protect Confidential Information with the same degree of care used for their own proprietary data (and no less than reasonable care). Confidential Information shall not be disclosed to any third party except to authorized personnel, legal advisors, or cloud sub-processors bound by equivalent confidentiality covenants. Confidentiality obligations endure for three (3) years post-termination.`,
    },
    {
      id: 'term-8',
      title: '8. 30-DAY WARRANTY & POST-LAUNCH MAINTENANCE',
      content: `A. Warranty Period: Code Minerals warrants that for thirty (30) calendar days following final client sign-off or production deployment ("Warranty Period"), delivered software will conform substantially to the written functional specifications in the applicable SOW. Code Minerals will fix any confirmed reproducible code bugs attributable to Agency code free of charge during the Warranty Period.

B. Warranty Exclusions: The Warranty explicitly excludes defects caused by: (i) third-party API breaking changes, (ii) server environment modifications made by Client or third parties, (iii) browser/OS updates released post-delivery, or (iv) unauthorized source code edits.

C. Maintenance Retainers: Ongoing support, post-warranty updates, feature enhancements, and server management require a separate Maintenance Retainer Agreement.`,
    },
    {
      id: 'term-9',
      title: '9. THIRD-PARTY APIS, CLOUD SERVICES & SLA DISCLAIMERS',
      content: `A. Cloud Infrastructure Dependencies: Code Minerals relies on third-party cloud infrastructure (e.g., AWS, Vercel, MongoDB, Stripe, OpenAI). We do not guarantee uninterrupted uptime or performance of third-party platforms beyond their stated Service Level Agreements (SLAs).

B. Third-Party API Changes: Code Minerals is not responsible for service outages, data loss, or feature deprecation resulting from third-party vendor policy changes, rate-limit enforcement, or API schema modifications.`,
    },
    {
      id: 'term-10',
      title: '10. LIMITATION OF LIABILITY & AGGREGATE CAP',
      content: `A. Exclusion of Consequential Damages: TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL CODE MINERALS, ITS OFFICERS, DIRECTORS, EMPLOYEES, OR GUILD CONTRACTORS BE LIABLE TO CLIENT OR ANY THIRD PARTY FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, PUNITIVE, OR EXEMPLARY DAMAGES (INCLUDING LOST PROFITS, BUSINESS INTERRUPTION, LOSS OF DATA, OR LOSS OF GOODWILL) ARISING OUT OF OR IN CONNECTION WITH THIS AGREEMENT OR THE PERFORMANCE OF SERVICES.

B. Liability Cap: THE TOTAL AGGREGATE LIABILITY OF CODE MINERALS FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THIS AGREEMENT, WHETHER IN CONTRACT, TORT (INCLUDING NEGLIGENCE), OR OTHERWISE, SHALL NOT EXCEED THE TOTAL FEES ACTUALLY PAID BY CLIENT TO CODE MINERALS UNDER THE SPECIFIC SOW GIVING RISE TO LIABILITY IN THE SIX (6) MONTHS PRECEDING THE CLAIM.`,
    },
    {
      id: 'term-11',
      title: '11. INDEMNIFICATION OBLIGATIONS',
      content: `Client agrees to defend, indemnify, and hold harmless Code Minerals, its directors, developers, and agents from and against any third-party claims, liabilities, damages, losses, or legal expenses (including reasonable attorney fees) arising from: (i) Client-supplied content, images, trademark assets, or code infringing third-party intellectual property rights; (ii) Client’s violation of applicable laws or data privacy regulations; or (iii) Client’s commercial distribution of the software product.`,
    },
    {
      id: 'term-12',
      title: '12. TERMINATION & CANCELLATION PROTOCOL',
      content: `A. Termination for Convenience: Either party may terminate an ongoing SOW for convenience by providing fourteen (14) calendar days' advance written notice. Upon notice of termination, Client shall pay Code Minerals for all work completed, milestone hours accrued, and non-cancellable expenses incurred up to the effective termination date.

B. Termination for Cause: Either party may terminate immediately if the other party materially breaches any provision of this Agreement and fails to cure such breach within seven (7) business days of receiving written notice.`,
    },
    {
      id: 'term-13',
      title: '13. DISPUTE RESOLUTION & BINDING ARBITRATION',
      content: `In the event of any controversy, claim, or dispute arising from or relating to these Terms or an executed SOW, the parties agree to first attempt resolution through good-faith executive negotiations within fifteen (15) business days. If unresolved, the dispute shall be finally settled through binding arbitration conducted in accordance with commercial arbitration rules. Judgment on the arbitration award may be entered in any court of competent jurisdiction.`,
    },
    {
      id: 'term-14',
      title: '14. SEVERABILITY, ENTIRE AGREEMENT & AMENDMENTS',
      content: `A. Severability: If any provision of these Terms is held invalid or unenforceable by a court of competent jurisdiction, such provision shall be enforced to the maximum extent permissible, and the remaining provisions shall remain in full force and effect.

B. Entire Agreement: These Terms, together with executed SOWs and privacy policies, constitute the entire agreement between Code Minerals and Client, superseding all prior oral or written negotiations.

C. Contact & Inquiries:
• Legal Desk: Code Minerals
• Email: hello@codeminerals.com
• Domain: https://www.codeminerals.com`,
    },
];

export default function TermsPage() {
  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          {/* Header Banner */}
          <Box
            sx={{
              backgroundColor: '#D02020',
              color: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              p: { xs: 4, md: 6 },
              mb: 6,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <GavelIcon sx={{ fontSize: '2.2rem', color: '#F0C020' }} />
              <Chip
                label="LEGAL TERMS & CONTRACTING"
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  fontWeight: 900,
                  border: '2px solid #121212',
                }}
              />
            </Box>
            <Typography variant="h2" component="h1" sx={{ color: '#ffffff', fontWeight: 900, mb: 1, textShadow: '2px 2px 0px #121212' }}>
              TERMS & CONDITIONS
            </Typography>
            <Typography variant="subtitle1" sx={{ color: '#F0F0F0', fontWeight: 600 }}>
              MASTER SERVICES & DIGITAL CONTRACTING GOVERNANCE AGREEMENT • LAST REVISED: AUGUST 2026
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
                <Typography variant="h6" component="h2" sx={{ fontWeight: 900, mb: 2, color: '#1040C0' }}>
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
                        fontSize: '0.825rem',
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
                  <VerifiedUserIcon sx={{ color: '#1040C0' }} />
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#121212', lineHeight: 1.4 }}>
                    BINDING ENTERPRISE CONTRACTING FRAMEWORK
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
                        color: '#D02020',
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


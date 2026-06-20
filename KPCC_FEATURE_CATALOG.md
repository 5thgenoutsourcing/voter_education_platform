# KPCC — AI Digital Campaign Platform: Complete Feature Catalog

---

## 1. AI Content Creation Studio
- **Text Generation**
  - AI-powered content via Anthropic Claude (streaming SSE output)
  - Content types: Social media posts, rally speeches, debate prep, press releases, SMS/WhatsApp messages, video scripts
  - Platform-optimized: Facebook (150-300 words), Twitter/X (280 chars), Instagram (visual-first), TikTok (60-sec scripts), WhatsApp (conversational, emoji-rich)
  - Rally speeches: Full speeches with stage directions, crowd cues, call-and-response, energy markers, 2-10 minute variants
  - Debate prep: 15 Q&As, opening/closing statements, attack deflections, soundbites
  - Pre-built templates: Manifesto Point, SMS Campaign Text, Social Media Post, Press Release, Speech Opening
  - Personalization tokens: candidateName, position, county, constituency, topic, tone, language, keyMessages
  - Kenyan cultural context: Local greetings, landmarks, traditional elements
  - Electoral law compliance: Never incites tribal/ethnic division, factual, positive messaging
  - Budget monitoring: AI budget gate per tenant with monthly KES budget tracking
- **Image Generation**
  - AI-generated campaign image prompts (Midjourney + DALL-E 3 ready)
  - 3 variants per request with style, mood, and Kenya-specific elements
  - Kenyan visual elements: Flag colors, landscapes, traditional/modern attire
- **Audio Generation**
  - ElevenLabs TTS with 5 voice profiles: Authoritative, Empathetic, Urgent, Casual/Sheng, Formal/Presidential
  - Claude pre-processing makes speeches TTS-friendly (removes stage directions)
  - Base64 audio output, multi-lingual support
- **Video Generation**
  - Replicate-powered prompts: TikTok vertical 9:16, YouTube cinematic
  - Kenya visual rules: Landmarks, matatus, boda bodas, markets, school children
  - Thumbnail prompt generation
  - Duration-aware: 15-90 second content
- **Content History**
  - Paginated history of all generated content
  - Type tracking: Text, image, audio, video
  - Model tracking, token usage, cost in KES
  - Metadata storage for all media types

---

## 2. Social Media Management
- **Multi-Platform Publishing**
  - Facebook: Pages manage + publish, read engagement metrics
  - Instagram: Basic + content publish via Facebook Graph API
  - Twitter/X: Tweet read + write, user read, offline access (OAuth 2.0)
  - TikTok: User info, video list, video upload
  - YouTube: Upload + read via Google OAuth
- **Post Scheduling**
  - Schedule content to publish at specific dates/times
  - Status tracking: Draft, scheduled, published, failed
  - Media attachment support: Image, video, GIF
- **Approval Workflow**
  - Multi-level post approval system: Pending, approved, rejected
  - Role-based approval chains
- **Post Analytics**
  - Per-post metrics: Impressions, reach, likes, comments, shares, clicks
  - Engagement rate calculation
  - Sentiment analysis on post performance
- **Media Asset Library**
  - Upload, tag, organize campaign images and videos
  - Centralized media management
- **OAuth Security**
  - Tenant-level OAuth configuration per platform
  - AES-256-GCM encrypted OAuth token storage in TenantSecrets
  - Each tenant configures their own social media apps

---

## 3. Voter Outreach (SMS, WhatsApp & USSD)
- **Multi-Channel Messaging**
  - Bulk SMS via Africa's Talking API
  - WhatsApp Business API broadcasts
  - USSD interactive menu-based sessions
- **Voter Database**
  - Voter CRUD: firstName, lastName, phone, nationalId, location
  - Bulk import capability
  - Opt-out management and consent tracking
  - Multi-language preferences: Swahili, English, local languages
  - Preferred channel per voter
  - Registration status tracking
  - Demographics: Gender, dateOfBirth, ageGroup
- **Voter Segments**
  - Dynamic filter-based segments: County, age group, gender, language, registration status
  - Segment preview with voter count
  - Filter logic in JSON format
- **Campaign Management**
  - Full lifecycle: Draft → Scheduled → Sending → Completed → Failed
  - A/B testing: Variant A/B messages with traffic split percentage
  - Scheduling: Set campaign launch date and time
  - Personalization: `{FirstName}`, `{LastName}`, `{County}`, `{PollingStation}` tokens
  - Multi-language: bodySw (Swahili), bodyEn (English), bodyLocal (local language)
  - Cost estimation: Per-message cost in KES, total campaign projection
  - Rate limiting: Batch processing with 500ms delays between batches of 50
- **Delivery Tracking**
  - Real-time delivery statistics via WebSocket/Pusher
  - Per-message status: Queued → Sent → Delivered → Failed
  - Failure reasons and message IDs
  - Delivery timestamps: sentAt, deliveredAt
  - Cost per delivery in KES
  - Webhook handler for Africa's Talking delivery callbacks
  - Webhook signature validation (`X-AT-Signature` header)
- **Africa's Talking Integration**
  - Bulk SMS with sandbox support
  - Balance checking
  - Custom sender ID support (non-sandbox)
  - Kenya-focused SMS infrastructure

---

## 4. Sentiment Analysis
- **County-Level Analysis**
  - AI-powered via Anthropic Claude (Sonnet / Opus)
  - Sentiment scoring: 0-100 numeric score
  - Labels: positive, negative, neutral, mixed
  - Constituency-level drill-down
  - Ward-level drill-down
- **Key Themes Extraction**
  - Identifies what people are talking about
  - Summary generation with key themes
  - Positive indicators and negative indicators lists
- **Crisis Alerts**
  - Real-time notifications on negative sentiment spikes
  - Push notification to tenant managers
  - WebSocket event: `sentiment:alert`
- **Trend Analysis**
  - Historical sentiment trends over time
  - Trend chart visualization
- **Competitor Analysis**
  - Competitor radar: Multi-candidate sentiment comparison
  - Comparative sentiment tracking
- **Source Aggregation**
  - Twitter/X API v2: Recent tweets
  - Google News / Serper API: Kenyan politics search results
  - RSS feeds: Kenyan media (Nation, Standard, Citizen newspapers)
- **Performance Optimization**
  - 6-hour caching strategy (reduces API costs by 90%+)
  - Cache invalidation on expiry
- **Sentiment Visualization**
  - Dashboard overview with trend chart
  - Sentiment gauge: Radial bar chart (green/amber/crimson zones)
  - Kenya map: County heatmap colored by sentiment score
  - Live feed: Real-time sentiment mentions stream
  - Reports: Saved analysis with PDF viewer

---

## 5. Field Agent Tracker
- **Agent Hierarchy (5 Levels)**
  - NATIONAL → COUNTY → CONSTITUENCY → WARD → POLLING STATION
  - Self-referencing parent/child relationships
  - Assignment to specific geographic levels
- **Agent Management**
  - Agent CRUD with geo-scoping
  - Status tracking: recruited, active, suspended, inactive
  - Training completion tracking
  - Phone number + national ID tracking
- **GPS Check-in System**
  - Real-time GPS check-ins with Kenya bounding box validation
  - Accuracy recording
  - Check-in types: Arrival, departure, patrol, meeting
  - Offline sync: Queue check-ins locally, sync on reconnect
  - Real-time location updates on manager map
- **Live Agent Map**
  - Agent locations color-coded by recency: Green (< 2hrs), Amber (2-8hrs), Grey (> 8hrs)
  - Critical incident pulsing markers
  - Route tracking: Travel history visualization
- **Incident Reporting**
  - Category-based classification
  - Severity levels: Low, Medium, High, Critical
  - Title, description, GPS coordinates
  - Photo attachment (up to 4 images)
  - Status workflow: Reported → Investigating → Resolved → Closed
  - Resolution notes
  - Real-time alerts for critical incidents
- **Video Calls**
  - Direct communication with field agents
  - Real-time coordination
- **Agent Performance Analytics**
  - Check-in frequency tracking
  - Activity history timeline
  - Agent self-dashboard with personal stats
- **Real-Time Infrastructure**
  - Agent location updates via WebSocket/Pusher
  - Live stats: Total agents, active today, checked in

---

## 6. GIS Interactive Map System
- **Kenya Geographic Data**
  - 47 counties with GeoJSON boundaries
  - 290 constituencies with boundaries
  - 1,450 wards with boundaries
  - Polling station locations with coordinates
  - All seeded with IEBC codes (KE001-KE047)
- **Interactive Map**
  - Maplibre GL engine with dark theme
  - Zoom, pan, interactive selection controls
  - County hover/click: Animated stats card (name, voters, agents, sentiment, campaigns)
  - Offline map tiles via PMTiles
  - County Manager restriction: Map locked to their county with `maxBounds`
- **Data Overlays**
  - Sentiment overlay: County fill color based on sentiment score
  - Agent location overlay: Color-coded by recency
  - Heatmap layer: Voter outreach density per ward centroid
  - Incident markers: Red exclamation with pulsing animation
  - Voter distribution overlays
- **County Stats Panel**
  - Registered voters per county
  - Sentiment score with color indicator
  - Active field agent count
  - Active campaign count

---

## 7. Translator Studio
- **12 Kenyan Languages**
  - English (en)
  - Swahili (sw)
  - Kikuyu (ki)
  - Dholuo (lu)
  - Kamba (ka)
  - Kalenjin (kl)
  - Kisii / Ekegusii (ks)
  - Somali (so)
  - Maasai (mas)
  - Mijikenda (mij)
  - Luhya (luy)
  - Meru (mer)
- **Multi-Provider Translation Cascade**
  - Tier 1: Google Translate Cloud API v2 — sw, en, so, ar + Tier 2
  - Tier 2: Google Translate — ki, lu, ka, kl, ks
  - Fallback: LibreTranslate — Swahili + regional languages
  - Last Resort: Anthropic Claude Haiku — cost-efficient for rare languages
- **Translation Features**
  - Real-time translation with two-panel UI (source left, target right)
  - Animated language swap button (180° rotation)
  - Provider detection display (which engine translated)
  - Bulk translation mode: Translate to 5 major languages simultaneously
  - Translation history tracking
  - Token usage tracking per translation

---

## 8. AI Voter Education System
- **AI Chatbot ("Ask Elimu")**
  - Streaming SSE responses (character-by-character)
  - Multi-language: Swahili, English, Kikuyu, Dholuo, Kamba
  - Language selector pill group
  - Constitutional grounding: Constitution of Kenya 2010, IEBC Act, Elections Act 2011
  - Non-partisan: Never endorses or criticizes candidates/parties
  - Safety guardrails: Redirects illegal/violent queries to legal channels
  - Chat session persistence and history
- **Education Topics**
  - Voter registration: How to register, required documents
  - Election day guidance: ID requirements, polling procedures, spoiled ballots
  - Electoral positions: President, Governor, Senator, Women Rep, MP, MCA
  - Rights & responsibilities: Constitutional rights, anti-corruption
  - Candidate explorer: Browse candidates by position/location
  - Polling guide: Find your polling station, what to expect
  - Suggested prompts in Swahili
- **Interactive Tools**
  - Constitutional rights explorer (6 categories, 18 rights)
  - Electoral positions guide with full details
  - Voting process step-by-step guide
  - Devolution and county governance explainer
  - Practice ballot simulator (6-ballot election)
  - Fake news detection training game
  - Interactive civic knowledge quiz
  - Rights quest game with badges

---

## 9. Town Hall & Event Management
- **Event Organization**
  - Schedule and manage community meetings (barazas)
  - Event CRUD with date, location, description
  - County-level event filtering
- **Meeting Coordination**
  - Track attendance and participation
  - Manage event logistics
  - Location mapping integration
- **Community Engagement**
  - Public event discovery
  - RSVP and attendance tracking
  - Post-event reporting

---

## 10. Volunteer Portal
- **Volunteer Recruitment**
  - Public volunteer registration
  - Full profile capture: fullName, email, phone, county, ward, pollingStation
  - Login token generation for volunteer access
- **Volunteer Management**
  - Field agents can recruit and manage volunteers
  - Active/inactive status tracking
  - County-level volunteer organization
  - Assignment to specific wards or polling stations
- **Volunteer Engagement**
  - Task assignment and tracking
  - Communication tools
  - Activity tracking

---

## 11. Campaign Dashboard & Analytics
- **Real-Time Metrics**
  - Stats overview: Field agents, registered voters, messages sent, active campaigns, sentiment score
  - Live data visualization widgets
  - Campaign progress tracking
- **Analytics Widgets**
  - Interactive Kenya map with sentiment overlay
  - Recent messages feed with delivery status badges
  - Recent agent check-ins feed
  - Campaign performance metrics
- **Achievement Tracking**
  - Track campaign milestones and goals
  - Development and achievement archiving
  - Progress towards voter targets
- **Quick Actions**
  - New Campaign launch
  - View Agents
  - Sentiment Analysis
  - View GIS Map

---

## 12. Multi-Tenancy & Security
- **Tenant Isolation**
  - Database-level isolation per campaign (all tables have `tenantId`)
  - Row-level security: All queries automatically scoped by tenant
  - Tenant-specific branding: slug, logoUrl, timezone, smsSenderId
  - Shared geographic data: Counties, constituencies, wards (no tenantId)
- **API Key Management**
  - AES-256-GCM encrypted tenant API keys
  - 8 provider keys: Anthropic, Africa's Talking, Google Translate, ElevenLabs, Replicate, Firebase, Maptiler
  - 5 social media OAuth apps per tenant
  - Masked display in UI
- **Authentication & Authorization**
  - RS256 asymmetric JWT encryption
  - HttpOnly, Secure, SameSite=Strict cookies
  - Access token: 1-hour expiry, Refresh token: 7-day expiry with rotation
  - Password hashing: bcrypt with 12 rounds
  - Rate limiting: Signup 5/hr, API protection
  - Input validation: Zod v4 on every endpoint
- **4 User Roles with 26+ Permissions**
  - SUPER_ADMIN: Platform admin, sees everything across tenants
  - ASPIRANT: Political candidate, owns a campaign, manages agents
  - FIELD_AGENT: Field operations only, GPS check-ins, incident reporting
  - VOTER: Education access, community participation
- **Audit & Compliance**
  - Full audit logging: All user actions tracked
  - IEBC standards compliance for data protection and electoral conduct
  - Enterprise-grade AES-256 encryption at rest and in transit
  - 99.9% uptime SLA

---

## 13. Kenya Localization
- **Geographic Data**
  - All 47 counties with population and voter registration data
  - 290 constituencies with boundaries
  - 1,450 wards fully mapped
  - 24,500+ polling stations with coordinates
  - IEBC codes (KE001-KE047)
- **Currency & Pricing**
  - All billing in KES (Kenyan Shillings)
  - One-time campaign fees (no subscriptions)
  - Position-based pricing: MCA (200K), MP (300K), Women Rep/Senator (500K), Governor (1M), President (47M)
- **Cultural Context**
  - Kenyan electoral positions with full constitutional details
  - Local visual elements: Flag colors, Nairobi skyline, Mt Kenya, Lake Victoria, Rift Valley
  - Matatus, boda bodas, local markets in AI-generated content
  - Africa/Nairobi timezone default
  - Kenyan media sources for sentiment aggregation

---

## 14. Mobile Apps (Android & iOS)
- **Capacitor 8 Native Shell**
  - Wraps web app as native Android + iOS application
  - Edge-to-edge display support
  - Custom splash screen with KPCC branding
  - Dark style status bar with forest green background
- **Native Features**
  - GPS geolocation: High accuracy, 10s timeout
  - Camera: Base64 capture for incident photos
  - Push notifications: FCM with deep-link routing
  - Biometric auth: Fingerprint/Face ID login
  - Network listener: Auto-sync offline queue on reconnect
- **Offline Capabilities**
  - Offline check-in queue: Queue GPS check-ins locally, sync on reconnect
  - Capacitor Preferences for local storage
  - PWA service worker for offline page caching
  - GIS data cache-first, 1-hour expiry
  - Sentiment reports stale-while-revalidate, 6-hour expiry

---

## 15. Community & Social Features
- **Community Forum ("Mtaani")**
  - County-level discussion boards
  - Ward and constituency-level forums
  - Public participation platforms
- **Group Discussions**
  - Social media group integration
  - Campaign supporter groups
  - Moderated discussion spaces
- **Voter Engagement**
  - Track aspirant promises and records
  - Local ward-level updates
  - Community forum participation
  - Constituency-level discourse

---

## 16. Development Goals & Achievement Archiving
- **Vision Agenda Management**
  - Clean Water & Sanitation initiatives
  - Healthcare Improvement programs
  - Education Access enhancement
  - Youth Employment initiatives
  - Agricultural Support programs
  - Infrastructure development
  - Women & Marginalized Groups empowerment
  - Environmental Conservation projects
  - Housing & Urban Development
  - Community Engagement platforms
- **Achievement Tracking**
  - Archive completed development projects
  - Track campaign promises fulfillment
  - Public transparency dashboard
  - Progress reporting to constituents

---

## 17. Pricing Tiers
| Position | Price (KES) | Scope |
|---|---|---|
| MCA | 200,000 | 1 Ward |
| MP | 300,000 | 5-8 Wards |
| Women Rep | 500,000 | Constituency-level |
| Senator | 500,000 | County-wide |
| Governor | 1,000,000 | County-wide |
| Presidential | 47,000,000 | All 47 counties |
| Extra Ward Fee | 2,000/ward | Counties with 40+ wards |

All prices are one-time campaign fees. No monthly subscriptions.

---

## 18. Platform Infrastructure
- **Tech Stack**
  - Next.js 16.2 (App Router) with React 19.2
  - TypeScript 6.0 (strict mode)
  - PostgreSQL + Prisma 7.x ORM (30+ database tables)
  - Tailwind CSS v4.2 design system
  - Zustand 5.0 (client state) + TanStack Query 5.99 (server state)
  - Pusher / Socket.io for real-time WebSocket updates
  - Maplibre GL 5.23 for interactive maps
  - Anthropic Claude for AI across all modules
- **Deployment**
  - Vercel-optimized for edge deployment
  - Node.js 22 LTS, PostgreSQL 14+
  - CI/CD ready with build scripts
  - Demo data: 2 tenants, 10 users, 47 counties, sample voters and agents
  - Demo login available
- **Database Models (30+ Tables)**
  - Multi-tenancy: Tenant, User, Session, Invite, AuditLog, Device, TenantSecrets
  - Geography: County, Constituency, Ward, PollingStation
  - Outreach: Voter, VoterSegment, SegmentMember, OutreachCampaign, MessageDelivery
  - Content: ContentHistory
  - Sentiment: SentimentCache, SocialMention
  - Field Ops: Agent, Volunteer, AgentCheckIn, Incident
  - Social Media: SocialAccount, ScheduledPost, PostAnalytics, MediaAsset, PostApproval
  - Usage: UsageCounter
  - Education: EducationSession

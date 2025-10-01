# Dental Imaging Platform - Design Guidelines

## Design Approach
**Selected Approach:** Design System (Carbon Design + Healthcare Industry Standards)

**Justification:** Healthcare applications demand trust, clarity, and professional credibility. This utility-focused platform prioritizes data visualization, medical image viewing, and complex information hierarchy. Drawing from Carbon Design System principles combined with established healthcare UI patterns ensures accessibility, reliability, and user confidence.

## Core Design Elements

### A. Color Palette

**Primary Colors (Trust & Medical Professionalism):**
- Primary Blue: 205 85% 45% (conveys trust, medical professionalism)
- Primary Dark: 205 90% 25% (depth, serious medical context)
- Primary Light: 205 80% 92% (backgrounds, subtle highlights)

**Semantic Colors:**
- Success/Healthy: 140 65% 45% (positive results, healthy indicators)
- Warning/Attention: 35 90% 55% (requires attention, moderate concern)
- Error/Critical: 355 75% 50% (critical issues, urgent attention)
- Info/Neutral: 200 75% 50% (informational messages)

**Neutral Palette (Clean Medical Environment):**
- Background Dark: 210 15% 12% (dark mode primary)
- Surface Dark: 210 12% 18% (cards, panels)
- Text Primary Dark: 0 0% 95% (high contrast text)
- Text Secondary Dark: 0 0% 70% (supporting text)
- Border: 210 15% 25% (dividers, outlines)

**Background Light (Optional Light Mode):**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text Primary: 210 15% 15%

### B. Typography

**Font Families:**
- Primary: 'Inter' (clean, highly legible for medical data)
- Monospace: 'JetBrains Mono' (for technical data, measurements)

**Type Scale:**
- Hero/Display: text-5xl to text-6xl, font-bold (page titles)
- H1: text-4xl, font-semibold (section headers)
- H2: text-3xl, font-semibold (subsections)
- H3: text-2xl, font-medium (component headers)
- Body Large: text-lg, font-normal (primary content)
- Body: text-base, font-normal (standard text)
- Small: text-sm, font-normal (metadata, captions)
- Micro: text-xs, font-medium (labels, tags)

**Medical Data Typography:**
- Patient names: font-semibold
- Diagnosis terms: font-medium with hover tooltips
- Technical measurements: monospace font
- Report text: line-height relaxed for readability

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Micro spacing: p-2, gap-2 (tight groupings)
- Standard spacing: p-4, gap-4, m-4 (default component padding)
- Section spacing: p-8, py-12 (content sections)
- Major divisions: py-16, py-20 (page sections)

**Grid System:**
- Dashboard layouts: 12-column grid
- 3D viewer + sidebar: 2/3 + 1/3 split (lg:grid-cols-3)
- Image gallery: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Form layouts: single column, max-w-2xl

### D. Component Library

**Authentication & Onboarding:**
- Split-screen login: Left side with medical imagery/branding, right side with form
- Role selector: Large card-based selection (Dentist/Patient) with icons
- Dropdown selectors: Custom styled with search functionality for dentistry/dentist selection
- Professional welcome screens with clear value propositions

**Navigation:**
- Top navigation bar: Fixed, dark surface with logo, user profile, role indicator
- Sidebar navigation: Collapsible, icon + label, active state highlighting
- Role-based menu items: Different navigation for dentist vs patient
- Breadcrumbs: For deep navigation hierarchies

**Dashboard Components:**
- Summary cards: Elevated surfaces with key metrics/status
- Recent activity feed: Timeline-style layout with timestamps
- Quick actions: Prominent CTA buttons for common tasks
- Status indicators: Color-coded health status, report availability

**Image Viewing & 3D Rendering:**
- Image viewer: Full-screen capable, zoom controls, comparison slider
- 3D tooth model viewer: Dark background, orbital controls, measurement tools
- Image gallery: Grid with thumbnails, lightbox expansion
- Before/After comparison: Side-by-side or overlay slider
- Annotation tools: Drawing, measurements, notes overlay

**Chat Interface:**
- Fixed chat panel: Right sidebar or bottom drawer
- Message bubbles: Patient (right, primary color), AI assistant (left, neutral)
- Technical term highlighting: Clickable terms with simplified definitions
- Context display: Show relevant report section alongside chat
- Quick questions: Suggested question chips
- Upload area: For asking questions about specific images

**Medical Reports:**
- Report viewer: Clean document layout with sections
- Terminology tooltips: Hover/click for layman's terms
- Highlight system: Color-coded severity/importance
- Print/export options: PDF generation, share controls
- Version history: Track report updates

**File Upload (Dentist View):**
- Drag-and-drop zones: Large, clear target areas
- File type indicators: X-ray vs photo icons
- Upload progress: Linear progress bars with percentage
- Batch upload: Multiple file handling
- Preview thumbnails: Before final submission

**Data Tables:**
- Patient lists: Sortable, filterable, searchable
- Appointment history: Chronological with status badges
- Image metadata: Technical details in clean table format

**Forms & Inputs:**
- Clean form layouts: Consistent spacing, clear labels above inputs
- Input validation: Inline error messages with helpful guidance
- Date pickers: Calendar interface for appointments
- File inputs: Custom styled with preview
- Multi-step forms: Progress indicator for onboarding

**Modals & Overlays:**
- Confirmation dialogs: Clear action buttons, warning states
- Image lightbox: Full-screen with controls
- Info popovers: Contextual help and definitions
- Loading states: Skeleton screens for 3D rendering

**Status & Feedback:**
- Toast notifications: Top-right, auto-dismiss with action options
- Loading indicators: Spinners for processing, progress for uploads
- Empty states: Friendly illustrations with clear CTAs
- Error states: Helpful recovery actions

### E. Interactions & Animations

**Minimal, Purposeful Motion:**
- Page transitions: Subtle fade (150ms)
- Modal entry: Scale + fade (200ms)
- Hover states: Subtle elevation or color shift
- Focus states: Clear outline for accessibility
- Loading: Smooth skeleton screens, no distracting spinners
- 3D model: Smooth rotation, zoom with damping

**Critical Interaction Patterns:**
- Image comparison: Smooth slider interaction
- Chat scroll: Auto-scroll to new messages
- Form validation: Real-time feedback
- File upload: Visual progress indication

## Images

**Hero/Login Screen:**
- Requirement: Professional dental imaging background
- Description: High-quality, slightly blurred dental office or clean tooth X-ray visualization
- Placement: Left half of split-screen login, behind subtle gradient overlay
- Treatment: Desaturated for professionalism, maintains focus on login form

**Dashboard Backgrounds:**
- No large hero images in dashboard
- Small icons/illustrations for empty states
- Medical-grade photography for educational tooltips

**3D Model Context:**
- Dark, neutral background for 3D tooth rendering
- No competing visual elements around viewer

## Key Design Principles

1. **Medical Trust**: Professional color palette, clean typography, clear hierarchy
2. **Information Clarity**: High contrast, generous spacing, obvious interactivity
3. **Data Visualization**: Purpose-built components for medical imaging and 3D models
4. **Accessibility**: WCAG AA compliance, clear focus states, screen reader support
5. **Progressive Disclosure**: Show complexity only when needed, simplify by default
6. **Context Awareness**: Different interfaces for dentist vs patient roles
7. **Responsive Design**: Full functionality across devices, optimized for desktop primary use
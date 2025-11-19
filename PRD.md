# Planning Guide

A project milestone monitoring dashboard that analyzes team sentiment and communication patterns across project phases, helping project managers identify risks and celebrate wins through intelligent analysis of team interactions.

**Experience Qualities**: 
1. **Insightful** - Surfaces actionable intelligence from communication patterns, making invisible team dynamics visible through data visualization
2. **Professional** - Maintains a serious, enterprise-grade aesthetic that instills confidence in data accuracy and business utility
3. **Proactive** - Anticipates problems before they escalate by highlighting sentiment trends and engagement patterns across milestones

**Complexity Level**: Light Application (multiple features with basic state)
  - Multiple interconnected views (dashboard, milestones, communications, sentiment analysis) with persistent project data and simulated real-time monitoring capabilities

## Essential Features

### Milestone Timeline Tracker
- **Functionality**: Visual timeline showing project milestones with status, dates, and progress indicators
- **Purpose**: Provides at-a-glance understanding of project progression and upcoming deadlines
- **Trigger**: Automatically loads on app launch; updates when milestones are marked complete
- **Progression**: View timeline → Select milestone → View details → Update status → See sentiment analysis
- **Success criteria**: Users can quickly identify which phase the project is in and what's coming next

### Communication Sentiment Analysis
- **Functionality**: Analyzes text from simulated Teams messages, emails, and task comments to gauge team morale and project health
- **Purpose**: Early warning system for team burnout, conflict, or disengagement that traditional metrics miss
- **Trigger**: Runs analysis when viewing milestone details or refreshing dashboard
- **Progression**: Select milestone → View communications → AI analyzes sentiment → Display sentiment score with breakdown → Show trends over time
- **Success criteria**: Sentiment scores are accurate and actionable, with clear indicators of positive/negative/neutral trends

### Risk Detection Dashboard
- **Functionality**: Aggregates sentiment data, missed deadlines, and communication frequency to calculate risk scores per milestone
- **Purpose**: Provides executive summary of project health with predictive risk indicators
- **Trigger**: Updates automatically based on milestone status and sentiment analysis
- **Progression**: View dashboard → Identify high-risk milestones → Drill into details → Review communications → Take action
- **Success criteria**: Risk scores correlate with actual project challenges and provide early warning of problems

### Team Engagement Metrics
- **Functionality**: Tracks communication frequency, response times, and participation patterns across team members
- **Purpose**: Identifies team members who may be overwhelmed, disengaged, or blocking progress
- **Trigger**: Calculated from communication data when viewing milestone or dashboard
- **Progression**: View engagement metrics → Identify outliers → Review specific communications → Take corrective action
- **Success criteria**: Engagement patterns reveal actionable insights about team dynamics

## Edge Case Handling
- **No communications data**: Display empty state encouraging project setup or data sync
- **All negative sentiment**: Show supportive messaging about addressing team concerns rather than alarming indicators
- **Overdue milestones**: Clear visual distinction without creating panic; suggest intervention actions
- **New project setup**: Guided onboarding flow to add milestones and simulate data for demonstration

## Design Direction
The design should evoke confidence and clarity—a professional dashboard that feels like enterprise SaaS tools (Monday.com, Asana) with data visualization prominence. It should feel serious and trustworthy, using clean lines and structured layouts that emphasize data hierarchy. The interface should be rich enough to display complex information without feeling cluttered, using cards, charts, and progressive disclosure.

## Color Selection
Triadic color scheme balanced for professional enterprise application with clear semantic meaning for status indicators

- **Primary Color**: Deep Blue (oklch(0.45 0.15 250)) - Communicates trust, stability, and enterprise professionalism; used for primary actions and key UI elements
- **Secondary Colors**: 
  - Slate Gray (oklch(0.55 0.02 250)) - Supporting neutral for secondary actions and backgrounds
  - Cool Gray (oklch(0.75 0.01 250)) - Subtle backgrounds and disabled states
- **Accent Color**: Vibrant Teal (oklch(0.65 0.15 190)) - Highlights active states, success indicators, and positive sentiment
- **Foreground/Background Pairings**:
  - Background (White oklch(0.98 0 0)): Dark charcoal text (oklch(0.25 0.02 250)) - Ratio 13.1:1 ✓
  - Card (Light gray oklch(0.96 0.005 250)): Dark charcoal text (oklch(0.25 0.02 250)) - Ratio 12.5:1 ✓
  - Primary (Deep Blue oklch(0.45 0.15 250)): White text (oklch(0.99 0 0)) - Ratio 8.2:1 ✓
  - Secondary (Slate Gray oklch(0.55 0.02 250)): White text (oklch(0.99 0 0)) - Ratio 5.1:1 ✓
  - Accent (Vibrant Teal oklch(0.65 0.15 190)): Dark text (oklch(0.25 0.02 250)) - Ratio 6.8:1 ✓
  - Muted (Light slate oklch(0.92 0.01 250)): Medium gray text (oklch(0.50 0.02 250)) - Ratio 4.9:1 ✓

## Font Selection
Typography should convey modern professionalism with excellent legibility at various scales, using a clean geometric sans-serif that feels contemporary and enterprise-appropriate, similar to interfaces used by Microsoft and Atlassian products.

- **Typographic Hierarchy**:
  - H1 (Dashboard Title): Inter Bold/32px/tight letter spacing/-0.02em/leading-tight
  - H2 (Section Headers): Inter Semibold/24px/normal letter spacing/leading-snug  
  - H3 (Card Titles): Inter Semibold/18px/normal letter spacing/leading-normal
  - Body (Content Text): Inter Regular/15px/normal letter spacing/leading-relaxed
  - Caption (Metadata): Inter Medium/13px/tight letter spacing/leading-normal/text-muted-foreground
  - Data Display (Metrics): Inter Semibold/20px/tabular numbers/tight tracking

## Animations
Animations should feel purposeful and professional—subtle enough for an enterprise context but present enough to guide attention and communicate state changes. The balance leans toward functionality over delight, with smooth transitions that reduce cognitive load.

- **Purposeful Meaning**: Motion reinforces data relationships (milestone → communications → sentiment flow) and guides user attention to important status changes without feeling playful
- **Hierarchy of Movement**: 
  - High priority: Risk score changes, sentiment shifts, milestone completion (200-300ms transitions)
  - Medium priority: Card reveals, tab switches, modal appearances (150-250ms)
  - Low priority: Hover states, icon animations (100-150ms)

## Component Selection
- **Components**: 
  - Cards for milestone containers and metric displays (rounded, with subtle shadows)
  - Tabs for switching between dashboard views (Overview, Milestones, Communications, Analytics)
  - Progress indicators for milestone completion (with percentage labels)
  - Badge for status indicators (color-coded: green=complete, blue=in-progress, red=at-risk, gray=planned)
  - Dialog for milestone detail views with sentiment breakdown
  - ScrollArea for communication feeds
  - Separator for visual section breaks
  - Avatar for team member identification
  - Tooltip for additional context on metrics
  - Alert for risk warnings and important notifications
  
- **Customizations**: 
  - Custom sentiment gauge component (semi-circle progress with color gradient)
  - Timeline component with connecting lines between milestones
  - Communication card with sender, timestamp, sentiment badge
  - Risk score calculator card with contributing factors breakdown
  
- **States**: 
  - Buttons: Primary (solid blue), Secondary (outlined), Destructive (red for critical actions)
  - Inputs: Focus ring with primary color, error state with red border
  - Cards: Hover lift effect (subtle shadow increase), selected state with accent border
  - Badges: Semantic colors (green/blue/yellow/red) with sufficient contrast
  
- **Icon Selection**: 
  - @phosphor-icons/react for consistent iconography
  - ChartBar for analytics views
  - ChatCircle for communications
  - CheckCircle for completed milestones  
  - Warning for risks and alerts
  - TrendUp/TrendDown for sentiment trends
  - Users for team engagement
  - Calendar for timeline view
  
- **Spacing**: 
  - Page padding: px-6 py-4
  - Card internal padding: p-6
  - Section gaps: gap-6 for major sections, gap-4 for related items, gap-2 for tight groupings
  - Consistent use of Tailwind spacing scale (multiples of 4px)
  
- **Mobile**: 
  - Stack timeline horizontally with horizontal scroll on mobile
  - Convert multi-column dashboard to single column below 768px
  - Collapsible sidebar navigation becomes drawer menu
  - Cards maintain full width with adjusted padding (p-4 instead of p-6)
  - Tab navigation becomes horizontal scroll strip
  - Data tables switch to card-based layout on mobile

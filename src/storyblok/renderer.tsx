import "server-only";
import { AccoladesBlok } from "@/bloks/AccoladesBlok";
import { ArticleBlok } from "@/bloks/ArticleBlok";
import { AwardBlok } from "@/bloks/AwardBlok";
import { BadgeBlok } from "@/bloks/BadgeBlok";
import { BlogGridBlok } from "@/bloks/BlogGridBlok";
import { BoxBlok } from "@/bloks/BoxBlok";
import { CareerHistoryItemBlok } from "@/bloks/CareerHistoryItemBlok";
import { CarouselBlok } from "@/bloks/CarouselBlok";
import { CitedQuoteBlok } from "@/bloks/CitedQuoteBlok";
import { ContentBandBlok } from "@/bloks/ContentBandBlok";
import { DividerBlok } from "@/bloks/DividerBlok";
import { GridBlok } from "@/bloks/GridBlok";
import { GridItemBlok } from "@/bloks/GridItemBlok";
import { HeroBlok } from "@/bloks/HeroBlok";
import { ImageBlok } from "@/bloks/ImageBlok";
import { MediaVideoLinkBlok } from "@/bloks/MediaVideoLinkBlok";
import { MermaidBlok } from "@/bloks/MermaidBlok";
import { NavLinkBlok } from "@/bloks/NavLinkBlok";
import { PageBlok } from "@/bloks/PageBlok";
import { PageHeaderBlok } from "@/bloks/PageHeaderBlok";
import { ProjectItemBlok } from "@/bloks/ProjectItemBlok";
import { ProjectsListBlok } from "@/bloks/ProjectsListBlok";
import { PromptBlok } from "@/bloks/PromptBlok";
import { ProofItemBlok } from "@/bloks/ProofItemBlok";
import { PublicEventBlok } from "@/bloks/PublicEventBlok";
import { PublicEventsBlok } from "@/bloks/PublicEventsBlok";
import { RecentPostsBlok } from "@/bloks/RecentPostsBlok";
import { RichTextBlok } from "@/bloks/RichTextBlok";
import { SectionBlok } from "@/bloks/SectionBlok";
import { SimilarArticlesBlok } from "@/bloks/SimilarArticlesBlok";
import { SiteSettingsBlok } from "@/bloks/SiteSettingsBlok";
import { SnippetBlok } from "@/bloks/SnippetBlok";
import { SocialLinkBlok } from "@/bloks/SocialLinkBlok";
import { SocialLinksBlok } from "@/bloks/SocialLinksBlok";
import { StatItemBlok } from "@/bloks/StatItemBlok";
import { StatStripBlok } from "@/bloks/StatStripBlok";
import { StreamBandBlok } from "@/bloks/StreamBandBlok";
import { SummaryTrioBlok } from "@/bloks/SummaryTrioBlok";
import { TableOfContentsBlok } from "@/bloks/TableOfContentsBlok";
import { TypographyBlok } from "@/bloks/TypographyBlok";
import { VerticalSpacingBlok } from "@/bloks/VerticalSpacingBlok";
import { registerBlokRuntime } from "@/storyblok/blok-runtime";
import {
  createBlokRenderer,
  createRichText,
  createStoryContent,
} from "@/storyblok/lib";

export const blokComponents = {
  article: ArticleBlok,
  accolades: AccoladesBlok,
  award: AwardBlok,
  badge: BadgeBlok,
  blog_grid: BlogGridBlok,
  box: BoxBlok,
  career_history_item: CareerHistoryItemBlok,
  carousel: CarouselBlok,
  cited_quote: CitedQuoteBlok,
  content_band: ContentBandBlok,
  divider: DividerBlok,
  grid: GridBlok,
  grid_item: GridItemBlok,
  hero: HeroBlok,
  image: ImageBlok,
  media_video_link: MediaVideoLinkBlok,
  mermaid: MermaidBlok,
  nav_link: NavLinkBlok,
  page: PageBlok,
  page_header: PageHeaderBlok,
  project_item: ProjectItemBlok,
  projects_list: ProjectsListBlok,
  recent_posts: RecentPostsBlok,
  prompt: PromptBlok,
  proof_item: ProofItemBlok,
  public_event: PublicEventBlok,
  public_events: PublicEventsBlok,
  rich_text: RichTextBlok,
  section: SectionBlok,
  similar_articles: SimilarArticlesBlok,
  site_settings: SiteSettingsBlok,
  snippet: SnippetBlok,
  social_link: SocialLinkBlok,
  social_links: SocialLinksBlok,
  stat_item: StatItemBlok,
  stat_strip: StatStripBlok,
  stream_band: StreamBandBlok,
  summary_trio: SummaryTrioBlok,
  table_of_contents: TableOfContentsBlok,
  typography: TypographyBlok,
  vertical_spacing: VerticalSpacingBlok,
};

export const REGISTERED_BLOK_COMPONENTS = new Set(Object.keys(blokComponents));

export const BlokRenderer = createBlokRenderer(blokComponents);

export const StoryContent = createStoryContent(BlokRenderer);
export const RichText = createRichText(BlokRenderer);

registerBlokRuntime({ BlokRenderer, RichText });

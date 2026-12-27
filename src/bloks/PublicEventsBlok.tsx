import "server-only";
import type { FC } from "react";
import { PaginatedList } from "@/components/paginated-list";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type PublicEventChildBlokData = SbBlokData & {
  event_date?: string;
};

type PublicEventsBlokData = SbBlokData & {
  events?: PublicEventChildBlokData[];
  variant?: string;
};

type PublicEventsBlokProps = StoryRenderProps & {
  blok: PublicEventsBlokData;
};

const EVENTS_PER_PAGE = 3;

const getEventTimestamp = (value: string | undefined): number => {
  if (!value) {
    return 0;
  }

  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? timestamp : 0;
};

export const PublicEventsBlok: FC<PublicEventsBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  const events = [...(blok.events ?? [])].sort((left, right) => {
    return (
      getEventTimestamp(right.event_date) - getEventTimestamp(left.event_date)
    );
  });

  if (events.length === 0) {
    return null;
  }

  const variant = blok.variant === "full" ? "full" : "ledger";
  const items = events.map((eventBlok) => (
    <BlokRenderer
      blok={eventBlok}
      key={eventBlok._uid}
      pathname={pathname}
      story={story}
    />
  ));

  return (
    <section {...storyblokEditable(blok)}>
      {variant === "full" ? (
        <PaginatedList
          className="@container flex flex-col gap-12"
          pageSize={EVENTS_PER_PAGE}
        >
          {items}
        </PaginatedList>
      ) : (
        <div className="flex flex-col">{items}</div>
      )}
    </section>
  );
};

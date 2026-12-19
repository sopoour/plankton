import { Generell, Team } from "@app/services/graphql/types";

export type IconLink = {
  type: 'tiktok' | 'spotify' | 'email' | 'instagram' | 'appleMusic' | 'youtube' | 'bandcamp' | 'link' | 'tidal' | 'linktree' | 'linkedin';
  id?: string;
  link?: string;
};

export type AboutType = {
  generell: Pick<Generell, "about" | "aboutBild" | "aboutBildMobile">;
  teamCollection: {
    items: Team [];
  }
}
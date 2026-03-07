import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const DEFAULT_TITLE = 'Angular Test Project';
const DEFAULT_DESCRIPTION =
  'Modern Angular 21 SPA with Tailwind CSS. Build fast, scalable web apps with lazy loading and SEO-friendly server-side rendering.';

export interface SeoRouteData {
  title?: string;
  description?: string;
  image?: string;
}

function getLeafRoute(state: RouterStateSnapshot) {
  let route = state.root;
  while (route.firstChild) {
    route = route.firstChild;
  }
  return route;
}

@Injectable()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override buildTitle(routerState: RouterStateSnapshot): string {
    const data = getLeafRoute(routerState).routeConfig?.data as SeoRouteData | undefined;
    return data?.title ?? DEFAULT_TITLE;
  }

  override updateTitle(routerState: RouterStateSnapshot): void {
    const title = this.buildTitle(routerState);
    const route = getLeafRoute(routerState);
    const data = (route.routeConfig?.data ?? {}) as SeoRouteData;
    const description = data.description ?? DEFAULT_DESCRIPTION;
    const image = data.image ?? '';

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });

    // Open Graph
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    if (image) {
      this.meta.updateTag({ property: 'og:image', content: image });
    }

    // Twitter Card
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    if (image) {
      this.meta.updateTag({ name: 'twitter:image', content: image });
    }
  }
}

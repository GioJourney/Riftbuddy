import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { FilterGroup } from '../catalog/card-search';
import { RuneIcon } from '../shared/rune-icon';

/** Le rune dei domini, per filtrare le carte con un tocco solo. */
@Component({
  selector: 'app-rune-filter',
  imports: [RuneIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'group', class: 'flex gap-1', '[attr.aria-label]': 'group()?.label' },
  template: `
    @for (rune of runes(); track rune.slug) {
      <button
        type="button"
        class="grid size-11 cursor-pointer place-items-center rounded-full border-2 {{
          chosen().includes(rune.slug) ? 'border-brass' : 'border-transparent'
        }}"
        [attr.aria-label]="rune.label"
        [attr.aria-pressed]="chosen().includes(rune.slug)"
        (click)="toggled.emit(rune.slug)"
      >
        <app-rune-icon [imageId]="rune.runeImageId!" />
      </button>
    }
  `,
})
export class RuneFilter {
  readonly groups = input.required<FilterGroup[]>();
  readonly chosen = input.required<string[]>();
  readonly toggled = output<string>();

  protected readonly group = computed(() => this.groups().find(({ key }) => key === 'domains'));

  protected readonly runes = computed(() =>
    this.group()?.options.filter(({ runeImageId }) => runeImageId),
  );
}

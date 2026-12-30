import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Un pulsante che si accende e si spegne, per scegliere un filtro. */
@Component({
  selector: 'button[app-chip]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    type: 'button',
    class: 'flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm',
    '[class]': "on() ? 'border-brass bg-brass font-semibold text-mat' : 'border-mat-line text-ink'",
    '[attr.aria-pressed]': 'on()',
  },
  template: '<ng-content />',
})
export class Chip {
  readonly on = input.required<boolean>();
}

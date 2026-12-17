import { Component, Input } from '@angular/core';
@Component({
  selector:'app-icon', standalone:true,
  template:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="paths[name] || paths['arrow']"/></svg>`,
  styles:[':host{display:inline-flex;width:24px;height:24px;flex-shrink:0;vertical-align:middle}svg{width:100%;height:100%}']
})
export class IconComponent {
  @Input() name = '';
  paths: Record<string,string> = {
    pizza:'M12 3a13 13 0 0 1 9 4L12 21 3 7a13 13 0 0 1 9-4ZM5 9a11 11 0 0 1 14 0M10 12h.01M14 15h.01M14 10h.01',
    bag:'M5 8h14l2 13H3L5 8ZM9 9V6a3 3 0 0 1 6 0v3',
    user:'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-15v5l3 2',
    pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5',
    plus:'M12 5v14M5 12h14', minus:'M5 12h14', arrow:'M4 12h16m-7-7 7 7-7 7', back:'M20 12H4m7-7-7 7 7 7',
    check:'m5 12 4 4L19 6', close:'m6 6 12 12M18 6 6 18', menu:'M4 6h16M4 12h16M4 18h16',
    receipt:'M5 3h14v18l-3-2-4 2-4-2-3 2V3Zm4 5h6m-6 4h6m-6 4h3',
    star:'m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9L12 3Z',
    truck:'M3 5h12v12H3V5Zm12 5h4l3 4v3h-7M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    trash:'M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6',
    card:'M3 6h18v12H3V6Zm0 4h18m-14 5h4', settings:'M4 7h16M4 17h16M9 4v6m6 4v6'
  };
}

import { Injectable, signal } from '@angular/core';
@Injectable({providedIn:'root'})
export class NoticeService {
  message = signal('');
  private timer?: ReturnType<typeof setTimeout>;
  show(message: string) { this.message.set(message); clearTimeout(this.timer); this.timer = setTimeout(()=>this.message.set(''), 3500); }
  dismiss() { this.message.set(''); clearTimeout(this.timer); }
}

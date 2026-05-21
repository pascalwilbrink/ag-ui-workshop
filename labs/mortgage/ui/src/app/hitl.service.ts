import { Injectable } from '@angular/core';

export interface HitlResult {
  action: 'scheduleMeeting' | 'clearSettings';
}

@Injectable({
  providedIn: 'root',
})
export class HitlService {
  private pendingResolve?: (result: HitlResult) => void;

  waitForAction(): Promise<HitlResult> {
    return new Promise((resolve) => {
      this.pendingResolve = resolve;
    });
  }

  resolve(result: HitlResult): void {
    this.pendingResolve?.(result);
    this.pendingResolve = undefined;
  }
}

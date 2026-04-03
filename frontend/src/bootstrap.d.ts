declare module 'bootstrap' {
  export class Toast {
    static getOrCreateInstance(element: Element | string): Toast
    show(): void
    hide(): void
  }
}

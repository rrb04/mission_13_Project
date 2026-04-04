declare module 'bootstrap' {
  export class Toast {
    static getOrCreateInstance(element: Element | string): Toast
    show(): void
    hide(): void
  }

  export class Modal {
    static getOrCreateInstance(element: Element | string): Modal
    show(): void
    hide(): void
    dispose(): void
  }
}

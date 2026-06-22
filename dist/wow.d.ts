interface WOWOptions {
  boxClass?: string;
  animateClass?: string;
  offset?: number;
  mobile?: boolean;
  live?: boolean;
  callback?: (box: HTMLElement) => void;
  scrollContainer?: string | null;
}

declare class WOW {
  constructor(options?: WOWOptions);
  init(): void;
  start(): void;
  stop(): void;
  sync(element?: Node): void;
  show(box: HTMLElement): HTMLElement;
}

export default WOW;
export { WOW, WOWOptions };

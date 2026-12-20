import { Directive, signal, input} from '@angular/core';

@Directive({
  selector: '[appChangeFont]',
  host:{
    '(mouseenter)':'isHovered.set(true)',
    '(mouseleave)':'isHovered.set(false)',
    '[style.font-family]': 'isHovered()? "Arial": "Verdana"'
  } // to bind host element events to handler methods
})
export class ChangeFont {
  isHovered = signal(false);
}

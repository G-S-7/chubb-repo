import { Directive, signal, input } from '@angular/core';
//Directives add behavior to elements and components in your Angular applications. 
// Directives are most effective when they encapsulate reusable behavior that you want to apply to an existing element or component.
// Angular has three primary types of directives:
// Directive type	  Details
// Components	      Define reusable UI with their own template.
// Attribute directives	Change the appearance or behavior of an element, component, or another directive.
// Structural directives	Change the DOM layout by adding and removing DOM elements.
@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.backgroundColor]': 'isHovered() ? appHighlight() : null'
  }
})
export class Highlight {
  appHighlight = input('yellow', {
  transform: (value: string) => value || 'yellow',
});

  isHovered = signal(false);

}
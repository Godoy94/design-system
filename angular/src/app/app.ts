import { Component } from '@angular/core';
import { Showcase } from '../lib/showcase';

@Component({
  selector: 'ob-root',
  imports: [Showcase],
  template: `<main class="px-6 py-10"><ob-showcase /></main>`,
})
export class App {}

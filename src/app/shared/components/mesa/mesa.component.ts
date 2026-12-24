import { Component } from '@angular/core';

/** Mesa posta com um cardápio de exemplo. Ilustra o login e o cadastro. */
@Component({
  selector: 'app-mesa',
  standalone: true,
  host: { class: 'toalha relative block overflow-hidden', 'aria-hidden': 'true' },
  template: `
    <svg class="absolute -bottom-28 -right-24 w-[30rem] drop-shadow-xl xl:w-[34rem]" viewBox="0 0 400 400">
      <circle cx="200" cy="200" r="196" fill="#fff"/>
      <circle cx="200" cy="200" r="196" fill="none" stroke="#E3DBD8" stroke-width="3"/>
      <circle cx="200" cy="200" r="160" fill="#B9712B"/>
      <circle cx="200" cy="200" r="155" fill="#E3A650"/>
      <circle cx="200" cy="200" r="134" fill="#C4301F"/>
      <circle cx="200" cy="200" r="126" fill="#E8563A"/>
      <g fill="#FCEBC0">
        <path d="M130 112c24-14 46 0 44 20s-26 30-46 22-20-32 2-42z"/>
        <path d="M232 100c22-6 44 8 40 28s-30 24-46 12-14-34 6-40z"/>
        <path d="M94 192c16-14 40-6 42 14s-18 32-36 24-20-26-6-38z"/>
        <path d="M184 178c20-14 48-4 48 18s-26 34-46 24-20-30-2-42z"/>
        <path d="M268 178c20-10 42 4 38 24s-28 24-42 12-14-28 4-36z"/>
        <path d="M136 262c20-14 44-2 42 18s-28 28-44 16-14-24 2-34z"/>
        <path d="M222 254c22-12 46 2 42 22s-32 26-46 12-14-26 4-34z"/>
      </g>
      <g fill="#2F6B3B" stroke="#1E4526" stroke-width="2">
        <path d="M176 150c4-24 26-32 42-26-2 20-20 34-42 26z"/>
        <path d="M150 226c-22-2-32-20-28-38 20 0 34 16 28 38z"/>
        <path d="M252 232c22-10 40 0 46 16-18 12-40 6-46-16z"/>
        <path d="M196 296c-6-20 4-36 20-40 10 16 2 36-20 40z"/>
      </g>
      <g stroke="#9C2415" stroke-width="3" stroke-linecap="round" opacity=".55">
        <path d="M200 42v316M63 121l274 158M63 279l274-158"/>
      </g>
    </svg>

    <svg class="absolute left-[6%] top-[14%] h-[72%] drop-shadow-lg max-xl:hidden" viewBox="0 0 60 420">
      <path d="M12 4v92c0 20 9 28 13 33v274a7 7 0 0 0 14 0V129c4-5 13-13 13-33V4h-6v84h-6V4h-5v84h-8V4h-5v84h-4V4z" fill="#D9D3D0" stroke="#A89A95" stroke-width="1.5"/>
    </svg>

    <div class="absolute left-1/2 top-[44%] w-[min(25rem,78%)] -translate-x-1/2 -translate-y-1/2 -rotate-3 bg-white px-9 py-10 text-slate-900 shadow-2xl">
      <p class="text-center font-display text-4xl leading-none text-brand-500">Cantina<br>do Largo</p>
      <p class="mt-3 text-center text-sm text-slate-500">Terça a domingo, das 18h às 23h</p>

      @for (secao of secoes; track secao.nome) {
        <p class="mt-7 font-display text-xl">{{ secao.nome }}</p>
        <div class="mt-2 space-y-2">
          @for (prato of secao.pratos; track prato[0]) {
            <p class="linha-prato text-[0.95rem]"><span class="font-medium">{{ prato[0] }}</span><span>{{ prato[1] }}</span></p>
          }
        </div>
      }
    </div>
  `
})
export class MesaComponent {
  readonly secoes = [
    { nome: 'Massas', pratos: [['Lasanha à bolonhesa', '42,00'], ['Nhoque ao sugo', '36,00'], ['Talharim com funghi', '48,00']] },
    { nome: 'Pizzas', pratos: [['Margherita', '58,00'], ['Calabresa', '54,00']] },
    { nome: 'Bebidas', pratos: [['Suco de uva', '14,00'], ['Água com gás', '7,00']] },
  ];
}

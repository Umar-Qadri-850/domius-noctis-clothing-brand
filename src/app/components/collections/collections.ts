import {
  Component,
  ElementRef,
  viewChild,
  afterNextRender,
  ChangeDetectionStrategy
} from '@angular/core';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


interface Collection {

  name: string;

  numeral: string;

  description: string;

  image: string;

}


@Component({

  selector: 'app-collections',

  changeDetection: ChangeDetectionStrategy.OnPush,


  template: `

<section
  id="collections"
  #collectionsSection
  aria-label="Collections"
  class="relative py-32"
>


  <!-- SECTION TITLE -->

  <div class="text-center mb-32">


    <h2
      class="
      font-heading
      text-4xl
      md:text-6xl
      text-white
      tracking-[0.35em]
      "
    >
      COLLECTIONS
    </h2>


    <p
      class="
      mt-6
      text-primary
      uppercase
      tracking-[0.45em]
      text-xs
      "
    >
      Curated For The Distinguished
    </p>


  </div>



  <!-- COLLECTION ITEMS -->


  @for(item of collections; track item.name; let i = $index){


    <div

      class="
      collection-card
      max-w-7xl
      mx-auto
      px-6
      mb-32
      flex
      "

      [class.justify-start]="i % 2 === 0"

      [class.justify-end]="i % 2 !== 0"

    >



      <article

        class="
        w-full
        md:w-[420px]
        rounded-xl
        overflow-hidden
        border
        border-white/10
        bg-black/40
        backdrop-blur-xl
        transition-all
        duration-700
        hover:border-primary/40
        hover:-translate-y-3
        "

      >



        <!-- IMAGE -->


        <div
          class="
          h-80
          overflow-hidden
          "
        >


          <img

            [src]="item.image"

            [alt]="item.name"

            class="
            w-full
            h-full
            object-fit
            transition-transform
            duration-1000
           
            "

          />


        </div>





        <!-- CONTENT -->


        <!-- CONTENT -->

<div class="p-8 text-center">


  <div
    class="
    font-heading
    text-7xl
    text-primary/20
    mb-4
    "
  >
    {{item.numeral}}
  </div>


  <h3
    class="
    font-heading
    text-white
    text-2xl
    tracking-[0.15em]
    text-center
    "
  >
    {{item.name}}
  </h3>


  <p
    class="
    mt-5
    text-white/60
    text-sm
    leading-7
    text-center
    "
  >
    {{item.description}}
  </p>


  <!-- <button
    class="
    mt-7
    border
    border-primary/40
    px-7
    py-3
    text-primary
    uppercase
    tracking-[0.3em]
    text-xs
    transition-all
    duration-500
    hover:bg-primary
    hover:text-black
    "
  >
    Explore
  </button> -->


</div>


      </article>



    </div>



  }


</section>


  `,


  styles: [`

    :host{

      display:block;

    }

  `]

})

export class CollectionsComponent {



private readonly collectionsSection =

viewChild.required<ElementRef<HTMLElement>>(
  'collectionsSection'
);



readonly collections: Collection[] = [

  {
    name: 'THE SOVEREIGN',
    numeral: 'I',
    description:
      'Power suits designed for the modern empire.',
    image:
      '/images/classic.webp'
  },


  {
    name: 'NOIR CLASSIQUE',
    numeral: 'II',
    description:
      'Timeless black-tie elegance crafted in darkness.',
    image:
      '/images/CONSIGLIERE.webp'
  },


  {
    name: 'OLD MONEY',
    numeral: 'III',
    description:
      'Heritage pieces inspired by quiet luxury.',
    image:
      '/images/legacy.webp'
  },


  {
    name: 'THE CONSIGLIERE',
    numeral: 'IV',
    description:
      'Italian tailoring with mafia-era sophistication.',
    image:
      '/images/noir.webp'
  },


  {
    name: 'SMOKE & MIRRORS',
    numeral: 'V',
    description:
      'Avant-garde street luxury with cinematic identity.',
    image:
      '/images/smoke.webp'
  },


  {
    name: 'THE LEGACY',
    numeral: 'VI',
    description:
      'Generational craftsmanship built forever.',
    image:
      '/images/victorian.webp'
  }

];




constructor(){


afterNextRender(()=>{


gsap.registerPlugin(ScrollTrigger);



const cards =

gsap.utils.toArray<HTMLElement>(
'.collection-card'
);



cards.forEach((card,index)=>{


gsap.from(card,{


x:

index % 2 === 0

? -200

: 200,


opacity:0,


y:80,


duration:1.2,


ease:'power3.out',



scrollTrigger:{


trigger:card,


start:'top 80%',


toggleActions:
'play none none reverse'


}



});



});



});


}



}
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,

  template: `

<footer
  id="contact"
  aria-label="Site Footer"
  class="
  relative
  bg-bg
  border-t
  border-white/5
  pt-24
  pb-10
  overflow-hidden
  "
>


<!-- Background Glow -->

<div
  class="
  absolute
  inset-0
  pointer-events-none
  "
  style="
  background:
  radial-gradient(
    ellipse at center top,
    rgba(212,175,55,0.12),
    transparent 70%
  );
  "
>
</div>



<div
  class="
  relative
  z-10
  max-w-6xl
  mx-auto
  px-6
  text-center
  "
>



<!-- BRAND -->

<div class="mb-20">


<h2
class="
font-heading
text-5xl
md:text-7xl
tracking-[0.45em]
text-white/10
"
>
DOMIUS NOCTIS
</h2>





</div>





<!-- LINKS -->


<div
class="
grid
grid-cols-2
md:grid-cols-4
gap-12
"
>



<div>

<h3 class="footer-title">
EXPLORE
</h3>

<ul class="footer-list">

<li>Collections</li>
<li>Lookbook</li>
<li>Journal</li>

</ul>

</div>




<div>

<h3 class="footer-title">
SERVICES
</h3>

<ul class="footer-list">

<li>Bespoke</li>
<li>Styling</li>
<li>Appointments</li>

</ul>

</div>




<div>

<h3 class="footer-title">
FOLLOW
</h3>

<ul class="footer-list">

<ul class="space-y-2">
  <li>
    <a
      href="https://www.instagram.com/"
      target="_blank"
      rel="noopener noreferrer"
      class="hover:text-primary transition-colors"
    >
      Instagram
    </a>
  </li>

  <li>
    <a
      href="https://www.pinterest.com/"
      target="_blank"
      rel="noopener noreferrer"
      class="hover:text-primary transition-colors"
    >
      Pinterest
    </a>
  </li>

  <li>
    <a
      href="https://www.linkedin.com/"
      target="_blank"
      rel="noopener noreferrer"
      class="hover:text-primary transition-colors"
    >
      LinkedIn
    </a>
  </li>
</ul>

</ul>

</div>




<div>

<h3 class="footer-title">
CONTACT
</h3>

<ul class="footer-list">

<li>Private Client</li>
<li>Support</li>
<li>Location</li>

</ul>

</div>


</div>







<!-- SOCIAL -->

<!-- SOCIAL -->

<div class="flex justify-center gap-60 mt-20">

  <!-- Instagram -->
  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    class="w-12 h-12 rounded-full border-2 border-primary/40 flex items-center justify-center text-primary text-xl transition-all duration-500 hover:bg-primary hover:text-black hover:scale-110"
  >
    <i class="fab fa-instagram"></i>
  </a>

  <!-- X (Twitter) -->
  <a
    href="https://x.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="X"
    class="w-12 h-12 rounded-full border-2 border-primary/40 flex items-center justify-center text-primary text-xl transition-all duration-500 hover:bg-primary hover:text-black hover:scale-110"
  >
    <i class="fa-brands fa-x-twitter"></i>
  </a>

  <!-- LinkedIn -->
  <a
    href="https://www.linkedin.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    class="w-12 h-12 rounded-full border-2 border-primary/40 flex items-center justify-center text-primary text-xl transition-all duration-500 hover:bg-primary hover:text-black hover:scale-110"
  >
    <i class="fab fa-linkedin-in"></i>
  </a>

  <!-- Pinterest -->
  <a
    href="https://www.pinterest.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Pinterest"
    class="w-12 h-12 rounded-full border-2 border-primary/40 flex items-center justify-center text-primary text-xl transition-all duration-500 hover:bg-primary hover:text-black hover:scale-110"
  >
    <i class="fab fa-pinterest-p"></i>
  </a>

</div>




<!-- COPYRIGHT -->


<div
class="
mt-18
pt-12
border-t
border-white/10
"
>


<p
class="
text-white/40
text-xs
tracking-[0.3em]
uppercase
"
>

© 2026 DOMIUS NOCTIS — ALL RIGHTS RESERVED

</p>


</div>



</div>


</footer>

  `,


  styles: [`

:host{
 display:block;
}



.footer-title{

color:#d4af37;
font-size:11px;
letter-spacing:.4em;
text-transform:uppercase;
margin-bottom:1.5rem;

}



.footer-list{

display:flex;
flex-direction:column;
gap:.25rem;

color:rgba(255,255,255,.45);
font-size:.875rem;
letter-spacing:.15em;

}



.footer-list li{

cursor:pointer;
transition:.4s;

}



.footer-list li:hover{

color:#d4af37;

}


`]
})
export class FooterComponent {}
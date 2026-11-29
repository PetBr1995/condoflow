import { Component, OnInit, AfterViewInit, OnDestroy, ViewChildren, ViewChild, QueryList, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, FormsModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements OnInit, AfterViewInit, OnDestroy {
  cicloPreco: 'anual' | 'mensal' = 'anual';
  abaVisaoAtiva: 'sindico' | 'portaria' | 'morador' = 'sindico';
  menuMobileAberto: boolean = false;
  faqAberta: number | null = 0;

  // Slider de Módulos (Seção 4: Módulos Integrados de Verdade)
  @ViewChild('bentoSlider') bentoSliderRef!: ElementRef<HTMLDivElement>;
  slideAtualBento: number = 0;
  totalSlidesBento: number = 5;

  // Controle de Mouse Drag (Grab)
  isDraggingBento: boolean = false;
  private startX: number = 0;
  private scrollLeftStart: number = 0;

  // Motor de animações com gatilho no scroll (IntersectionObserver)
  private scrollObserver: IntersectionObserver | null = null;

  secaoAtiva: string = '';
  underlineStyle: { left: string; width: string; opacity: number } = {
    left: '0px',
    width: '0px',
    opacity: 0
  };

  @ViewChildren('navLink') navLinks!: QueryList<ElementRef<HTMLAnchorElement>>;

  constructor(private hostEl: ElementRef<HTMLElement>) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.iniciarScrollReveal();
    setTimeout(() => {
      this.atualizarSecaoAtivaPorScroll();
    }, 250);
  }

  ngOnDestroy(): void {
    if (this.scrollObserver) {
      this.scrollObserver.disconnect();
      this.scrollObserver = null;
    }
  }

  private iniciarScrollReveal(): void {
    const targets = this.hostEl.nativeElement.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    this.scrollObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            this.scrollObserver?.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    targets.forEach(el => this.scrollObserver?.observe(el));
  }

  // Métodos de navegação do Slider de Módulos
  scrollBento(direcao: 'left' | 'right'): void {
    if (!this.bentoSliderRef) return;
    const el = this.bentoSliderRef.nativeElement;
    const card = el.querySelector('.bento-slide-card') as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 380;

    if (direcao === 'left') {
      el.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  }

  onBentoScroll(): void {
    if (!this.bentoSliderRef || this.isDraggingBento) return;
    const el = this.bentoSliderRef.nativeElement;
    const card = el.querySelector('.bento-slide-card') as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 380;
    const index = Math.round(el.scrollLeft / cardWidth);
    this.slideAtualBento = Math.min(Math.max(index, 0), this.totalSlidesBento - 1);
  }

  irParaSlideBento(index: number): void {
    if (!this.bentoSliderRef) return;
    const el = this.bentoSliderRef.nativeElement;
    const card = el.querySelector('.bento-slide-card') as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 24 : 380;
    el.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    this.slideAtualBento = index;
  }

  // Interação de Drag / Grab
  onBentoMouseDown(event: MouseEvent): void {
    if (!this.bentoSliderRef) return;
    const el = this.bentoSliderRef.nativeElement;
    this.isDraggingBento = true;
    this.startX = event.pageX - el.offsetLeft;
    this.scrollLeftStart = el.scrollLeft;
  }

  @HostListener('window:mousemove', ['$event'])
  onWindowMouseMove(event: MouseEvent): void {
    if (!this.isDraggingBento || !this.bentoSliderRef) return;
    const el = this.bentoSliderRef.nativeElement;
    event.preventDefault();
    const x = event.pageX - el.offsetLeft;
    const walk = (x - this.startX) * 1.4;
    el.scrollLeft = this.scrollLeftStart - walk;
  }

  @HostListener('window:mouseup', [])
  onWindowMouseUp(): void {
    if (this.isDraggingBento) {
      this.isDraggingBento = false;
      this.onBentoScroll();
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.atualizarSecaoAtivaPorScroll();
  }

  private atualizarSecaoAtivaPorScroll(): void {
    const secoes = ['bento', 'comparativo', 'pilares', 'precos', 'faq'];
    const scrollPos = window.scrollY + 220;

    let secaoEncontrada = '';
    for (const id of secoes) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          secaoEncontrada = id;
          break;
        }
      }
    }

    if (secaoEncontrada && secaoEncontrada !== this.secaoAtiva) {
      this.secaoAtiva = secaoEncontrada;
      this.posicionarUnderlineNaSecao(secaoEncontrada);
    } else if (!secaoEncontrada && window.scrollY < 300) {
      this.secaoAtiva = '';
      this.underlineStyle = { ...this.underlineStyle, opacity: 0 };
    }
  }

  onNavMouseEnter(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    this.ajustarUnderlineNoElemento(target);
  }

  onNavMouseLeave(): void {
    if (this.secaoAtiva) {
      this.posicionarUnderlineNaSecao(this.secaoAtiva);
    } else {
      this.underlineStyle = { ...this.underlineStyle, opacity: 0 };
    }
  }

  navegarPara(id: string): void {
    this.secaoAtiva = id;
    this.posicionarUnderlineNaSecao(id);
    this.scrollToSection(id);
  }

  private posicionarUnderlineNaSecao(id: string): void {
    if (!this.navLinks) return;
    const linkRef = this.navLinks.find(link => link.nativeElement.getAttribute('data-section') === id);
    if (linkRef) {
      this.ajustarUnderlineNoElemento(linkRef.nativeElement);
    }
  }

  private ajustarUnderlineNoElemento(el: HTMLElement): void {
    const offsetLeft = el.offsetLeft;
    const width = el.offsetWidth;
    this.underlineStyle = {
      left: `${offsetLeft}px`,
      width: `${width}px`,
      opacity: 1
    };
  }

  toggleMenuMobile(): void {
    this.menuMobileAberto = !this.menuMobileAberto;
  }

  toggleFaq(index: number): void {
    this.faqAberta = this.faqAberta === index ? null : index;
  }

  onCtaMouseMove(event: MouseEvent): void {
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
    el.style.setProperty('--spotlight-opacity', '1');
  }

  onCtaMouseLeave(event: MouseEvent): void {
    const el = event.currentTarget as HTMLElement;
    el.style.setProperty('--spotlight-opacity', '0');
  }

  voltarParaHero(): void {
    this.menuMobileAberto = false;
    this.secaoAtiva = '';
    this.underlineStyle = { ...this.underlineStyle, opacity: 0 };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollToSection(id: string): void {
    this.menuMobileAberto = false;
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 95;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
}

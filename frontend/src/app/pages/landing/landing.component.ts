import { Component, OnInit, AfterViewInit, ViewChildren, QueryList, ElementRef, HostListener } from '@angular/core';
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
export class LandingComponent implements OnInit, AfterViewInit {
  cicloPreco: 'anual' | 'mensal' = 'anual';
  abaVisaoAtiva: 'sindico' | 'portaria' | 'morador' = 'sindico';
  menuMobileAberto: boolean = false;
  faqAberta: number | null = 0;

  secaoAtiva: string = '';
  underlineStyle: { left: string; width: string; opacity: number } = {
    left: '0px',
    width: '0px',
    opacity: 0
  };

  @ViewChildren('navLink') navLinks!: QueryList<ElementRef<HTMLAnchorElement>>;

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.atualizarSecaoAtivaPorScroll();
    }, 250);
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.atualizarSecaoAtivaPorScroll();
  }

  private atualizarSecaoAtivaPorScroll(): void {
    const secoes = ['bento', 'comparativo', 'pilares', 'depoimentos', 'precos', 'faq'];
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

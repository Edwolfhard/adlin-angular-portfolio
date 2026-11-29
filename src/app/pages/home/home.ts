import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  Renderer2,
} from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit, OnDestroy {
  @ViewChild('projectCoverflow')
  projectCoverflow!: ElementRef<HTMLElement>;

  private activeIndex = 0;
  private startX = 0;
  private isDragging = false;

  private cleanupListeners: (() => void)[] = [];

  private readonly projects = [
    {
      title: 'KerisKit',
      description:
        'An interactive web platform designed to introduce ' +
        'the traditional Malay keris through digital learning experiences.',
      live: 'https://keriskit-platform.onrender.com/',
      github: 'https://github.com/Edwolfhard/keriskit-platform',
    },
    {
      title: 'NDPP',
      description:
        'A Natural Language Processing platform for preprocessing ' +
        'and normalizing informal Malay–English social media text.',
      live: null,
      github: 'https://github.com/Edwolfhard/ndpp-platform',
    },
  ];

  constructor(
    private renderer: Renderer2,
    private elementRef: ElementRef,
  ) {}

  ngAfterViewInit(): void {
    this.initializeCarousel();
  }

  ngOnDestroy(): void {
    this.cleanupListeners.forEach((cleanup) => cleanup());
  }

  private initializeCarousel(): void {
    const root = this.elementRef.nativeElement;

    const carousel = root.querySelector('#projectCoverflow');

    const cards = root.querySelectorAll('.project-file');

    const prevButton = root.querySelector('#prevProject');
    const nextButton = root.querySelector('#nextProject');

    if (!carousel || !cards.length || !prevButton || !nextButton) {
      return;
    }

    // Initialize carousel
    this.updateCarousel();

    // Next button
    this.cleanupListeners.push(
      this.renderer.listen(nextButton, 'click', () => {
        this.nextProject();
      }),
    );

    // Previous button
    this.cleanupListeners.push(
      this.renderer.listen(prevButton, 'click', () => {
        this.previousProject();
      }),
    );

    // Click project card
    cards.forEach((card: Element, index: number) => {
      this.cleanupListeners.push(
        this.renderer.listen(card, 'click', () => {
          if (index !== this.activeIndex) {
            this.activeIndex = index;
            this.updateCarousel();
          }
        }),
      );
    });

    // Pointer down
    this.cleanupListeners.push(
      this.renderer.listen(carousel, 'pointerdown', (event: PointerEvent) => {
        if (event.pointerType === 'mouse' && event.button !== 0) {
          return;
        }

        this.startX = event.clientX;
        this.isDragging = true;

        (carousel as HTMLElement).setPointerCapture(event.pointerId);
      }),
    );

    // Pointer up
    this.cleanupListeners.push(
      this.renderer.listen(carousel, 'pointerup', (event: PointerEvent) => {
        if (!this.isDragging) {
          return;
        }

        const difference = event.clientX - this.startX;

        this.isDragging = false;

        if (Math.abs(difference) > 50) {
          if (difference < 0) {
            this.nextProject();
          } else {
            this.previousProject();
          }
        }
      }),
    );

    // Pointer cancel
    this.cleanupListeners.push(
      this.renderer.listen(carousel, 'pointercancel', () => {
        this.isDragging = false;
      }),
    );

    // Keyboard navigation
    this.cleanupListeners.push(
      this.renderer.listen('document', 'keydown', (event: KeyboardEvent) => {
        const projectsSection = root.querySelector('#projects');

        if (!projectsSection) {
          return;
        }

        const rect = projectsSection.getBoundingClientRect();

        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (!isVisible) {
          return;
        }

        const focusedElement = document.activeElement as HTMLElement | null;

        if (
          focusedElement &&
          (focusedElement.tagName === 'INPUT' ||
            focusedElement.tagName === 'TEXTAREA' ||
            focusedElement.isContentEditable)
        ) {
          return;
        }

        if (event.key === 'ArrowRight') {
          this.nextProject();
        }

        if (event.key === 'ArrowLeft') {
          this.previousProject();
        }
      }),
    );
  }

  private updateCarousel(): void {
    const root = this.elementRef.nativeElement;

    const cards = root.querySelectorAll('.project-file');

    cards.forEach((card: HTMLElement, index: number) => {
      card.classList.remove('is-active', 'is-left', 'is-right', 'is-hidden');

      const total = cards.length;

      const forwardDistance = (index - this.activeIndex + total) % total;

      const backwardDistance = (this.activeIndex - index + total) % total;

      if (index === this.activeIndex) {
        card.classList.add('is-active');
      } else if (forwardDistance <= backwardDistance) {
        card.classList.add('is-right');
      } else {
        card.classList.add('is-left');
      }
    });

    this.updateProjectDetails();
  }

  private updateProjectDetails(): void {
    const root = this.elementRef.nativeElement;

    const project = this.projects[this.activeIndex];

    const projectNumber = root.querySelector('#projectNumber');
    const projectTitle = root.querySelector('#projectTitle');
    const projectDescription = root.querySelector('#projectDescription');

    const projectLive = root.querySelector('#projectLive') as HTMLAnchorElement;
    const projectGithub = root.querySelector('#projectGithub') as HTMLAnchorElement;

    if (!projectNumber || !projectTitle || !projectDescription || !projectLive || !projectGithub) {
      return;
    }

    projectNumber.textContent =
      `PROJECT ${String(this.activeIndex + 1).padStart(2, '0')} / ` +
      `${String(this.projects.length).padStart(2, '0')}`;

    projectTitle.textContent = project.title;

    projectDescription.textContent = project.description;

    projectGithub.href = project.github;

    if (project.live) {
      projectLive.href = project.live;
      projectLive.style.display = 'inline-flex';
    } else {
      projectLive.removeAttribute('href');
      projectLive.style.display = 'none';
    }
  }

  private nextProject(): void {
    this.activeIndex = (this.activeIndex + 1) % this.projects.length;

    this.updateCarousel();
  }

  private previousProject(): void {
    this.activeIndex = (this.activeIndex - 1 + this.projects.length) % this.projects.length;

    this.updateCarousel();
  }
}

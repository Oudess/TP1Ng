import { TestBed } from '@angular/core/testing';
import { CvComponent } from './cv.component';

describe('CvComponent', () => {
  it('displays the clicked CV and logs selection changes through the effect', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    try {
      await TestBed.configureTestingModule({ imports: [CvComponent] }).compileComponents();
      const fixture = TestBed.createComponent(CvComponent);
      await fixture.whenStable();

      const element = fixture.nativeElement as HTMLElement;
      expect(fixture.componentInstance.selectedCv()).toBeNull();
      expect(element.querySelector('app-cv-detail .card-container')).toBeNull();
      expect(log).toHaveBeenCalledWith('Aucun CV sélectionné');

      const items = element.querySelectorAll<HTMLElement>('app-cv-item');
      for (const index of [0, 1]) {
        log.mockClear();
        items[index].click();
        await fixture.whenStable();

        const cv = fixture.componentInstance.cvs[index];
        expect(fixture.componentInstance.selectedCv()).toBe(cv);
        expect(element.querySelector('app-cv-detail h4')?.textContent?.trim()).toBe(
          `${cv.firstname} ${cv.name}`,
        );
        expect(log).toHaveBeenCalledExactlyOnceWith('CV sélectionné :', cv.firstname, cv.name);
      }

      log.mockClear();
      items[1].click();
      await fixture.whenStable();
      expect(log).not.toHaveBeenCalled();
    } finally {
      log.mockRestore();
    }
  });
});

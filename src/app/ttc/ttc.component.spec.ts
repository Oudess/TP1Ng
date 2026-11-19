import { TestBed } from '@angular/core/testing';
import { TtcComponent } from './ttc.component';

describe('TtcComponent', () => {
  it('recalculates the total across discount thresholds and changes to price and VAT', () => {
    const component = new TtcComponent();

    expect(component.prixHT()).toBe(0);
    expect(component.quantite()).toBe(1);
    expect(component.tva()).toBe(18);
    expect(component.totalTTC()).toBe(0);

    component.prixHT.set(100);
    for (const [quantity, discount, total] of [
      [10, 0, 1180],
      [11, 259.6, 1038.4],
      [15, 354, 1416],
      [16, 566.4, 1321.6],
      [1, 0, 118],
    ]) {
      component.quantite.set(quantity);
      expect(component.remise()).toBeCloseTo(discount, 2);
      expect(component.totalTTC()).toBeCloseTo(total, 2);
    }

    component.tva.set(20);
    expect(component.totalTTC()).toBeCloseTo(120, 2);
    component.prixHT.set(200);
    expect(component.totalTTC()).toBeCloseTo(240, 2);
  });

  it('synchronizes number inputs with signals and displays the computed amounts', async () => {
    await TestBed.configureTestingModule({ imports: [TtcComponent] }).compileComponents();
    const fixture = TestBed.createComponent(TtcComponent);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const inputs = element.querySelectorAll('input');
    for (const [index, value] of ['100', '11', '20'].entries()) {
      inputs[index].value = value;
      inputs[index].dispatchEvent(new Event('input', { bubbles: true }));
    }
    await fixture.whenStable();

    expect(fixture.componentInstance.prixHT()).toBe(100);
    expect(fixture.componentInstance.quantite()).toBe(11);
    expect(fixture.componentInstance.tva()).toBe(20);
    expect(element.textContent).toContain('Prix unitaire TTC : $120.00');
    expect(element.textContent).toContain('Prix total TTC : $1,056.00');
    expect(element.textContent).toContain('Discount : $264.00');

    fixture.componentInstance.quantite.set(16);
    await fixture.whenStable();
    expect(inputs[1].value).toBe('16');
    expect(element.textContent).toContain('Prix total TTC : $1,344.00');
  });
});

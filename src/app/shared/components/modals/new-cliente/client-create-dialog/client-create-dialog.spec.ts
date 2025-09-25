import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientCreateDialog } from './client-create-dialog';

describe('ClientCreateDialog', () => {
  let component: ClientCreateDialog;
  let fixture: ComponentFixture<ClientCreateDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientCreateDialog]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ClientCreateDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, HttpClientTestingModule],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render members when the API response is wrapped in a data property', async () => {
    const fixture = TestBed.createComponent(App);
    const httpMock = TestBed.inject(HttpTestingController);

    fixture.detectChanges();

    const req = httpMock.expectOne('https://localhost:44382/api/Admin/GetAllAdmins');
    req.flush({
      data: [
        { adminId: 1, FirstName: 'Alice' },
        { adminId: 2, FirstName: 'Bob' },
      ],
    });

    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('1 - Alice');
    expect(compiled.textContent).toContain('2 - Bob');

    httpMock.verify();
  });
});

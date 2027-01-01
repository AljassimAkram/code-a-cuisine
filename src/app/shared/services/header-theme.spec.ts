import { TestBed } from '@angular/core/testing';
import { HeaderTheme } from './header-theme';

describe('HeaderTheme', () => {
  let service: HeaderTheme;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HeaderTheme);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

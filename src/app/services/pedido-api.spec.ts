import { TestBed } from '@angular/core/testing';
import { PedidoApi } from './pedido-api';

describe('PedidoApi', () => {
  let service: PedidoApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PedidoApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

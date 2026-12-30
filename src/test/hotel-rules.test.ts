import { describe,it,expect } from 'vitest';
import { stayNights, paymentDefault, priceWithTax } from '@/lib/hotel';
describe('Hotel booking rules',()=>{
 it('counts nights with checkout excluded',()=>{expect(stayNights('2027-01-10','2027-01-12')).toBe(2);});
 it('rejects checkout before arrival',()=>{expect(()=>stayNights('2027-01-12','2027-01-10')).toThrow('INVALID_DATES');});
 it('limits stays to 60 nights',()=>{expect(()=>stayNights('2027-01-01','2027-04-01')).toThrow('INVALID_DATES');});
 it('defaults Peruvian residents to Izipay in PEN',()=>{expect(paymentDefault('PE')).toEqual({provider:'izipay',currency:'PEN'});});
 it('defaults foreign residents to Izipay in USD',()=>{expect(paymentDefault('US')).toEqual({provider:'izipay',currency:'USD'});});
 it('keeps normal tax-inclusive price unchanged',()=>{expect(priceWithTax(11800,.18,false)).toEqual({subtotal:10000,tax:1800,total:11800});});
 it('excludes tax when exemption is validated by configuration',()=>{expect(priceWithTax(11800,.18,true)).toEqual({subtotal:10000,tax:0,total:10000});});
});
describe('Date validity',()=>{it('rejects an invalid calendar day rather than normalizing it',()=>expect(()=>stayNights('2027-02-30','2027-03-04')).toThrow('INVALID_DATES'));it('rejects missing dates',()=>expect(()=>stayNights('','')).toThrow('INVALID_DATES'));});

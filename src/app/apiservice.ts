import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  constructor(private http: HttpClient) {}

  // 🔹 Get all songs
  getproducts() {
    return this.http.get('https://69dfcc0329c070e6597ae672.mockapi.io/music');
  }

  // 🔹 Get single song by ID
  getproductsbyid(id: number) {
    return this.http.get(`https://69dfcc0329c070e6597ae672.mockapi.io/music/${id}`);
  }
}
import { INestApplication, VersioningType } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { z } from 'zod';
import { AppModule } from './../src/app.module.js';

describe('Week 03 Pipe & Zod Validation API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    z.config(z.locales.th());
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('DemoController (/demo)', () => {
    it('GET /demo/types/42?page=2 returns string types and header', async () => {
      const res = await request(app.getHttpServer())
        .get('/demo/types/42?page=2')
        .set('Accept-Language', 'th-TH')
        .expect(200);

      expect(res.body).toEqual({
        id: '42',
        idType: 'string',
        page: '2',
        pageType: 'string',
        acceptLanguage: 'th-TH',
      });
    });
  });

  describe('Books API (/v1/books) with ZodValidationPipe', () => {
    it('GET /v1/books?page=1&limit=3 returns 200 with 3 items and meta', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/books?page=1&limit=3')
        .expect(200);

      expect(res.body.data).toHaveLength(3);
      expect(res.body.meta).toEqual({
        page: 1,
        limit: 3,
        total: 10,
        totalPages: 4,
      });
    });

    it('GET /v1/books?page=0 returns 400 with field: page in errors', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/books?page=0')
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.message).toBe('ข้อมูลที่ส่งมาไม่ถูกต้อง');
      expect(res.body.errors).toEqual(
        expect.arrayContaining([expect.objectContaining({ field: 'page' })]),
      );
    });

    it('GET /v1/books?limit=100 returns 400 with field: limit in errors', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/books?limit=100')
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors).toEqual(
        expect.arrayContaining([expect.objectContaining({ field: 'limit' })]),
      );
    });

    it('GET /v1/books?category=unknown returns 400 with field: category', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/books?category=unknown')
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ field: 'category' }),
        ]),
      );
    });

    it('GET /v1/books/search?q= returns 400 after trim', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/books/search?q=   ')
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors[0].field).toBe('q');
    });

    it('POST /v1/books missing title and negative price returns 400 with 2 errors', async () => {
      const res = await request(app.getHttpServer())
        .post('/v1/books')
        .send({
          author: 'ผู้ทดสอบ',
          category: 'programming',
          price: -50,
          year: 2567,
        })
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors).toHaveLength(2);
      expect(res.body.errors[0].field).toBe('title');
      expect(res.body.errors[1]).toEqual({
        field: 'price',
        message: 'ราคาต้องไม่ติดลบ',
      });
    });

    it('POST /v1/books strips unknown keys like id and isVerified (Mass Assignment protection)', async () => {
      const res = await request(app.getHttpServer())
        .post('/v1/books')
        .send({
          id: 1,
          title: 'หนังสือปลอดภัย',
          author: 'สิรินทร์ ใจงาม',
          category: 'programming',
          price: 440,
          year: 2567,
          isVerified: true,
        })
        .expect(201);

      expect(res.body.id).toBe(11);
      expect(res.body).not.toHaveProperty('isVerified');
    });

    it('PATCH /v1/books/3 with {} returns 400', async () => {
      const res = await request(app.getHttpServer())
        .patch('/v1/books/3')
        .send({})
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors[0].message).toContain('อย่างน้อย 1 เขตข้อมูล');
    });

    it('PATCH /v1/books/3 with { id: 99 } returns 400 with 2 errors (strict + refine)', async () => {
      const res = await request(app.getHttpServer())
        .patch('/v1/books/3')
        .send({ id: 99 })
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors).toHaveLength(2);
    });

    it('GET /v1/books/abc returns 400 from ParseIntPipe without errors array', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/books/abc')
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors).toBeUndefined();
    });

    it('GET /v1/books/99 returns 404', async () => {
      await request(app.getHttpServer()).get('/v1/books/99').expect(404);
    });
  });

  describe('Equipments API (/v1/equipments) with Zod & cross-field refine', () => {
    it('supports filtering by category/type and status', async () => {
      const res = await request(app.getHttpServer())
        .get('/v1/equipments?category=laptop&status=available')
        .expect(200);

      expect(res.body.data.length).toBeGreaterThan(0);
      for (const item of res.body.data) {
        expect(item.type).toBe('laptop');
        expect(item.status).toBe('available');
      }
    });

    it('rejects POST when status is repair and pricePerDay > 0', async () => {
      const res = await request(app.getHttpServer())
        .post('/v1/equipments')
        .send({
          name: 'Broken Camera',
          type: 'camera',
          status: 'repair',
          pricePerDay: 500,
          year: 2567,
        })
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors[0].field).toBe('pricePerDay');
    });

    it('rejects PATCH with {} or unknown key id, and rejects changing status to repair when pricePerDay > 0', async () => {
      await request(app.getHttpServer())
        .patch('/v1/equipments/1')
        .send({})
        .expect(400);
      await request(app.getHttpServer())
        .patch('/v1/equipments/1')
        .send({ id: 999 })
        .expect(400);
      await request(app.getHttpServer())
        .patch('/v1/equipments/1')
        .send({ status: 'repair' })
        .expect(400);

      const ok = await request(app.getHttpServer())
        .patch('/v1/equipments/1')
        .send({ status: 'repair', pricePerDay: 0 })
        .expect(200);
      expect(ok.body.status).toBe('repair');
      expect(ok.body.pricePerDay).toBe(0);
    });
  });

  describe('Menus API (/v1/menus) with Zod & cross-field refine', () => {
    it('allows maxPrice=0 and ignores empty maxPrice=', async () => {
      const emptyRes = await request(app.getHttpServer())
        .get('/v1/menus?maxPrice=')
        .expect(200);
      expect(emptyRes.body.meta.total).toBe(10);

      const zeroRes = await request(app.getHttpServer())
        .get('/v1/menus?maxPrice=0')
        .expect(200);
      expect(zeroRes.body.data).toEqual([]);
    });

    it('rejects POST when category is drink or dessert and spicyLevel > 0', async () => {
      const resDrink = await request(app.getHttpServer())
        .post('/v1/menus')
        .send({
          name: 'ชาเย็นเผ็ด',
          shop: 'มุมกาแฟสด',
          category: 'drink',
          price: 35,
          spicyLevel: 2,
        })
        .expect(400);
      expect(resDrink.body.errors[0].field).toBe('spicyLevel');

      const resDessert = await request(app.getHttpServer())
        .post('/v1/menus')
        .send({
          name: 'บัวลอยเผ็ด',
          shop: 'บ้านขนมหวาน',
          category: 'dessert',
          price: 35,
          spicyLevel: 1,
        })
        .expect(400);
      expect(resDessert.body.errors[0].field).toBe('spicyLevel');
    });

    it('strips unknown keys on POST and rejects empty/strict PATCH', async () => {
      const created = await request(app.getHttpServer())
        .post('/v1/menus')
        .send({
          id: 99,
          name: 'ชาเขียว',
          shop: 'มุมกาแฟสด',
          category: 'drink',
          price: 40,
          spicyLevel: 0,
        })
        .expect(201);
      expect(created.body.id).toBe(11);

      await request(app.getHttpServer())
        .patch('/v1/menus/11')
        .send({})
        .expect(400);
      await request(app.getHttpServer())
        .patch('/v1/menus/11')
        .send({ id: 1 })
        .expect(400);
    });
  });

  describe('Bookings API (/v1/bookings) with Zod, real calendar date & time-end refine', () => {
    it('rejects invalid calendar dates like 2026-02-31 in query and body', async () => {
      const qRes = await request(app.getHttpServer())
        .get('/v1/bookings?date=2026-02-31')
        .expect(400);
      expect(qRes.body.errors[0].field).toBe('date');

      const bRes = await request(app.getHttpServer())
        .post('/v1/bookings')
        .send({
          room: 'R301',
          bookedBy: 'สมชาย ใจดี',
          date: '2026-02-31',
          startHour: 10,
          hours: 2,
        })
        .expect(400);
      expect(bRes.body.errors[0].field).toBe('date');
    });

    it('rejects POST and PATCH when startHour + hours > 20', async () => {
      const res = await request(app.getHttpServer())
        .post('/v1/bookings')
        .send({
          room: 'R301',
          bookedBy: 'สมชาย ใจดี',
          date: '2026-12-10',
          startHour: 18,
          hours: 3,
        })
        .expect(400);

      expect(res.body.statusCode).toBe(400);
      expect(res.body.errors[0].field).toBe('hours');

      // Existing booking id 9 has startHour: 16, hours: 2; patching hours: 5 exceeds max 4, patching startHour: 18 + hours: 3 exceeds 20
      await request(app.getHttpServer())
        .patch('/v1/bookings/9')
        .send({ startHour: 18, hours: 3 })
        .expect(400);
    });

    it('allows valid booking ending exactly at 20 (18 + 2 = 20)', async () => {
      const res = await request(app.getHttpServer())
        .post('/v1/bookings')
        .send({
          id: 500,
          room: 'R401',
          bookedBy: 'สมชาย ใจดี',
          date: '2026-12-10',
          startHour: 18,
          hours: 2,
        })
        .expect(201);

      expect(res.body.id).toBe(11);
      await request(app.getHttpServer()).delete('/v1/bookings/11').expect(204);
    });
  });
});

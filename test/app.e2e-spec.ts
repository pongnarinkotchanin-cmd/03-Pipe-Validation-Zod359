import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, VersioningType } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('validates equipment queries and business rules', async () => {
    const filtered = await request(app.getHttpServer())
      .get('/v1/equipments?category=laptop&status=available')
      .expect(200);
    expect(filtered.body.data).toHaveLength(1);
    expect(filtered.body.data[0].category).toBe('laptop');

    await request(app.getHttpServer())
      .get('/v1/equipments?category=phone')
      .expect(400)
      .expect(({ body }) => {
        expect(body.errors).toEqual(
          expect.arrayContaining([expect.objectContaining({ field: 'category' })]),
        );
      });

    await request(app.getHttpServer())
      .get('/v1/equipments?page=0')
      .expect(400)
      .expect(({ body }) => {
        expect(body.statusCode).toBe(400);
        expect(body.errors).toEqual(
          expect.arrayContaining([expect.objectContaining({ field: 'page' })]),
        );
      });

    await request(app.getHttpServer())
      .post('/v1/equipments')
      .send({
        name: 'กล้อง',
        category: 'camera',
        status: 'repair',
        pricePerDay: 100,
        year: 2569,
      })
      .expect(400)
      .expect(({ body }) => {
        expect(body.errors).toEqual(
          expect.arrayContaining([
            expect.objectContaining({ field: 'pricePerDay' }),
          ]),
        );
      });

    const response = await request(app.getHttpServer())
      .post('/v1/equipments')
      .send({
        id: 1,
        name: '  กล้องใหม่  ',
        category: 'camera',
        status: 'available',
        pricePerDay: 250,
        year: 2569,
      })
      .expect(201);
    expect(response.body.id).toBe(11);
    expect(response.body.name).toBe('กล้องใหม่');
  });

  it('validates menu queries and cross-field updates', async () => {
    const filtered = await request(app.getHttpServer())
      .get('/v1/menus?category=noodle&maxPrice=55')
      .expect(200);
    expect(filtered.body.data).toHaveLength(3);
    expect(filtered.body.data.every((menu: { category: string }) => menu.category === 'noodle')).toBe(true);

    await request(app.getHttpServer())
      .get('/v1/menus?category=unknown')
      .expect(400)
      .expect(({ body }) => {
        expect(body.errors).toEqual(
          expect.arrayContaining([expect.objectContaining({ field: 'category' })]),
        );
      });

    await request(app.getHttpServer())
      .get('/v1/menus?maxPrice=-1')
      .expect(400)
      .expect(({ body }) => {
        expect(body.errors).toEqual(
          expect.arrayContaining([
            expect.objectContaining({ field: 'maxPrice' }),
          ]),
        );
      });

    await request(app.getHttpServer())
      .get('/v1/menus?maxPrice=')
      .expect(400)
      .expect(({ body }) => {
        expect(body.errors).toEqual(
          expect.arrayContaining([
            expect.objectContaining({ field: 'maxPrice' }),
          ]),
        );
      });

    await request(app.getHttpServer())
      .post('/v1/menus')
      .send({
        name: 'ชาเผ็ด',
        shop: 'ร้านทดสอบ',
        category: 'drink',
        price: 45,
        spicyLevel: 1,
      })
      .expect(400)
      .expect(({ body }) => {
        expect(body.errors).toEqual(
          expect.arrayContaining([
            expect.objectContaining({ field: 'spicyLevel' }),
          ]),
        );
      });

    const patch = await request(app.getHttpServer())
      .patch('/v1/menus/4')
      .send({ category: 'drink' })
      .expect(400);
    expect(patch.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'spicyLevel' }),
      ]),
    );
  });

  it('validates booking dates, schedule boundaries, and PATCH bodies', async () => {
    await request(app.getHttpServer())
      .get('/v1/bookings?date=2026-02-30')
      .expect(400)
      .expect(({ body }) => {
        expect(body.errors).toEqual(
          expect.arrayContaining([expect.objectContaining({ field: 'date' })]),
        );
      });

    await request(app.getHttpServer())
      .post('/v1/bookings')
      .send({
        room: 'R302',
        bookedBy: 'ผู้ทดสอบ',
        date: '2026-12-13',
        startHour: 18,
        hours: 3,
      })
      .expect(400)
      .expect(({ body }) => {
        expect(body.errors).toEqual(
          expect.arrayContaining([expect.objectContaining({ field: 'hours' })]),
        );
      });

    const emptyPatch = await request(app.getHttpServer())
      .patch('/v1/bookings/3')
      .send({})
      .expect(400);
    expect(emptyPatch.body.errors).toHaveLength(1);

    const idPatch = await request(app.getHttpServer())
      .patch('/v1/bookings/3')
      .send({ id: 99 })
      .expect(400);
    expect(idPatch.body.errors).toHaveLength(2);
    expect(idPatch.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'body' }),
        expect.objectContaining({ field: 'body' }),
      ]),
    );
  });

  afterEach(async () => {
    await app.close();
  });
});

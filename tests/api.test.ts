import test from 'node:test';
import assert from 'node:assert/strict';
import modelInfoHandler from '../api/model-info.ts';
import predictHandler from '../api/predict.ts';
import type { ApiResponse } from '../api/_model.ts';

function createMockRes() {
  let statusCode = 200;
  let body: unknown = undefined;
  const headers: Record<string, string> = {};

  const res: ApiResponse = {
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(payload: unknown) {
      body = payload;
    },
  };

  return {
    res,
    getStatus: () => statusCode,
    getBody: () => body as Record<string, unknown>,
    getHeader: (name: string) => headers[name.toLowerCase()],
  };
}

test('GET /api/model-info returns metrics and rejects POST with 405', () => {
  const okMock = createMockRes();
  modelInfoHandler({ method: 'GET' }, okMock.res);
  assert.equal(okMock.getStatus(), 200);
  assert.equal(okMock.getBody().isDemo, true);
  assert.ok(okMock.getBody().metrics);

  const badMethod = createMockRes();
  modelInfoHandler({ method: 'POST' }, badMethod.res);
  assert.equal(badMethod.getStatus(), 405);
  assert.equal(badMethod.getHeader('allow'), 'GET');
});

test('POST /api/predict handles valid inputs, invalid fields, malformed JSON, and wrong method', () => {
  const valid = createMockRes();
  predictHandler(
    {
      method: 'POST',
      body: {
        tenth: 82,
        twelfth: 84,
        cgpa: 7.8,
        backlogs: 0,
        programming: 3,
        communication: 3,
        aptitude: 2,
        internship: 1,
      },
    },
    valid.res,
  );
  assert.equal(valid.getStatus(), 200);
  const p = Number(valid.getBody().probability);
  assert.ok(p >= 5 && p <= 95);

  const invalid = createMockRes();
  predictHandler({ method: 'POST', body: { tenth: 150, cgpa: -1 } }, invalid.res);
  assert.equal(invalid.getStatus(), 400);
  assert.ok(invalid.getBody().fields);

  const badJson = createMockRes();
  predictHandler({ method: 'POST', body: '{bad json' }, badJson.res);
  assert.equal(badJson.getStatus(), 400);
  assert.equal(badJson.getBody().error, 'Malformed JSON request body.');

  const wrongMethod = createMockRes();
  predictHandler({ method: 'GET' }, wrongMethod.res);
  assert.equal(wrongMethod.getStatus(), 405);
  assert.equal(wrongMethod.getHeader('allow'), 'POST');
});

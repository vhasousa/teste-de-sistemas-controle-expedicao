import { expect, it, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';
import { sequelize } from '../database.js';
import { Produto } from '../models/Produto.js'

import { expect, it, beforeAll, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';
import { sequelize } from '../database.js';
import { Produto } from '../models/Produto.js';
import { Expedicao } from '../models/Expedicao.js';

beforeAll(async () => {
    await sequelize.sync();
});

beforeEach(async () => {
    await Expedicao.destroy({ where: {} });
    await Produto.destroy({ where: {} });
});

afterAll(async () => {
    await Expedicao.destroy({ where: {} });
    await Produto.destroy({ where: {} });
    await sequelize.close();
});

// ========================================
// VALIDAÇÕES DO NOME
// ========================================

it('POST /produtos retorna 400 quando o nome está ausente', async function () {
    // Arrange
    const produto = {
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 400 quando o nome é um número', async function () {
    // Arrange
    const produto = {
        nome: 123,
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 400 quando o nome está vazio', async function () {
    // Arrange
    const produto = {
        nome: '',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 400 quando o nome possui apenas espaços', async function () {
    // Arrange
    const produto = {
        nome: '     ',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 201 quando o nome possui 255 caracteres após o trim', async function () {
    // Arrange
    const produto = {
        nome: '  ' + 'A'.repeat(255) + '  ',
        codigo: 'TESTE-NOME-255',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(201);
    expect(resposta.body.nome.length).toBe(255);
    expect(resposta.body.nome).toBe('A'.repeat(255));
});

it('POST /produtos retorna 400 quando o nome possui 256 caracteres após o trim', async function () {
    // Arrange
    const produto = {
        nome: '  ' + 'A'.repeat(256) + '  ',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

// ========================================
// VALIDAÇÕES DO CÓDIGO
// ========================================

it('POST /produtos retorna 400 quando o código está ausente', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 400 quando o código é um número', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 123,
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 400 quando o código está vazio', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: '',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 400 quando o código possui apenas espaços', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: '     ',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 201 quando o código possui 255 caracteres após o trim', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: '  ' + 'A'.repeat(255) + '  ',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(201);
    expect(resposta.body.codigo.length).toBe(255);
    expect(resposta.body.codigo).toBe('A'.repeat(255));
});

it('POST /produtos retorna 400 quando o código possui 256 caracteres após o trim', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: '  ' + 'A'.repeat(256) + '  ',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('POST /produtos retorna 409 quando o código já existe', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-DUPLICADO',
        estoque: 100,
        estoqueMinimo: 0
    };

    const primeiroCadastro = await request(app)
        .post('/produtos')
        .send(produto);

    expect(primeiroCadastro.status).toBe(201);

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(409);
});

// ========================================
// VALIDAÇÃO DO ESTOQUE
// ========================================

it('POST /produtos retorna 400 quando o estoque é negativo', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: -1,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque inteiro maior ou igual a zero.'
    );
});

// ========================================
// PERSISTÊNCIA NO BANCO DE DADOS
// ========================================

it('grava um produto no banco', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-CAD-001',
        estoque: 10,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    const salvo = await Produto.findByPk(resposta.body.id);

    // Assert
    expect(resposta.status).toBe(201);
    expect(salvo).not.toBeNull();
    expect(salvo.codigo).toBe(produto.codigo);
    expect(salvo.estoque).toBe(produto.estoque);
});

// ========================================
// VALIDAÇÕES DA DESCRIÇÃO
// ========================================

it('POST /produtos retorna 201 quando a descrição está ausente', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-DESC-001',
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(201);
});

it('POST /produtos retorna 201 quando a descrição é nula', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-DESC-002',
        descricao: null,
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(201);
    expect(resposta.body.descricao).toBeNull();
});

it('POST /produtos retorna 400 quando a descrição é um número', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        descricao: 123,
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'A descrição deve ter até 255 caracteres.'
    );
});

it('POST /produtos retorna 201 quando a descrição possui 255 caracteres', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-DESC-003',
        descricao: 'A'.repeat(255),
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(201);
    expect(resposta.body.descricao).toBe(produto.descricao);
});

it('POST /produtos retorna 400 quando a descrição possui 256 caracteres', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        descricao: 'A'.repeat(256),
        estoque: 100,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'A descrição deve ter até 255 caracteres.'
    );
});

// ========================================
// VALIDAÇÕES DO ESTOQUE
// ========================================

it('POST /produtos retorna 400 quando o estoque está ausente', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque inteiro maior ou igual a zero.'
    );
});

it('POST /produtos retorna 400 quando o estoque é fracionário', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 10.5,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque inteiro maior ou igual a zero.'
    );
});

it('POST /produtos retorna 400 quando o estoque é um texto', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 'abc',
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque inteiro maior ou igual a zero.'
    );
});

// ========================================
// VALIDAÇÕES DO ESTOQUE MÍNIMO
// ========================================

it('POST /produtos retorna 400 quando o estoque mínimo está ausente', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque mínimo inteiro maior ou igual a zero.'
    );
});

it('POST /produtos retorna 400 quando o estoque mínimo é fracionário', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 5.5
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque mínimo inteiro maior ou igual a zero.'
    );
});

it('POST /produtos retorna 400 quando o estoque mínimo é um texto', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 'abc'
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque mínimo inteiro maior ou igual a zero.'
    );
});

it('POST /produtos retorna 400 quando o estoque mínimo é negativo', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: -1
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque mínimo inteiro maior ou igual a zero.'
    );
});

// ========================================
// LISTAGEM DE PRODUTOS
// ========================================

it('GET /produtos retorna 200 com uma lista vazia', async function () {
    // Arrange
    await Produto.destroy({ where: {} });

    // Act
    const resposta = await request(app)
        .get('/produtos');

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([]);
});

it('GET /produtos retorna os produtos em ordem crescente de ID', async function () {
    // Arrange
    await Produto.destroy({ where: {} });

    const produto1 = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-GET-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const produto2 = await Produto.create({
        nome: 'Parafuso',
        codigo: 'TESTE-GET-002',
        estoque: 200,
        estoqueMinimo: 20
    });

    // Act
    const resposta = await request(app)
        .get('/produtos');

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.length).toBe(2);
    expect(resposta.body[0].id).toBe(produto1.id);
    expect(resposta.body[1].id).toBe(produto2.id);
    expect(resposta.body[0].id).toBeLessThan(resposta.body[1].id);
});

// ========================================
// BUSCA DE PRODUTO POR ID
// ========================================

it('GET /produtos/:id retorna 200 quando o produto existe', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-BUSCA-001',
        descricao: 'Rolamento industrial',
        estoque: 100,
        estoqueMinimo: 10
    });

    // Act
    const resposta = await request(app)
        .get('/produtos/' + produto.id);

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.id).toBe(produto.id);
    expect(resposta.body.nome).toBe(produto.nome);
    expect(resposta.body.codigo).toBe(produto.codigo);
    expect(resposta.body.descricao).toBe(produto.descricao);
    expect(resposta.body.estoque).toBe(produto.estoque);
    expect(resposta.body.estoqueMinimo).toBe(produto.estoqueMinimo);
});

it('GET /produtos/:id retorna 400 quando o ID não é numérico', async function () {
    // Arrange
    const id = 'abc';

    // Act
    const resposta = await request(app)
        .get('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('GET /produtos/:id retorna 400 quando o ID é fracionário', async function () {
    // Arrange
    const id = 1.5;

    // Act
    const resposta = await request(app)
        .get('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('GET /produtos/:id retorna 400 quando o ID é zero', async function () {
    // Arrange
    const id = 0;

    // Act
    const resposta = await request(app)
        .get('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('GET /produtos/:id retorna 400 quando o ID é negativo', async function () {
    // Arrange
    const id = -1;

    // Act
    const resposta = await request(app)
        .get('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('GET /produtos/:id retorna 404 quando o produto não existe', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-BUSCA-002',
        estoque: 100,
        estoqueMinimo: 10
    });

    const id = produto.id;

    await Produto.destroy({
        where: { id: id }
    });

    // Act
    const resposta = await request(app)
        .get('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe(
        'Produto não encontrado.'
    );
});

// ========================================
// ATUALIZAÇÃO DE PRODUTOS
// ========================================

it('PUT /produtos/:id retorna 200 ao atualizar um produto', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-001',
        descricao: 'Descrição original',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Rolamento industrial',
        codigo: 'TESTE-PUT-002',
        descricao: 'Nova descrição',
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    const consulta = await request(app)
        .get('/produtos/' + produto.id);

    // Assert
    expect(resposta.status).toBe(200);
    expect(consulta.status).toBe(200);
    expect(consulta.body.nome).toBe(novosDados.nome);
    expect(consulta.body.codigo).toBe(novosDados.codigo);
    expect(consulta.body.descricao).toBe(novosDados.descricao);
    expect(consulta.body.estoqueMinimo).toBe(novosDados.estoqueMinimo);
    expect(consulta.body.estoque).toBe(produto.estoque);
});

it('PUT /produtos/:id retorna 200 quando mantém o próprio código', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-003',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Rolamento industrial',
        codigo: produto.codigo,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    const consulta = await request(app)
        .get('/produtos/' + produto.id);

    // Assert
    expect(resposta.status).toBe(200);
    expect(consulta.status).toBe(200);
    expect(consulta.body.codigo).toBe(produto.codigo);
    expect(consulta.body.nome).toBe(novosDados.nome);
    expect(consulta.body.estoqueMinimo).toBe(20);
    expect(consulta.body.estoque).toBe(100);
});

// ========================================
// VALIDAÇÕES DO ID NA ATUALIZAÇÃO
// ========================================

it('PUT /produtos/:id retorna 400 quando o ID não é numérico', async function () {
    // Arrange
    const id = 'abc';

    const novosDados = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoqueMinimo: 10
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('PUT /produtos/:id retorna 400 quando o ID é fracionário', async function () {
    // Arrange
    const id = 1.5;

    const novosDados = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoqueMinimo: 10
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('PUT /produtos/:id retorna 400 quando o ID é zero', async function () {
    // Arrange
    const id = 0;

    const novosDados = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoqueMinimo: 10
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('PUT /produtos/:id retorna 400 quando o ID é negativo', async function () {
    // Arrange
    const id = -1;

    const novosDados = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoqueMinimo: 10
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('PUT /produtos/:id retorna 404 quando o produto não existe', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-004',
        estoque: 100,
        estoqueMinimo: 10
    });

    const id = produto.id;

    await Produto.destroy({
        where: { id: id }
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: 'ROL-001',
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe(
        'Produto não encontrado.'
    );
});

// ========================================
// VALIDAÇÕES DO NOME NA ATUALIZAÇÃO
// ========================================

it('PUT /produtos/:id retorna 400 quando o nome está ausente', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-005',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        codigo: produto.codigo,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 400 quando o nome é um número', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-006',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 123,
        codigo: produto.codigo,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 400 quando o nome está vazio', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-007',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: '',
        codigo: produto.codigo,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 400 quando o nome possui apenas espaços', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-008',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: '     ',
        codigo: produto.codigo,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 200 quando o nome possui 255 caracteres após o trim', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-009',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: '  ' + 'A'.repeat(255) + '  ',
        codigo: produto.codigo,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.nome).toBe('A'.repeat(255));
});

it('PUT /produtos/:id retorna 400 quando o nome possui 256 caracteres após o trim', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-010',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: '  ' + 'A'.repeat(256) + '  ',
        codigo: produto.codigo,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

// ========================================
// VALIDAÇÕES DO CÓDIGO NA ATUALIZAÇÃO
// ========================================

it('PUT /produtos/:id retorna 400 quando o código está ausente', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-011',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 400 quando o código é um número', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-012',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: 123,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 400 quando o código está vazio', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-013',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: '',
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 400 quando o código possui apenas espaços', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-014',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: '     ',
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 200 quando o código possui 255 caracteres após o trim', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-015',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: '  ' + 'B'.repeat(255) + '  ',
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.codigo).toBe('B'.repeat(255));
});

it('PUT /produtos/:id retorna 400 quando o código possui 256 caracteres após o trim', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-016',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: '  ' + 'B'.repeat(256) + '  ',
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 409 quando o código pertence a outro produto', async function () {
    // Arrange
    const produto1 = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-017',
        estoque: 100,
        estoqueMinimo: 10
    });

    const produto2 = await Produto.create({
        nome: 'Parafuso',
        codigo: 'TESTE-PUT-018',
        estoque: 200,
        estoqueMinimo: 20
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto2.codigo,
        estoqueMinimo: 30
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto1.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(409);
    expect(resposta.body.mensagem).toBe(
        'Código de produto já cadastrado.'
    );
});

// ========================================
// VALIDAÇÕES DA DESCRIÇÃO NA ATUALIZAÇÃO
// ========================================

it('PUT /produtos/:id retorna 200 quando a descrição está ausente', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-019',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(200);
});

it('PUT /produtos/:id retorna 200 quando a descrição é nula', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-020',
        descricao: 'Descrição original',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        descricao: null,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.descricao).toBeNull();
});

it('PUT /produtos/:id retorna 400 quando a descrição é um número', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-021',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        descricao: 123,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'A descrição deve ter até 255 caracteres.'
    );
});

it('PUT /produtos/:id retorna 200 quando a descrição possui 255 caracteres', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-022',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        descricao: 'A'.repeat(255),
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.descricao).toBe(novosDados.descricao);
});

it('PUT /produtos/:id retorna 400 quando a descrição possui 256 caracteres', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-023',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        descricao: 'A'.repeat(256),
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'A descrição deve ter até 255 caracteres.'
    );
});

// ========================================
// VALIDAÇÕES DO ESTOQUE MÍNIMO NA ATUALIZAÇÃO
// ========================================

it('PUT /produtos/:id retorna 400 quando o estoque mínimo está ausente', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-024',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque mínimo inteiro maior ou igual a zero.'
    );
});

it('PUT /produtos/:id retorna 400 quando o estoque mínimo é fracionário', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-025',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        estoqueMinimo: 5.5
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque mínimo inteiro maior ou igual a zero.'
    );
});

it('PUT /produtos/:id retorna 400 quando o estoque mínimo é um texto', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-026',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        estoqueMinimo: 'abc'
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque mínimo inteiro maior ou igual a zero.'
    );
});

it('PUT /produtos/:id retorna 400 quando o estoque mínimo é negativo', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-027',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        estoqueMinimo: -1
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque mínimo inteiro maior ou igual a zero.'
    );
});

it('PUT /produtos/:id retorna 200 quando o estoque mínimo é zero', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-028',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.estoqueMinimo).toBe(0);
});

// ========================================
// BLOQUEIO DA ALTERAÇÃO DO ESTOQUE
// ========================================

it('PUT /produtos/:id retorna 400 quando o estoque é informado', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-029',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: produto.codigo,
        estoque: 500,
        estoqueMinimo: 20
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Use a entrada de estoque para alterar o saldo.'
    );
});

// ========================================
// PRESERVAÇÃO DOS DADOS APÓS REJEIÇÃO
// ========================================

it('PUT /produtos/:id preserva os dados após uma atualização inválida', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-030',
        descricao: 'Descrição original',
        estoque: 100,
        estoqueMinimo: 10
    });

    const novosDados = {
        nome: 'Novo rolamento',
        codigo: 'TESTE-PUT-031',
        descricao: 'Nova descrição',
        estoqueMinimo: -1
    };

    // Act
    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(novosDados);

    const consulta = await request(app)
        .get('/produtos/' + produto.id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(consulta.status).toBe(200);
    expect(consulta.body.id).toBe(produto.id);
    expect(consulta.body.nome).toBe(produto.nome);
    expect(consulta.body.codigo).toBe(produto.codigo);
    expect(consulta.body.descricao).toBe(produto.descricao);
    expect(consulta.body.estoque).toBe(produto.estoque);
    expect(consulta.body.estoqueMinimo).toBe(produto.estoqueMinimo);
});

// ========================================
// EXCLUSÃO DE PRODUTOS
// ========================================

it('DELETE /produtos/:id retorna 204 quando o produto é excluído', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-DELETE-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    // Act
    const resposta = await request(app)
        .delete('/produtos/' + produto.id);

    const consulta = await request(app)
        .get('/produtos/' + produto.id);

    // Assert
    expect(resposta.status).toBe(204);
    expect(resposta.text).toBe('');

    expect(consulta.status).toBe(404);
    expect(consulta.body.mensagem).toBe(
        'Produto não encontrado.'
    );
});

it('DELETE /produtos/:id retorna 400 quando o ID não é numérico', async function () {
    // Arrange
    const id = 'abc';

    // Act
    const resposta = await request(app)
        .delete('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('DELETE /produtos/:id retorna 400 quando o ID é fracionário', async function () {
    // Arrange
    const id = 1.5;

    // Act
    const resposta = await request(app)
        .delete('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('DELETE /produtos/:id retorna 400 quando o ID é zero', async function () {
    // Arrange
    const id = 0;

    // Act
    const resposta = await request(app)
        .delete('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('DELETE /produtos/:id retorna 400 quando o ID é negativo', async function () {
    // Arrange
    const id = -1;

    // Act
    const resposta = await request(app)
        .delete('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'ID de produto inválido.'
    );
});

it('DELETE /produtos/:id retorna 404 quando o produto não existe', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-DELETE-002',
        estoque: 100,
        estoqueMinimo: 10
    });

    const id = produto.id;

    await Produto.destroy({
        where: { id: id }
    });

    // Act
    const resposta = await request(app)
        .delete('/produtos/' + id);

    // Assert
    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe(
        'Produto não encontrado.'
    );
});